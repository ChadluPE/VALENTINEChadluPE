/**
 * Script interactivo para el detalle de Cinthia
 * Maneja la apertura del sobre, el efecto máquina de escribir
 * y la redirección final.
 */

const heart = document.getElementById('heart');
const envelope = document.getElementById('envelope');
const typewriter = document.getElementById('typewriter');

// El mensaje que aparecerá letra por letra dentro de la carta
const mensaje = "Para descubrirla, da click sobre el corazón...";

// URL a la que enviará el sobre después de la animación
const urlDestino = "Principal.html"; 

// 1. Escuchar el click en el corazón
heart.addEventListener('click', () => {
    // Si el sobre está cerrado, lo abrimos
    if (!envelope.classList.contains('open')) {
        envelope.classList.add('open');
        
        // Esperamos 800ms (tiempo de la animación CSS) para empezar a escribir
        setTimeout(() => {
            escribirTexto();
        }, 800);
    } else {
        // Si ella vuelve a dar click cuando ya está abierto, la manda directo
        window.location.href = urlDestino;
    }
});

// 2. Función de efecto máquina de escribir
let index = 0;
function escribirTexto() {
    if (index < mensaje.length) {
        typewriter.innerHTML += mensaje.charAt(index);
        index++;
        // Velocidad de 70ms por letra
        setTimeout(escribirTexto, 70);
    } else {
        // 3. Redirección automática al terminar el mensaje
        // Esperamos 2 segundos para que alcance a leerlo bien
        setTimeout(() => {
            window.location.href = urlDestino;
        }, 10000);
    }
}