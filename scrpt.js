// 1. Mensaje de contacto
function mostrarMensaje() {
alert("Gracias por contactar a Helados Tamayo. Pronto responderemos tu mensaje.");
}

// 2. Resaltar página activa del menů
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(enlace => {
if (enlace.href === window.location.href) {
enlace.style.backgroundColor = "#5dd4ffff";
enlace.style.color = "white";
enlace.style.padding = "5px 10px";
enlace.style.borderRadius = "5px";
}
});

// 3. Mostrar informacion del producto seleccionado
function mostrarProducto(sabor) {
alert("Has seleccionado helado de " + sabor + ". Elaboradocon ingredientes naturales.");
}

// 4. Saludo dinamico segun la hora
const hora = new Date().getHours();
let saludo = "";

if (hora < 12) {
saludo = "Buenos dias";
} else if (hora < 18) {
saludo = "Buenas tardes";
}else {
saludo = "Buenas noches";
}