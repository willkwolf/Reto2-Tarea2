const { generateFibonacciSequence } = require('./src/fibonacci');
try {
    const n = 7; // Cambia este valor para generar más o menos términos
    const secuencia = generateFibonacciSequence(n);
    console.log(`Secuencia de Fibonacci hasta el término ${n}:`, secuencia);
} catch (error) {
    console.error('Error al generar la secuencia:', error.message);
}