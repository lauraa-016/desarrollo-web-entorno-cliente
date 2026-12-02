// Datos
const usuarios = [" ana ", "PEDRO", "maria "];

// Limpiamos y formateamos los nombres
const usuariosFormateados = usuarios.map(nombre => {
    nombre = nombre.trim().toLowerCase();
    return nombre.charAt(0).toUpperCase() + nombre.slice(1);
});

// Creamos el bloque HTML
const listaHTML = `
<ul>
    ${usuariosFormateados.map(nombre => `<li>${nombre}</li>`).join("")}
</ul>
`;

// Mostramos el resultado
document.writeln(listaHTML);

// Extra: alineamos los nombres en consola
usuariosFormateados.forEach(nombre => {
    console.log(nombre.padEnd(10));
});