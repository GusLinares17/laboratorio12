const componerTransformaciones = (f1, f2) => (texto) => f2(f1(texto));
const aMayusculas = (texto) => texto.toUpperCase();
const agregarSigno = (texto) => texto + "!";
const transformar = componerTransformaciones(aMayusculas, agregarSigno);
let texto = prompt("Ingresa un texto:");
let resultado = transformar(texto);
alert("Resultado: " + resultado);
