// Esta variable representa a <input id="input-dni">
// Nos permite interactuar con este elemento
let inputDNI = document.getElementById("input-dni");
let letrasDNI = "TRWAGMYFPDXBNJZSQVHLCKE";
// [0-9]{8} significa que tiene que empezar con 8 dígitos
// [A-Za-z] significa que tiene que acabar con una letra (mayús./minús.)
// ^ significa que la cadena tiene que empezar ahí
// $ significa que la cadena tiene que acabar ahí
// Con ^ y $ forzamos a que la cadena sea exactamente la expresión
let expresionDNI = /^[0-9]{8}[A-Za-z]{1}$/;

// Variable para manejar el input del nombre
let inputNombre = document.getElementById("input-nombre");
// * es para "mínimo 0, máximo infinito"
// + es para "mínimo 1, máximo infinito"
let expresionNombre = /^[A-Z]{1}[a-z]*$/;

function verificar_dni() {
    let textoIntroducido = inputDNI.value;

    if (textoIntroducido.match(expresionDNI)) {
        // substr(posición inicial, cantidad de caracteres)
        // parseInt(string) convierte de string a entero
        let numero = parseInt(textoIntroducido.substr(0, 8));
        let letra = textoIntroducido.charAt(8).toUpperCase();
        let resto = numero % 23;

        if (letra == letrasDNI.charAt(resto)) {
            inputDNI.style.backgroundColor = "green";
        } else {
            inputDNI.style.backgroundColor = "red";
        }
        
    } else {
        inputDNI.style.backgroundColor = "red";
    }

}

function verificar_nombre() {
    let nombreIntroducido = inputNombre.value;

    if (nombreIntroducido.match(expresionNombre)) {
        inputNombre.style.backgroundColor = "green";
    } else {
        inputNombre.style.backgroundColor = "red";
    }

}