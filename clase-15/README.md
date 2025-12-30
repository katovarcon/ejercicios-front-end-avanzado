# 🌸 Mi Blog Creativo – Consumo de API REST

Este proyecto es una pequeña aplicación web que simula un blog.  
Se conecta a una API pública para mostrar, crear, editar y eliminar publicaciones (posts).

La idea es practicar cómo funciona la comunicación entre el Front-End y una API REST usando JavaScript.

---

## 🚀 API utilizada

Se usó la API pública:

**JSONPlaceholder**  
https://jsonplaceholder.typicode.com/posts  

Esta API es solo de prueba, por lo que los datos no se guardan realmente en el servidor, pero permite simular todas las operaciones.

---

## 🔗 Endpoints usados

| Acción | Endpoint | Método |
|------|--------|--------|
| Obtener posts | `/posts` | GET |
| Crear post | `/posts` | POST |
| Editar post | `/posts/{id}` | PUT |
| Eliminar post | `/posts/{id}` | DELETE |

---

## 🎯 ¿Qué hace la aplicación?

- Muestra una lista de publicaciones usando GET  
- Permite crear un nuevo post con POST  
- Permite editar un post con PUT  
- Permite eliminar un post con DELETE  
- Muestra mensajes de éxito o error  
- Tiene una interfaz creativa, clara y amigable  

---

## 🧠 ¿Cómo funciona?

1. Al presionar **“Cargar posts”**, la app consulta la API y muestra 10 publicaciones.
2. Al escribir un título y contenido y presionar **“Publicar”**, se envía un POST.
3. El post nuevo se agrega inmediatamente a la lista.
4. Los botones **Editar** y **Eliminar** usan PUT y DELETE.
5. Los cambios se reflejan de forma inmediata en pantalla.

---

## 🛠️ Tecnologías usadas

- HTML  
- CSS  
- JavaScript  
- Fetch API  
- JSONPlaceholder  

---

## 🖼️ Capturas

### Vista principal
![Inicio](capturas/inicio.png)

### Crear un post
![Crear](capturas/crear.png)

### Editar un post
![Editar](capturas/editar.png)


---

## 💖 Autor

**Karla Tovar**  
Proyecto de práctica – Carrera Front End  


