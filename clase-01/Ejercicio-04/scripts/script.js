// 1. Seleccionamos los elementos del DOM
const imagen = document.getElementById("imagen");
const boton = document.getElementById("btnCambiar");

// 2. Definimos las URLs de las imágenes
const imagen1 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeJQeJyzgAzTEVqXiGe90RGBFhfp_4RcJJMQ&s";
const imagen2 = "https://ralfvanveen.com/wp-content/uploads/2021/06/Placeholder-_-Glossary.svg";

// 3. Creamos una variable para saber cuál imagen está activa
let mostrandoPrimera = true;

// 4. Escuchamos el clic del botón
boton.addEventListener("click", () => {
  if (mostrandoPrimera) {
    // Cambiamos al segundo src
    imagen.setAttribute("src", imagen2);
  } else {
    // Volvemos al original
    imagen.setAttribute("src", imagen1);
  }

  // Alternamos el valor del estado
  mostrandoPrimera = !mostrandoPrimera;
});
