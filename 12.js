function operacionesMatematicas() {
    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;
    const multiplicar = (a, b) => a * b;
    const dividir = (a, b) => b !== 0 ? a / b : "Error: división entre 0";
    return { sumar, restar, multiplicar, dividir };
}
let operacion = operacionesMatematicas();
let a = parseFloat(prompt("Ingresa el primer número:"));
let b = parseFloat(prompt("Ingresa el segundo número:"));
let mensaje = 
    "Suma: " + operacion.sumar(a, b) + "\n" +
    "Resta: " + operacion.restar(a, b) + "\n" +
    "Multiplicación: " + operacion.multiplicar(a, b) + "\n" +
    "División: " + operacion.dividir(a, b);
alert(mensaje);
