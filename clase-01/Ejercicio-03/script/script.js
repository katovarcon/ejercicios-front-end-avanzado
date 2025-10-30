// 1. Seleccionamos el botón
const boton = document.getElementById("btnResaltar");

// 2. Escuchamos el clic del usuario
boton.addEventListener("click", () => {

  // 3. Seleccionamos todos los elementos con la clase "destacado"
  const destacados = document.querySelectorAll(".destacado");

  // 4. Recorremos la lista de elementos
  destacados.forEach((elemento) => {
    // 5. Cambiamos su color de texto de forma aleatoria
    const colorAleatorio = generarColorAleatorio();
    elemento.style.color = colorAleatorio;
  });
});

// Función auxiliar para generar colores aleatorios
function generarColorAleatorio() {
  const letras = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * 16)];
  }
  return color;
}
