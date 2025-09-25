function generateFibonacciSequence(n) {
    const FIBONACCI_UPPER_LIMIT = 50;

    if (typeof n !== 'number' || !Number.isInteger(n)) {
        throw new Error("n must be an integer");
    }

    if (n < 1 || n > FIBONACCI_UPPER_LIMIT) {
        throw new Error("The value of n must be between 1 and 50");
    }

    const sequence = [];
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
        sequence.push(a);
        [a, b] = [b, a + b];
    }
    return sequence;
}

module.exports = { generateFibonacciSequence };