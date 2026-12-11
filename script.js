const paleta = document.getElementById("paleta");
const aviso = document.getElementById("aviso");
const CANTIDAD = 5;

// Crea un color hex aleatorio, por ejemplo "#a3f2c1"
function colorAleatorio() {
    const numero = Math.floor(Math.random() * 16777216);
    return "#" + numero.toString(16).padStart(6, "0");
}

// Devuelve negro o blanco según qué tan claro es el fondo
function colorTexto(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const brillo = (r * 299 + g * 587 + b * 114) / 1000;
    return brillo > 150 ? "#000" : "#fff";
}

function copiar(hex) {
    const mostrar = () => {
        aviso.textContent = "Copiado: " + hex;
        setTimeout(() => (aviso.textContent = ""), 1500);
    };
    // Si el navegador no permite copiar, igual mostramos el color
    navigator.clipboard.writeText(hex).then(mostrar).catch(() => {
        aviso.textContent = "Color: " + hex;
    });
}

function crearPaleta() {
    paleta.innerHTML = "";
    for (let i = 0; i < CANTIDAD; i++) {
        const caja = document.createElement("div");
        caja.className = "color";
        caja.addEventListener("click", () => copiar(caja.dataset.hex));
        paleta.appendChild(caja);
    }
}

function generar() {
    paleta.querySelectorAll(".color").forEach(caja => {
        const hex = colorAleatorio();
        caja.dataset.hex = hex;
        caja.style.backgroundColor = hex;
        caja.style.color = colorTexto(hex);
        caja.textContent = hex.toUpperCase();
    });
}

document.getElementById("generar").addEventListener("click", generar);

document.addEventListener("keydown", e => {
    if (e.code === "Space") {
        e.preventDefault();
        generar();
    }
});

crearPaleta();
generar();