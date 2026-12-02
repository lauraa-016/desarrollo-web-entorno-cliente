// Datos
const producto = "auriculares inalámbricos";
const precio = 59.99;
const marca = "SoundMax";

// Creamos el texto con backticks
let descripcion = `Los ${producto} de la marca ${marca} cuestan ${precio}€.`;

// Convertimos la primera letra de cada palabra a mayúscula
descripcion = descripcion.split(" ").map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1)).join(" ");

// Cambiamos € por euros
descripcion = descripcion.replace("€", "euros");

// Mostramos el resultado
console.log(descripcion);