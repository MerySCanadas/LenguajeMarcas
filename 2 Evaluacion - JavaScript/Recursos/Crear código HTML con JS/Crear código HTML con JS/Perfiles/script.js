let perfiles = document.getElementById("perfiles");

let nombres = [
    "Carla",
    "Fernando",
    "Luis",
    "Sara"
];

let apellidos = [
    "García Sanz",
    "Fernández Santos",
    "Rosal González",
    "Fresno López"
];

let dnis = [
    "87880755D",
    "55031916T",
    "98580204L",
    "86633305X"
];

let imgs = [
    "imgs/Carla.jpg",
    "imgs/Fernando.webp",
    "imgs/Luis.jpg",
    "imgs/Sara.jpg"
];

for (let i = 0; i < nombres.length; i++) {
    perfiles.innerHTML +=
        "<div class='perfil'>"
        + "<img src='" + imgs[i] + "'>"
        + "<table>"
        + "<tr><th>Nombre:</th><td>" + nombres[i] + "</td></tr>"
        + "<tr><th>Apellidos:</th><td>" + apellidos[i] + "</td></tr>"
        + "<tr><th>DNI:</th><td>" + dnis[i] + "</td></tr>"
        + "</table>"
        + "</div>";
}