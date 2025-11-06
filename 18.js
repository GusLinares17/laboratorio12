function ejecutarOperacion(fn, x, y) {
    return fn(x, y);
}
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => b !== 0 ? a / b : "Error: división entre 0";
let x = parseFloat(prompt("Ingresa el primer número:"));
let y = parseFloat(prompt("Ingresa el segundo número:"));
let tipo = prompt("Elige la operación: suma, resta, multiplicacion o division");
let resultado;
if (tipo === "suma") {
    resultado = ejecutarOperacion(sumar, x, y);
} else if (tipo === "resta") {
    resultado = ejecutarOperacion(restar, x, y);
} else if (tipo === "multiplicacion") {
    resultado = ejecutarOperacion(multiplicar, x, y);
} else if (tipo === "division") {
    resultado = ejecutarOperacion(dividir, x, y);
} else {
    resultado = "Operación no válida";
}
alert("Resultado: " + resultado);
