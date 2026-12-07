
document.addEventListener("DOMContentLoaded", function () {

  // Actualizar año automáticamente
  const anio = document.getElementById("anio");

  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  // Botón de WhatsApp
  const whatsapp = document.getElementById("whatsapp");

  if (whatsapp) {
    whatsapp.addEventListener("click", function () {
      console.log("Contacto por WhatsApp: Nexora Digital");
    });
  }

  // Animación de entrada de las tarjetas
  const tarjetas = document.querySelectorAll(".tarjeta");

  tarjetas.forEach(function (tarjeta, index) {
    tarjeta.style.animation = `aparecer 0.6s ease ${index * 0.15}s both`;
  });

});
