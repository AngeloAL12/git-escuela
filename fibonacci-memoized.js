// Fibonacci con memoización para optimizar recursión
function fibonacciMemoized(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;
    
    memo[n] = fibonacciMemoized(n - 1, memo) + fibonacciMemoized(n - 2, memo);
    return memo[n];
}

// Clase para manejar el cache de Fibonacci
class FibonacciCalculator {
    constructor() {
        this.cache = {};
    }
    
    calculate(n) {
        if (n in this.cache) return this.cache[n];
        if (n <= 1) return n;
        
        this.cache[n] = this.calculate(n - 1) + this.calculate(n - 2);
        return this.cache[n];
    }
    
    clearCache() {
        this.cache = {};
    }
    
    getCacheSize() {
        return Object.keys(this.cache).length;
    }
}

// Ejemplo de uso
const fibCalc = new FibonacciCalculator();
console.log("Fibonacci con memoización:");
for (let i = 0; i <= 20; i++) {
    console.log(`F(${i}) = ${fibCalc.calculate(i)}`);
}
console.log(`Cache size: ${fibCalc.getCacheSize()}`);

// Exportar
if (typeof module !== 'undefined') {
    module.exports = { fibonacciMemoized, FibonacciCalculator };
}