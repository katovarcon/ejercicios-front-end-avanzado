# 📘 Actividad 3  
## Flujo de Comunicación Cliente–Servidor

---

## 📌 Consigna

Describir paso a paso, desde la perspectiva del **front-end**, cómo se realiza la siguiente acción:

> Un usuario quiere editar el título de una publicación en un blog (ID: 15) y guardar los cambios.

Debe incluir:
- Método HTTP utilizado  
- URI construida  
- Datos enviados al servidor  
- Posibles respuestas del servidor  
- Cómo se actualiza la interfaz según la respuesta  

---

## 🧩 Escenario

Un usuario desea **editar el título** de una publicación existente y guardar los cambios en el servidor.

---

## 🔹 Paso 1 — Preparar la solicitud

### Método HTTP
`PATCH`

Se usa porque solo se actualiza una parte del recurso (el título).

### URI construida

https://api.example.com/posts/15


### Datos enviados al servidor
```json
{
  "title": "Nuevo título de la publicación"
}

### Paso 2: Enviar la solicitud

Se utiliza `fetch` o Axios para enviar la solicitud PATCH al servidor
con los datos del nuevo título.

## Paso 3: Respuesta del servidor

    Código                      Significado
  --------------------------- ----------------------------------------------
  200 OK                      La publicación fue actualizada correctamente
  400 Bad Request             Datos inválidos
  404 Not Found               La publicación no existe
  500 Internal Server Error   Error interno del servidor

## Paso 4: Actualizar la interfaz

-   **200:** Mostrar nuevo título y mensaje de éxito\
-   **400:** Mostrar error de validación\
-   **404:** Mostrar que no existe la publicación\
-   **500:** Mostrar error del servidor
