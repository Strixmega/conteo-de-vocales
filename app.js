// Solicitar cuántas palabras ingresará el usuario
let cantidad = parseInt(prompt("¿Cuántas palabras desea ingresar?"));

let palabras = [];

// Solicitar las palabras y guardarlas en el array
for (let i = 0; i < cantidad; i++) {
    let palabra = prompt("Ingrese la palabra " + (i + 1) + ":");
    palabras.push(palabra);
}

// Función expresiva para contar vocales
const contarVocales = function (palabra) {
    let vocales = ["a", "e", "i", "o", "u"];
    let contador = 0;

    palabra = palabra.toLowerCase();

    for (let letra of palabra) {
        if (vocales.includes(letra)) {
            contador++;
        }
    }

    return contador;
};

// Unir todas las palabras en una sola cadena
let textoUnido = palabras.join("");

// Contar el total de vocales
let totalVocales = contarVocales(textoUnido);

// Mostrar resultados
console.log("Total de vocales:", totalVocales);
window.alert("La cantidad total de vocales es: " + totalVocales);
document.getElementById("resultado").innerHTML =
    "La cantidad total de vocales es: <strong>" + totalVocales + "</strong>";