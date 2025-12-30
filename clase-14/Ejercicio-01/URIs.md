# 📤 Envío de datos con Fetch API (POST)

Este documento explica cómo funciona un formulario HTML que envía datos a una API usando el método **POST** y la función `fetch()` de JavaScript.

---

## 📌 Objetivo

Permitir que un usuario complete un formulario y envíe un post a un servidor externo, mostrando mensajes de estado según el resultado de la operación.

---

## 🧩 Código completo

```js
// 1. OBTENCIÓN DE ELEMENTOS DEL DOM
// Referencia al formulario HTML (debe tener id="postForm").
const form = document.getElementById("postForm");
// Referencia al elemento donde se mostrarán los mensajes de estado (éxito/error).
const message = document.getElementById("message");

// 2. MANEJADOR DEL EVENTO SUBMIT
// Agregamos un listener para interceptar el envío del formulario.
form.addEventListener("submit", function (event) {
  // Detenemos la acción por defecto del formulario (que es recargar la página).
  event.preventDefault();

  // 📢 Informamos al usuario que la operación está en curso.
  message.textContent = "Enviando...";

  // 📦 PREPARACIÓN DE DATOS
  // Creamos el objeto con los datos obtenidos de los campos del formulario.
  const postData = {
    // Asume que el formulario tiene campos nombrados 'title' y 'body'.
    title: form.title.value,
    body: form.body.value
  };

  // 🚀 INICIO DEL FETCH (MÉTODO POST)
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST", // 👈 Crear un nuevo recurso
    headers: {
      // Indicamos al servidor que el cuerpo es JSON
      "Content-Type": "application/json"
    },
    // Convertimos el objeto JavaScript a JSON
    body: JSON.stringify(postData)
  })
    // 3. MANEJO DE LA RESPUESTA HTTP
    .then((response) => {
      // response.ok es true para status 200 o 201
      if (response.ok) {
        // ✅ Éxito
        message.textContent = "¡Post creado!";
      } else {
        // ❌ Error HTTP
        throw new Error("Error HTTP: " + response.status);
      }
    })
    // 4. MANEJO DE ERRORES
    .catch((error) => {
      console.error("Fallo en la petición POST:", error);
      message.textContent = "Error al enviar";
    });
});
