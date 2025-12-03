

const form = document.getElementById("formContacto");
const nombreInput = document.getElementById("nombreInput");
const descripcionInput = document.getElementById("descripcionInput");
const correoInput = document.getElementById("correoInput");

const fotoPerfil = document.getElementById("fotoPerfil");
const linkYoutube = document.getElementById("linkYoutube");
const linkGithub = document.getElementById("linkGithub");



form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = nombreInput.value.trim();
    let descripcion = descripcionInput.value.trim();
    let correo = correoInput.value.trim();

    let errores = [];

    if (nombre.length < 3) {
        errores.push("El nombre debe tener al menos 3 caracteres.");
    }

    if (descripcion.length < 5) {
        errores.push("La descripción debe ser más larga.");
    }

    if (!validarEmail(correo)) {
        errores.push("El correo no es válido.");
    }

    if (errores.length > 0) {
        alert("Errores encontrados:\n\n" + errores.join("\n"));
        return;
    }

    alert("Formulario enviado correctamente 🎉");
    form.reset();
});



function validarEmail(email) {
    let exp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return exp.test(email);
}




fotoPerfil.addEventListener("mouseover", () => {
    fotoPerfil.style.transform = "scale(1.1)";
    fotoPerfil.style.transition = "0.3s";
});

fotoPerfil.addEventListener("mouseout", () => {
    fotoPerfil.style.transform = "scale(1)";
});




linkYoutube.addEventListener("click", () => {
    console.log("Abriendo YouTube...");
});

linkGithub.addEventListener("click", () => {
    console.log("Abriendo GitHub...");
});


window.addEventListener("load", () => {
    console.log("Página cargada correctamente.");
});
