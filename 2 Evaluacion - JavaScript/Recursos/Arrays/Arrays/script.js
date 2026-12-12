let array = ["Esto", "Es", "Un", "Array"];
let div = document.getElementById("elementos-array");

for (let i = 0; i < array.length; i++) {
    //alert("Elemento " + i + ": " + array[i]);
    div.innerHTML += "<p>" + array[i] + "</p>";
}