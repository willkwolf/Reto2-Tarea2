const { generateFibonacciSequence } = require("../src/fibonacci");

describe('generateFibonacciSequence', () => {
    test('debe retornar [0] cuando n es 1', () => {
        expect(generateFibonacciSequence(1)).toEqual([0]);
    });

    test('debe retornar [0, 1] cuando n es 2', () => {
        expect(generateFibonacciSequence(2)).toEqual([0, 1]);
    });

    test('debe retornar la secuencia correcta para n = 7', () => {
        expect(generateFibonacciSequence(7)).toEqual([0, 1, 1, 2, 3, 5, 8]);
    });

    test('debe retornar la secuencia correcta para n = 10', () => {
        expect(generateFibonacciSequence(10)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
    });

    test('debe lanzar error si n es negativo', () => {
        expect(() => generateFibonacciSequence(-1)).toThrow("The value of n must be between 1 and 50");
    });

    test('debe lanzar error si n es mayor a 50', () => {
        expect(() => generateFibonacciSequence(51)).toThrow("The value of n must be between 1 and 50");
    });
    
    test('debe lanzar error si n es null o undefined', () => {
        expect(() => generateFibonacciSequence(null)).toThrow("n must be an integer");
        expect(() => generateFibonacciSequence(undefined)).toThrow("n must be an integer");
    });

    test('debe lanzar error si n es un string', () => {
        expect(() => generateFibonacciSequence("10")).toThrow("n must be an integer");
        expect(() => generateFibonacciSequence("abc")).toThrow("n must be an integer");
    });
});

