// Datos de los usuarios
const nombre1 = "Laura García";
const edad1 = 29;
const ciudad1 = "Madrid";

const nombre2 = "Carlos López";
const edad2 = 25;
const ciudad2 = "Málaga";

const nombre3 = "Ana Martínez";
const edad3 = 32;
const ciudad3 = "Sevilla";

// Creamos las tarjetas HTML
const tarjetaUsuario1 = `
<div class="tarjeta">
    <h2>${nombre1}</h2>
    <p>Edad: ${edad1}</p>
    <p>Ciudad: ${ciudad1}</p>
</div>
`;

const tarjetaUsuario2 = `
<div class="tarjeta">
    <h2>${nombre2}</h2>
    <p>Edad: ${edad2}</p>
    <p>Ciudad: ${ciudad2}</p>
</div>
`;

const tarjetaUsuario3 = `
<div class="tarjeta">
    <h2>${nombre3}</h2>
    <p>Edad: ${edad3}</p>
    <p>Ciudad: ${ciudad3}</p>
</div>
`;

// Mostramos las tarjetas
document.writeln(tarjetaUsuario1);
document.writeln(tarjetaUsuario2);
document.writeln(tarjetaUsuario3);