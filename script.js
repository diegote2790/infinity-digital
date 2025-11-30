// Esperar a que el documento cargue completamente
document.addEventListener('DOMContentLoaded', () => {
    
    console.log("Sistema de Infinity Digital iniciado correctamente.");

    // Seleccionamos el botón principal del Hero
    const ctaButton = document.getElementById('cta-button');

    // Agregamos un evento de escucha al botón
    if(ctaButton) {
        ctaButton.addEventListener('click', () => {
            // Scroll suave hacia la sección de contacto
            document.getElementById('contacto').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }

    // Efecto simple en el Header al hacer scroll (Cambia opacidad)
    window.addEventListener('scroll', () => {
        const header = document.getElementById('main-header');
        if (window.scrollY > 50) {
            header.style.padding = "0.5rem 5%";
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
        } else {
            header.style.padding = "1rem 5%";
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        }
    });

});

// Función simple para el botón de enviar (demo)
function showAlert() {
    alert("¡Gracias por contactar a Infinity Digital! Diego o Jesica te responderán pronto.");
}