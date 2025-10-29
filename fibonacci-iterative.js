// Fibonacci - Implementación iterativa optimizada
function fibonacciIterative(n) {
    if (n <= 1) return n;
    
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

// Función para generar una secuencia de Fibonacci
function generateFibonacciSequence(count) {
    const sequence = [];
    for (let i = 0; i < count; i++) {
        sequence.push(fibonacciIterative(i));
    }
    return sequence;
}

// Ejemplo de uso
console.log("Fibonacci iterativo:");
console.log("Los primeros 15 números de Fibonacci:");
console.log(generateFibonacciSequence(15));

// Exportar funciones
if (typeof module !== 'undefined') {
    module.exports = { fibonacciIterative, generateFibonacciSequence };
}