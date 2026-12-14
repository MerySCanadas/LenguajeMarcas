//EJERCICIO 1
let contenedorBotones = document.getElementById("contenedorBotones");
let botonEstado = document.getElementById("botonEstado");
let acumulado = document.getElementById("acumulado");
let sumar = true;
let totalAcumulado = 0;

for (let i = 0; i <= 9; i++) {
    //contenedorBotones.innerHTML += '<button onclick="pulsarNumero(' + i + ')">' + i + '</button>';
    contenedorBotones.innerHTML += `<button onclick="pulsarNumero(${i})">${i} </button>`;
}


function cambiarEstado() {
    if (sumar == true) {
        botonEstado.innerHTML = "Restar";
        sumar = false;
    } else {
        botonEstado.innerHTML = "Sumar"
        sumar = true;
    }
}

    /*if(botonEstado.innerHTML == "Sumar"){
        botonEstado.innerHTML = "Restar"
    } else {
        botonEstado.innerHTML = "Sumar"
    }*/

function pulsarNumero(numero) {
    if (sumar == true) {
        totalAcumulado += numero
    } else {
        totalAcumulado -= numero
    }

    acumulado.innerHTML = "Acumulado: " + totalAcumulado
}




//EJERCICIO 2
let inputCadena1 = document.getElementById("cadena1");
let inputCadena2 = document.getElementById("cadena2");
let lista = document.getElementById("lista");

// Esta función se ejecuta cada vez que se escribe en cualquiera de los dos inputs (oninput)
function comparar() {
    // Guardo el texto que hay escrito en cada input
    let texto1 = inputCadena1.value;
    let texto2 = inputCadena2.value;

    // Vacío la lista para no acumular resultados anteriores
    lista.innerHTML = "";

    // Aquí iré apuntando las letras que ya he metido en la lista
    let yaAnadidas = "";

    // Recorro el primer texto letra a letra
    for (let i = 0; i < texto1.length; i++) {
        // Guardo la letra en la que estoy
        let letra = texto1.charAt(i);

        // Si la letra está en el segundo texto Y todavía no la he añadido...
        if (texto2.includes(letra) && !yaAnadidas.includes(letra)) {
            // ...la añado a la lista como <li>
            lista.innerHTML += "<li>" + letra + "</li>";

            // ...y la apunto para no volver a añadirla
            yaAnadidas += letra;
        }
    }
}

//EJERCICIO 3
let boton1 = document.getElementById("boton1");
let boton0 = document.getElementById("boton0");
let impar = true;

function cambioNumero() {
    if (impar == true) {
        boton1.innerHTML = "0";
        boton0.innerHTML = "1";
        impar = false;
    } else {
        boton1.innerHTML = "1";
        boton0.innerHTML = "0";
        impar = true;
    }
}

//EJERCICIO 4
let cuadrados = document.getElementById("cuadrados");

let colores = ["yellow", "red", "violet", "orange", "pink"];

for (let i = 0; i < colores.length; i++) {
    cuadrados.innerHTML += '<div class="cuadrado" style="background-color: ' + colores[i] + '"></div>';
}

//EJERCICIO 5
let tablero = document.getElementById("tablero");
let color;


for (let fila = 0; fila < 8; fila++) {

    for (let columna = 0; columna < 8; columna++) {
        if ((fila + columna) % 2 == 0) {
            color = "black";
        } else {
            color = "white";
        }
        tablero.innerHTML += '<div style="display: inline-block; vertical-align: top; width: 25px; height: 25px; background-color: ' + color + '"></div>';
    }
    tablero.innerHTML += "<br>";
}
