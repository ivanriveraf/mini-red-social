const API_BASE = ''; // misma origin (Render / localhost)

// Elementos del DOM
const formPost = document.getElementById('form-post');
const listaPosts = document.getElementById('lista-posts');
const mensajeForm = document.getElementById('mensaje-form');

// Cargar posts al iniciar
document.addEventListener('DOMContentLoaded', cargarPosts);

async function cargarPosts() {
  try {
    const res = await fetch(`${API_BASE}/api/posts`);
    const data = await res.json();

    if (!data.ok) {
      throw new Error('No se pudieron cargar las publicaciones');
    }

    renderPosts(data.data);
  } catch (error) {
    console.error(error);
    listaPosts.innerHTML = `<p>Ocurrió un error al cargar las publicaciones.</p>`;
  }
}

function renderPosts(posts) {
  if (posts.length === 0) {
    listaPosts.innerHTML = `<p>Aún no hay publicaciones. ¡Sé el primero en compartir algo!</p>`;
    return;
  }

  listaPosts.innerHTML = '';

  posts.forEach((post) => {
    const article = document.createElement('article');
    article.classList.add('post');
    article.dataset.id = post.id;

    const fecha = new Date(post.createdAt);
    const fechaTexto = fecha.toLocaleString('es-CL', {
      dateStyle: 'short',
      timeStyle: 'short'
    });

    article.innerHTML = `
      <div class="post-header">
        <span class="post-autor">${escapeHtml(post.autor)}</span>
        <span class="post-fecha">${fechaTexto}</span>
      </div>
      <div class="post-texto">${escapeHtml(post.texto)}</div>
      ${
        post.imagenUrl
          ? `<div class="post-img"><img src="${post.imagenUrl}" alt="Imagen de la publicación"></div>`
          : ''
      }
      <div class="post-footer">
        <button type="button" class="btn-like">
          ❤️ <span>Me gusta</span>
        </button>
        <span class="likes-count">${post.likes} like(s)</span>
      </div>
    `;

    const btnLike = article.querySelector('.btn-like');
    const likesCount = article.querySelector('.likes-count');

    btnLike.addEventListener('click', async () => {
      try {
        const res = await fetch(`${API_BASE}/api/posts/${post.id}/like`, {
          method: 'POST'
        });
        const data = await res.json();
        if (data.ok) {
          likesCount.textContent = `${data.data.likes} like(s)`;
        }
      } catch (err) {
        console.error(err);
      }
    });

    listaPosts.appendChild(article);
  });
}

// Manejo del formulario
formPost.addEventListener('submit', async (e) => {
  e.preventDefault();
  mensajeForm.textContent = '';

  const formData = new FormData(formPost);

  try {
    const res = await fetch(`${API_BASE}/api/posts`, {
      method: 'POST',
      body: formData
    });

    const data = await res.json();

    if (!data.ok) {
      mensajeForm.textContent = data.message || 'Error al publicar.';
      mensajeForm.style.color = '#ff8080';
      return;
    }

    // Insertar nuevo post al inicio del feed sin recargar
    await cargarPosts();
    formPost.reset();
    mensajeForm.textContent = 'Publicación creada correctamente.';
    mensajeForm.style.color = '#8ff5c9';
  } catch (error) {
    console.error(error);
    mensajeForm.textContent = 'Ocurrió un error al publicar.';
    mensajeForm.style.color = '#ff8080';
  }
});

// Función sencilla para evitar inyección de HTML en texto
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
