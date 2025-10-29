// Pruebas para las funciones de Fibonacci
function runFibonacciTests() {
    console.log("Ejecutando pruebas de Fibonacci...");
    console.log("==================================");
    
    // Test casos básicos
    const basicTests = [
        { input: 0, expected: 0 },
        { input: 1, expected: 1 },
        { input: 2, expected: 1 },
        { input: 3, expected: 2 },
        { input: 4, expected: 3 },
        { input: 5, expected: 5 },
        { input: 10, expected: 55 }
    ];
    
    let passed = 0;
    let failed = 0;
    
    basicTests.forEach(test => {
        try {
            const result = fibonacci(test.input);
            if (result === test.expected) {
                console.log(`✓ F(${test.input}) = ${result} (PASS)`);
                passed++;
            } else {
                console.log(`✗ F(${test.input}) = ${result}, expected ${test.expected} (FAIL)`);
                failed++;
            }
        } catch (error) {
            console.log(`✗ F(${test.input}) threw error: ${error.message} (FAIL)`);
            failed++;
        }
    });
    
    // Test casos de error
    console.log("\nTesting error cases:");
    const errorTests = [-1, 1.5, "not a number", null];
    
    errorTests.forEach(test => {
        try {
            fibonacci(test);
            console.log(`✗ F(${test}) should have thrown an error (FAIL)`);
            failed++;
        } catch (error) {
            console.log(`✓ F(${test}) correctly threw error: ${error.message} (PASS)`);
            passed++;
        }
    });
    
    console.log(`\nRESULTADOS: ${passed} passed, ${failed} failed`);
    return { passed, failed };
}

// Ejecutar las pruebas
runFibonacciTests();