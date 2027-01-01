/**
 * Reads an OpenDART amount such as `-47,522,179,000,000`. `Number()` alone would also accept hex,
 * exponents and `Infinity`, so only plain decimal figures that a double holds exactly are read.
 */
export function parseDartAmount(text) {
    const plain = text?.trim().replace(/,/g, '');
    if (!plain || !/^[-+]?\d+(?:\.\d+)?$/.test(plain))
        return undefined;
    const value = Number(plain);
    return Number.isSafeInteger(Math.trunc(value)) ? value : undefined;
}
