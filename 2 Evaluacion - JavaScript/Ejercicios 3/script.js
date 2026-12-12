
//Guardo en variables los elementos del HTML que quiero usar
let inputCadena = document.getElementById("cadena");
let botonTrocear = document.getElementById("botonTrocear");
let ulLista = document.getElementById("lista");

function trocear(){
    let texto = inputCadena.value;
    ulLista.innerHTML = "";
    for (let i = 0; i < texto.length; i++) {
        let li = document.createElement("li");
        li.textContent = texto[i];
        ulLista.appendChild(li);
    }
}


//EJERCICIO 2

let inputPixeles = document.getElementById("pixeles");
let cuadrado = document.getElementById("cuadrado");
let lado = 50;

function cambiarTamanio() {
    let pixeles = parseInt(inputPixeles.value);
    lado += pixeles;
    cuadrado.style.width = lado + "px";
    cuadrado.style.height = lado + "px";
}

//EJERCICIO 3
let contenedor = document.getElementById("contenedor");
let html = "";

for (let f = 0; f < 5; f++) {          // 5 filas
    html += "<div>";
    for (let b = 0; b < 5; b++) {      // 5 botones por fila
        html += '<button onclick="pulsado()">Púlsame</button>';
    }
    html += "</div>";
}

contenedor.innerHTML += html;

function pulsado() {
    alert("Botón pulsado!");
}




