// Datos
const nombre = "Lucía";
const hobby = "leer libros de ciencia ficción";

// Creamos el mensaje
let mensaje = `A ${nombre} le encanta ${hobby}.`;

// Mostramos cuántas letras tiene el mensaje
console.log("Longitud del mensaje: " + mensaje.length);

// Comprobamos si incluye la palabra ficción
console.log("¿Incluye ficción?: " + mensaje.includes("ficción"));

// Reemplazamos ficción por aventuras
let mensajeModificado = mensaje.replace("ficción", "aventuras");
console.log(mensajeModificado);

// Convertimos la oración a minúsculas
console.log(mensaje.toLowerCase());

// Convertimos la oración a mayúsculas
console.log(mensaje.toUpperCase());

// Convertimos todo el mensaje a mayúsculas
mensaje = mensaje.toUpperCase();
console.log(mensaje);