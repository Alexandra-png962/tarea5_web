// ============================
// BOTÓN IR ARRIBA
// ============================

const btnTop = document.getElementById("btnTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 150) {
        btnTop.style.display = "block";
    } else {
        btnTop.style.display = "none";
    }
});

btnTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ============================
// FORMULARIO (ALERTA + LIMPIAR)
// ============================

const formulario = document.querySelector(".formulario");

formulario.addEventListener("submit", function(e) {
    e.preventDefault(); // evita recargar

    // obtener datos
    const nombre = document.querySelector('input[type="text"]').value;
    const correo = document.querySelector('input[type="email"]').value;
    const mensaje = document.querySelector('textarea').value;

    // validación simple
    if (nombre === "" || correo === "" || mensaje === "") {
        alert("Por favor completa todos los campos ❌");
        return;
    }

    // mensaje de éxito
    alert("Mensaje enviado correctamente 👍");

    // limpiar formulario
    formulario.reset();
});