
const texto = document.getElementById("texto");
const rango = document.getElementById("rango");
const valor = document.getElementById("valor");
const resultado = document.getElementById("resultado");
const boton = document.getElementById("cifrar");

// Mostrar el valor del rango
rango.addEventListener("input", function() {
    valor.textContent = rango.value;
});

// Cifrar mensaje
boton.addEventListener("click", function() {

    let mensaje = texto.value;
    let desplazamiento = Number(rango.value);
    let cifrado = "";

    if (mensaje === "") {
        resultado.textContent = "Escribe un mensaje primero.";
        return;
    }

    for (let letra of mensaje) {

        if (letra >= "a" && letra <= "z") {
            let codigo = letra.charCodeAt(0);
            let nuevo = ((codigo - 97 + desplazamiento) % 26) + 97;
            cifrado += String.fromCharCode(nuevo);
        }

        else if (letra >= "A" && letra <= "Z") {
            let codigo = letra.charCodeAt(0);
            let nuevo = ((codigo - 65 + desplazamiento) % 26) + 65;
            cifrado += String.fromCharCode(nuevo);
        }

        else {
            cifrado += letra;
        }
    }

    resultado.textContent = cifrado;

});
