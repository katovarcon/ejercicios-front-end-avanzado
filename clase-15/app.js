const API_BASE_URL = "https://jsonplaceholder.typicode.com/posts";

const postsContainer = document.getElementById("posts-container");
const loadButton = document.getElementById("load-posts-btn");

let allPosts = [];
const DEFAULT_LIMIT = 10;

// --------------------
// MENSAJES
// --------------------
function setStatus(elementId, message, isError = false) {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.className = isError ? "error status-message" : "success status-message";

  if (!isError) {
    setTimeout(() => {
      el.textContent = "";
      el.className = "status-message";
    }, 3000);
  }
}

// --------------------
// MOSTRAR POSTS
// --------------------
function displayPosts(posts) {
  postsContainer.innerHTML = posts.map(post => `
    <li class="post-item" id="post-${post.id}">
      <h3>${post.title}</h3>
      <p id="body-${post.id}">${post.body.substring(0,100)}...</p>
      <div class="post-actions">
        <small>Usuario ${post.userId}</small>
        <div>
          <button class="btn-action btn-edit" onclick="handleEditClick(${post.id})">Editar</button>
          <button class="btn-action btn-delete" onclick="handleDeleteClick(${post.id})">Eliminar</button>
        </div>
      </div>
    </li>
  `).join("");
}

// --------------------
// GET
// --------------------
async function fetchPosts() {
  try {
    postsContainer.innerHTML = "Cargando...";
    const res = await fetch(API_BASE_URL);
    const data = await res.json();
    allPosts = data;
    displayPosts(allPosts.slice(0, DEFAULT_LIMIT));
    setStatus("get-status", "Posts cargados correctamente");
  } catch {
    setStatus("get-status", "Error al cargar", true);
  }
}

loadButton.addEventListener("click", fetchPosts);

// --------------------
// POST
// --------------------
document.getElementById("create-post-form").addEventListener("submit", async e => {
  e.preventDefault();

  const title = newTitle.value;
  const body = newBody.value;

  try {
    const res = await fetch(API_BASE_URL, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({title, body, userId:1})
    });

    const data = await res.json();
    allPosts.unshift(data);
    displayPosts(allPosts.slice(0, DEFAULT_LIMIT));
    setStatus("post-status","Post publicado");
    e.target.reset();
  } catch {
    setStatus("post-status","Error al publicar",true);
  }
});

// --------------------
// PUT
// --------------------
async function handleEditClick(id) {
  const post = allPosts.find(p => p.id === id);
  const title = prompt("Nuevo título", post.title);
  const body = prompt("Nuevo contenido", post.body);

  const res = await fetch(API_BASE_URL+"/"+id,{
    method:"PUT",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({title, body, userId: post.userId})
  });

  post.title = title;
  post.body = body;
  displayPosts(allPosts.slice(0, DEFAULT_LIMIT));
  setStatus("get-status","Post actualizado");
}

// --------------------
// DELETE
// --------------------
async function handleDeleteClick(id) {
  await fetch(API_BASE_URL+"/"+id,{method:"DELETE"});
  allPosts = allPosts.filter(p=>p.id!==id);
  displayPosts(allPosts.slice(0, DEFAULT_LIMIT));
  setStatus("get-status","Post eliminado");
}
