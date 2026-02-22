type StringOrNumber = string | number;

function sum(a: StringOrNumber, b: StringOrNumber): number | string {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b; // numeric addition
    }
    return a.toString() + b.toString(); // string concatenation
}
