// Datos
const nombre = " juan pérez ";
const producto = "Teclado mecánico RGB";
const fecha = "09/10/2025";

// Quitamos los espacios extra
let nombreLimpio = nombre.trim();

// Convertimos la primera letra de cada palabra en mayúscula
nombreLimpio = nombreLimpio.split(" ").map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1)).join(" ");

// Creamos la plantilla de correo
let mensaje = `Hola ${nombreLimpio}, tu pedido del producto ${producto} se enviará el ${fecha}.`;

// Convertimos todo el mensaje a mayúsculas
mensaje = mensaje.toUpperCase();

// Mostramos el resultado
console.log(mensaje);