function mayorDeTres(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}
let a = prompt("Ingresa el primer número:");
let b = prompt("Ingresa el segundo número:");
let c = prompt("Ingresa el tercer número:");
a = parseFloat(a);
b = parseFloat(b);
c = parseFloat(c);
console.log(mayorDeTres(a, b, c));
