// Obtenemos referencia al botón
const boton = document.getElementById("btnColor");

// Función que genera un color aleatorio en formato hexadecimal
function generarColorAleatorio() {
  const letras = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Evento de clic para cambiar el color de fondo
boton.addEventListener("click", () => {
  const nuevoColor = generarColorAleatorio();
  document.body.style.backgroundColor = nuevoColor;
});
