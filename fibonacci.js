// Fibonacci calculator - Improved implementation with validation
function fibonacci(n) {
    // Validación de entrada
    if (typeof n !== 'number' || n < 0 || !Number.isInteger(n)) {
        throw new Error('Input must be a non-negative integer');
    }
    
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// Función mejorada para mostrar la secuencia
function displayFibonacciSequence(count) {
    console.log("Fibonacci sequence (improved version):");
    console.log("=====================================");
    
    for (let i = 0; i < count; i++) {
        try {
            const result = fibonacci(i);
            console.log(`F(${i}) = ${result}`);
        } catch (error) {
            console.error(`Error calculating F(${i}): ${error.message}`);
        }
    }
}

// Test the improved function
displayFibonacciSequence(12);

// Performance comparison
console.log("\nPerformance test:");
const start = performance.now();
fibonacci(35);
const end = performance.now();
console.log(`Time to calculate F(35): ${(end - start).toFixed(2)}ms`);