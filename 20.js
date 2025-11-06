function descargarArchivo(url, callback) {
    alert("Descargando...");
    setTimeout(() => {
        callback(url);
    }, 2000);
}
function mostrarDescarga(url) {
    alert("Descarga completa de " + url);
}
let url = prompt("Ingresa la URL del archivo a descargar:");
descargarArchivo(url, mostrarDescarga);
