// Espera a que la página se cargue completamente
document.addEventListener('DOMContentLoaded', () => {
    // Obtiene el botón y el mensaje de respuesta por su ID
    const forgiveBtn = document.getElementById('forgive-btn');
    const responseMsg = document.getElementById('response-message');

    // Agrega un "escuchador" de eventos al botón (lo que pasa al hacer click)
    forgiveBtn.addEventListener('click', () => {
        // 1. Oculta el botón de "Perdonar"
        forgiveBtn.style.display = 'none';

        // 2. Muestra el mensaje de respuesta
        responseMsg.classList.remove('hidden');

        // 3. Aplica la animación de aparición al mensaje
        setTimeout(() => {
            responseMsg.style.opacity = 1;
        }, 10); // Un pequeño retraso para asegurar la transición
        
        // Opcional: Podrías reproducir un sonido o añadir otro efecto aquí
        console.log("¡Perdón aceptado!");
    });
});