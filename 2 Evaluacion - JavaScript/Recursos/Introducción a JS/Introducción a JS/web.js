/* CÓDIGO JAVASCRIPT */

// Una variable que se irá incrementado
let contador = 0;
let color = true;
let pSemaforo = document.getElementById("p-semaforo")
let semaforo = document.getElementById("semaforo");

function cambiar_semaforo() {

    if (color == true) { // Si vale "true", hay que cambiar a rojo
        pSemaforo.innerHTML = "Pulsa el botón para cambiar a VERDE:";
        semaforo.style.backgroundColor = "red";
        color = false;
    } else { // Si no, a verde
        pSemaforo.innerHTML = "Pulsa el botón para cambiar a ROJO:";
        semaforo.style.backgroundColor = "green";
        color = true;
    }

}

function mostrar_mensaje() {
    alert("Esta es una alerta de la web");
    console.log("Este es un mensaje de consola");
}

function incrementar() {
    // Incrementa la variable "contador" en 1
    contador++;
}

function ver_contador() {
    alert("Contador: " + contador);
}

function area_tocada() {
    alert("CUIDADO! HAS TOCADO EL RECUADRO!");
}

function puntero_sale() {
    alert("Ha salido el puntero");
}

function click_arriba() {
    alert("Has dejado de pulsar");
}

function puntero_entra_consola() {
    console.log("Ha entrado el puntero");
}

function puntero_sale_consola() {
    console.log("Ha salido el puntero");
}