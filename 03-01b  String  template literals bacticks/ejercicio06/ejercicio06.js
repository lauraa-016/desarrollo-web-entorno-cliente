// Datos
const usuario = {
    nombre: "Beatriz",
    descripcion: "Apasionada del desarrollo web, la inteligencia artificial y los videojuegos."
};

// Generamos el texto con backticks
let mensaje = `Perfil de ${usuario.nombre}: ${usuario.descripcion}`;

// Comprobamos si la descripción supera los 50 caracteres
let descripcionFinal = usuario.descripcion;

if (descripcionFinal.length > 50) {
    descripcionFinal = descripcionFinal.slice(0, 50) + "...";
}

// Creamos el resultado final
mensaje = `Perfil de ${usuario.nombre}: ${descripcionFinal}`;

// Mostramos el resultado
console.log(mensaje);