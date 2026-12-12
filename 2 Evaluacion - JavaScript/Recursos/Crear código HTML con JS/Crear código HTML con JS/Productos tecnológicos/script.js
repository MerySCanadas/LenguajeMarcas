let productos = document.getElementById("productos");

let nombres = [
    "Portátil Lenovo",
    "Ratón LG",
    "Monitor HP",
    "Impresora HP",
    "Teclado Logitech"
];
let precios = [
    1099.99,
    19.99,
    120.5,
    501.99,
    30
];
// Aquí lo suyo sería poner una ruta diferente para
// cada producto, pero por agilizar el ejemplo
// ponemos siempre la misma
let imagenes = [
    "imagenes/portátil.jpg",
    "imagenes/ratón.webp",
    "imagenes/monitor.webp",
    "imagenes/impresora.jpg",
    "imagenes/teclado.webp"
]

for (let i = 0; i < nombres.length; i++) {
    productos.innerHTML += "<div class='producto'>"
        + "<img src='" + imagenes[i] + "'>"
        + "<p class='nombre'>" + nombres[i] + "</p>"
        + "<p class='precio'>" + precios[i] + "€</p>"
        + "<div><input type='number'><button>Añadir</button></div>"
        + "</div>";
}