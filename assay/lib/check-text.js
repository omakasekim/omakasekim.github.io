import { digitFinding } from "./checks/digits.js";
import { auditChecks } from "./checks/filings.js";
import { earningsQuality, integrityChecks } from "./checks/financial.js";
import { amountTokens, extractAudit, extractRatings, extractStatement, latestRatings } from "./statements/document.js";
import { VERSION } from "./version.js";
/**
 * Runs every check that needs nothing but the document itself: statement arithmetic, earnings
 * quality and solvency, the leading-digit test, and the audit opinion and ratings if the document
 * carries them. Nothing here touches the network, so the result depends only on the text.
 */
export function checkText(markdown, evidence, options = {}) {
    const statement = { ...extractStatement(markdown, { fiscalYear: options.fiscalYear, unit: options.unit }), company: options.company, evidence };
    const audit = extractAudit(markdown);
    const ratings = latestRatings(extractRatings(markdown));
    const findings = [
        ...integrityChecks(statement),
        ...earningsQuality(statement),
        digitFinding(amountTokens(markdown), evidence),
        // A document without an auditor's letter says nothing about going concern, so it is not passed in.
        ...auditChecks([], statement.fiscalYear, audit.opinion === 'not-found' ? undefined : audit, [evidence]),
    ];
    if (ratings.length) {
        const latest = ratings.map((r) => `${r.agency} ${r.grade}${r.date ? ` (${r.date})` : ''}`).join(', ');
        findings.push({ id: 'audit.ratings', layer: 'audit', title: 'Credit ratings stated in the filing', status: 'info', detail: latest, value: ratings[0].grade, evidence: [evidence] });
    }
    return {
        tool: { name: 'Assay', version: VERSION },
        subject: { query: evidence.locator ?? evidence.source, name: options.company, fiscalYear: statement.fiscalYear },
        generatedAt: new Date().toISOString(),
        statement,
        audit: audit.opinion === 'not-found' ? undefined : audit,
        ratings,
        findings,
    };
}
