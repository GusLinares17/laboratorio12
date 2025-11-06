function crearSecuencia(inicio, paso) {
    let actual = inicio - paso; 
    return function() {
        actual += paso;
        return actual;
    };
}
let inicio = parseFloat(prompt("Ingresa el valor inicial:"));
let paso = parseFloat(prompt("Ingresa el valor de paso (incremento):"));

const secuencia = crearSecuencia(inicio, paso);
let resultado1 = secuencia();
let resultado2 = secuencia();
let resultado3 = secuencia();
let resultado4 = secuencia();

alert(
    "Secuencia generada:\n" +
    resultado1 + ", " +
    resultado2 + ", " +
    resultado3 + ", " +
    resultado4
);

