# 📘 Actividad 2  
## Selección de Métodos HTTP y Manejo de Respuestas

---

## 📌 Consigna

Para cada escenario se debe indicar:

- El **método HTTP** adecuado (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- Un **código de estado HTTP** probable (ej: `200`, `201`, `404`)
- Cómo se debería **mostrar la respuesta al usuario** en la interfaz

---

## 📋 Escenarios

1. Un usuario envía un formulario de registro  
2. Intentas eliminar un producto que no existe  
3. Actualizas el correo electrónico de un perfil  
4. Solicitas la lista de pedidos recientes  

---

## 🧠 Respuestas

### 🔹 Escenario 1: Envío de formulario de registro

- **Método HTTP:** `POST`  
- **Código de estado:** `201 Created`  
- **Respuesta en la interfaz:**  
  Se mostrarará un mensaje de éxito indicando que el usuario fue registrado correctamente y se redirigirá a la página de inicio de sesión.

---

### 🔹 Escenario 2: Eliminar un producto que no existe

- **Método HTTP:** `DELETE`  
- **Código de estado:** `404 Not Found`  
- **Respuesta en la interfaz:**  
  Se mostrará una alerta o mensaje de error informando que el producto no fue encontrado y no pudo ser eliminado.

---

### 🔹 Escenario 3: Actualizar el correo electrónico de un perfil

- **Método HTTP:** `PATCH`  
- **Código de estado:** `200 OK`  
- **Respuesta en la interfaz:**  
  Se mostrará un mensaje de éxito confirmando que el correo electrónico fue actualizado correctamente.

---

### 🔹 Escenario 4: Solicitar la lista de pedidos recientes

- **Método HTTP:** `GET`  
- **Código de estado:** `200 OK`  
- **Respuesta en la interfaz:**  
  Se mostrará la lista de pedidos recientes en pantalla. Opcionalmente, se puede incluir una notificación indicando que los datos se cargaron correctamente.

---

## ✅ Conclusión

Elegir correctamente el método HTTP y el código de estado permite que el frontend pueda interpretar mejor lo que ocurrió en el servidor y mostrar una respuesta clara y útil al usuario.
