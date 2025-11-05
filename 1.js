function esPar(num) {
    return num % 2 === 0;
}

let numero = prompt("Ingresa un número:");
numero = parseInt(numero);

console.log(esPar(numero));
