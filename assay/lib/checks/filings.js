import { parseDartAmount } from "../amount.js";
const SEVERE = [
    [/횡령|배임/, 'embezzlement or breach of duty'],
    [/불성실공시/, 'unfaithful disclosure designation'],
    [/관리종목|상장폐지|상장적격성/, 'delisting or administrative issue'],
    [/회생절차|파산|기업구조조정(?!.*(투자|부동산))/, 'insolvency proceedings'],
    [/회계처리기준\s*위반/, 'measures for breaking accounting standards'],
    [/감사의견\s*(거절|부적정|한정)|비적정/, 'modified audit opinion'],
    [/감사범위\s*제한/, 'audit scope limitation'],
];
/** A listed bond leaves the exchange when it is repaid, and warrants when they lapse. */
const ROUTINE_DELISTING = /(사채|채권|신주인수권증[서권]|수익증권|ELW|ETN|ETF).{0,20}상장폐지/;
/** Titles that close or deny a matter. They are worth reading, but they are not a new event. */
const CLOSED = /해제|해소|취하|기각|무혐의|종결|사실무근|해당\s*없음|미해당/;
const DILUTIVE = /전환사채권발행결정|신주인수권부사채권발행결정|교환사채권발행결정|유상증자결정/;
const AMENDED = /\[(기재정정|첨부정정|정정)\]|^\s*\(?정정\)?/;
const PERIODIC = /사업보고서|반기보고서|분기보고서|감사보고서/;
export function disclosureChecks(rows, evidence, period) {
    // A listed company always files something, so an empty list means the search failed.
    if (rows.length === 0) {
        return [{ id: 'disclosure.all', layer: 'disclosure', title: 'Filing history', status: 'unavailable', detail: 'The search returned no filings, so this was not checked.', evidence: [evidence] }];
    }
    const out = [];
    const finding = (id, title, status, detail, value) => {
        out.push({ id, layer: 'disclosure', title, status, detail, value, evidence: [evidence] });
    };
    // A company leaving a foreign exchange by choice, such as ending an ADR program, is routine.
    const hits = SEVERE.flatMap(([pattern, label]) => rows.filter((r) => pattern.test(r.report_nm) && !/해외증권시장/.test(r.report_nm) && !ROUTINE_DELISTING.test(r.report_nm)).map((r) => ({ label, row: r })));
    // One filing can match two patterns, and it is still one filing.
    const unique = [...new Map(hits.map((h) => [h.row, h])).values()];
    const open = unique.filter((h) => !CLOSED.test(h.row.report_nm));
    const span = period ? ` from ${period.from} to ${period.to}` : '';
    const severeDetail = (open.length ? open : unique).slice(0, 6).map((h) => `${h.row.rcept_dt} ${h.row.report_nm.trim()}`).join('; ');
    finding('disclosure.severe', 'Filings about severe events', open.length ? 'flag' : unique.length ? 'info' : 'pass', open.length
        ? `${open.length} filing(s)${span} match: ${severeDetail}. A filing title alone does not establish wrongdoing, and it can concern a subsidiary or a denied report, so read the filing.`
        : unique.length ? `${unique.length} filing(s)${span} only close or deny such a matter: ${severeDetail}.` : `No matching title among ${rows.length} filings${span}.`, open.length);
    const periodic = rows.filter((r) => PERIODIC.test(r.report_nm));
    // An amendment is a filing of its own, so reports are counted once each, by title and period.
    const reportKey = (r) => {
        const base = r.report_nm.replace(/\[[^\]]*\]|^\s*\(?정정\)?/g, '').replace(/\s+/g, '');
        return /\(20\d\d\.\d\d\)/.test(base) ? base : `${base} ${r.rcept_dt.slice(0, 4)}`;
    };
    const reports = new Set(periodic.map(reportKey)).size;
    const amended = new Set(periodic.filter((r) => AMENDED.test(r.report_nm)).map(reportKey)).size;
    if (reports === 0) {
        finding('disclosure.amendments', 'Amended periodic reports', 'unavailable', 'The search returned no periodic report, so there was nothing to check.');
    }
    else {
        const share = amended / reports;
        finding('disclosure.amendments', 'Amended periodic reports', share > 0.4 ? 'flag' : share > 0.2 ? 'watch' : 'pass', `${amended} of ${reports} periodic reports${span} were amended at least once. Many amendments only correct wording.`, Number(share.toFixed(3)));
    }
    const dilutive = rows.filter((r) => DILUTIVE.test(r.report_nm) && !AMENDED.test(r.report_nm));
    finding('disclosure.dilution', 'Convertible, warrant and rights issuance', dilutive.length >= 6 ? 'flag' : dilutive.length >= 3 ? 'watch' : 'pass', `${dilutive.length} issuance decision(s) in the period.`, dilutive.length);
    return out;
}
const OPINIONS = [
    [/의견\s*거절/, 'disclaimer'],
    [/부적정/, 'adverse'],
    [/한정/, 'qualified'],
    [/적정/, 'unqualified'],
];
export function opinionFromDart(text) {
    if (!text)
        return 'not-found';
    return OPINIONS.find(([pattern]) => pattern.test(text))?.[1] ?? 'not-found';
}
export function auditChecks(rows, fiscalYear, document, evidence) {
    const out = [];
    const finding = (id, title, status, detail, value) => {
        out.push({ id, layer: 'audit', title, status, detail, value, evidence });
    };
    // Annual reports list the current term and earlier ones. Blank rows carry no opinion, and another
    // year's opinion is never used in place of this one.
    const row = rows.find((r) => /당기/.test(r.bsns_year) && r.adt_opinion?.trim()) ?? rows.find((r) => r.bsns_year.includes(String(fiscalYear)) && r.adt_opinion?.trim());
    const filed = opinionFromDart(row?.adt_opinion);
    const letter = document?.opinion ?? 'not-found';
    const opinion = filed !== 'not-found' ? filed : letter;
    const disagree = filed !== 'not-found' && letter !== 'not-found' && filed !== letter;
    if (opinion === 'not-found')
        finding('audit.opinion', 'Auditor opinion', 'unavailable', 'No opinion found. Supply the audit report or an OpenDART key.');
    else if (disagree)
        finding('audit.opinion', 'Auditor opinion', 'watch', `Not settled: OpenDART says ${filed} and the audit report reads as ${letter}. Read the letter itself.`, `${filed}/${letter}`);
    else
        finding('audit.opinion', 'Auditor opinion', opinion === 'unqualified' ? 'pass' : 'flag', `${opinion}${row?.adtor ? `, from ${row.adtor}` : ''}.`, opinion);
    if (filed !== 'not-found' && letter !== 'not-found') {
        finding('audit.opinion-match', 'Filed opinion matches the audit report', filed === letter ? 'pass' : 'flag', `OpenDART says ${filed}, the document says ${letter}.`);
    }
    const emphasis = row?.emphs_matter?.trim() ?? '';
    const goingConcern = document?.goingConcernUncertainty || /계속기업/.test(emphasis);
    // Only a letter that was really read, or a filled-in summary, can say that nothing was reported.
    const readable = letter !== 'not-found' || (emphasis !== '' && emphasis !== '-');
    finding('audit.going-concern', 'Going concern uncertainty', goingConcern ? 'flag' : readable ? 'pass' : 'unavailable', goingConcern ? 'The auditor reports a material uncertainty about going concern.' : readable ? 'None reported.' : 'No auditor letter could be read, so this was not checked.');
    if (document?.keyAuditMatters.length) {
        finding('audit.kam', 'Key audit matters', 'info', document.keyAuditMatters.join('; '), document.keyAuditMatters.length);
    }
    return out;
}
export function ownershipChecks(executives, holders, asOf, evidence) {
    const out = [];
    const since = new Date(asOf);
    since.setFullYear(since.getFullYear() - 1);
    const day = (text) => text.replace(/\D/g, '');
    const cutoff = day(since.toISOString().slice(0, 10));
    const until = day(asOf.toISOString().slice(0, 10));
    const within = (r) => day(r.rcept_dt) >= cutoff && day(r.rcept_dt) <= until;
    const span = `${since.toISOString().slice(0, 10)} to ${asOf.toISOString().slice(0, 10)}`;
    const recent = executives.filter(within);
    const net = new Map();
    for (const row of recent)
        net.set(row.repror, (net.get(row.repror) ?? 0) + (parseDartAmount(row.sp_stock_lmp_irds_cnt) ?? 0));
    const buyers = [...net.values()].filter((v) => v > 0).length;
    const sellers = [...net.values()].filter((v) => v < 0).length;
    const decided = buyers + sellers;
    const sellCluster = sellers >= 3 && sellers / decided >= 0.7;
    const buyCluster = buyers >= 3 && buyers / decided >= 0.7;
    out.push({
        id: 'ownership.insiders',
        layer: 'ownership',
        title: `Insider buying and selling, ${span}`,
        status: sellCluster ? 'watch' : 'info',
        detail: `${buyers} net buyer(s) and ${sellers} net seller(s) across ${recent.length} filings.${sellCluster ? ' Selling is clustered.' : buyCluster ? ' Buying is clustered, though share-based pay can look like buying.' : ''}`,
        value: `${buyers}/${sellers}`,
        evidence: [evidence],
    });
    const recentHolders = holders.filter(within);
    const moves = recentHolders
        .map((r) => ({ who: r.repror, change: parseDartAmount(r.stkrt_irds) ?? 0 }))
        .filter((m) => m.change !== 0)
        .sort((a, b) => Math.abs(b.change) - Math.abs(a.change));
    out.push({
        id: 'ownership.large-holders',
        layer: 'ownership',
        title: `5% holder changes, ${span}`,
        status: moves.some((m) => m.change <= -5) ? 'watch' : 'info',
        detail: moves.length ? moves.slice(0, 4).map((m) => `${m.who} ${m.change > 0 ? '+' : ''}${m.change}pt`).join(', ') : 'No reported change in stake.',
        value: recentHolders.length,
        evidence: [evidence],
    });
    return out;
}
