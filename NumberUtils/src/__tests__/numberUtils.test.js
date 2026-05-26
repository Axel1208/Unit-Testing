const { factorial, isPrime, clamp } = require("../numberUtils");

describe("factorial", () => {

    test("factorial de 5 debe ser 120", () => {
        expect(factorial(5)).toBe(120);
    });

    test("factorial de 0 debe ser 1", () => {
        expect(factorial(0)).toBe(1);
    });

    test("factorial negativo debe lanzar error", () => {
        expect(() => factorial(-1)).toThrow(RangeError);
    });

    test("factorial decimal debe lanzar error", () => {
        expect(() => factorial(2.5)).toThrow(TypeError);
    });

});

describe("isPrime", () => {

    test("7 es primo", () => {
        expect(isPrime(7)).toBe(true);
    });

    test("8 no es primo", () => {
        expect(isPrime(8)).toBe(false);
    });

    test("0 no es primo", () => {
        expect(isPrime(0)).toBe(false);
    });

    test("1 no es primo", () => {
        expect(isPrime(1)).toBe(false);
    });

});

describe("clamp", () => {

    test("valor dentro del rango", () => {
        expect(clamp(5, 1, 10)).toBe(5);
    });

    test("valor menor al mínimo", () => {
        expect(clamp(-2, 1, 10)).toBe(1);
    });

    test("valor mayor al máximo", () => {
        expect(clamp(20, 1, 10)).toBe(10);
    });

    test("min mayor que max lanza error", () => {
        expect(() => clamp(5, 10, 1)).toThrow(RangeError);
    });

});