let bloque = document.getElementById("bloque");

// Espacios desde los bordes
let espacioTop = 0;
let espacioLeft = 0;

// Dimensiones del contenedor grande
let anchoTotal = 700;
let altoTotal = 500;

// Lado del bloque (cuadrado)
let lado = 50;

// Máximo que se puede desplazar
let maxTop = altoTotal - lado;
let maxLeft = anchoTotal - lado;

function arriba() {

    if (espacioTop > 0) {
        espacioTop -= lado;
        bloque.style.top = espacioTop + "px";
    }

}

function abajo() {

    if (espacioTop < maxTop) {
        espacioTop += lado;
        bloque.style.top = espacioTop + "px";
    }

}

function derecha() {

    if (espacioLeft < maxLeft) {
        espacioLeft += lado;
        bloque.style.left = espacioLeft + "px";
    }

}

function izquierda() {

    if (espacioLeft > 0) {
        espacioLeft -= lado;
        bloque.style.left = espacioLeft + "px";
    }

}