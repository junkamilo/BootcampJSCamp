// generos.js

class GenerosMusicales extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._data = null;
  }

  // propiedad para pasar datos desde fuera
  set data(value) {
    this._data = value;
    this.render();
  }
  get data() {
    return this._data;
  }

  render() {
    const d = this._data || {
      title: "Género desconocido",
      description: "No hay descripción disponible."
    };

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin: 0.8rem 0; max-width: 520px; }
        .genre-card {
          background: var(--color-glass-bg, #0f172a88);
          color: var(--text-color, #fff);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 1.2rem;
          display: flex;
          flex-direction: column;
          gap: .8rem;
          transition: transform .25s ease, box-shadow .25s ease;
          position: relative;
        }
        .genre-card:hover { transform: translateY(-6px); box-shadow: 0 10px 30px rgba(0,0,0,.45); }
        .title { font-size: 1.1rem; margin: 0; }
        .desc { margin: 0; opacity: .9; font-size: .95rem; }
        .actions { display:flex; gap: .6rem; align-items:center; margin-top:.6rem; }
        button.like-btn {
          display:inline-flex; align-items:center; gap:.5rem;
          background: transparent; border:1px solid rgba(255,255,255,0.08);
          padding:.45rem .7rem; border-radius:8px; cursor:pointer;
        }
        button.like-btn.liked {
          background: linear-gradient(90deg,#ff7a7a,#ffb57a);
          color: #111; border-color: transparent;
        }
        a.btn-more { text-decoration:none; font-size:.9rem; color:inherit; opacity:.85; }
      </style>

      <article class="genre-card" part="card">
        <div class="card-content">
          <h3 class="title">${this._escape(d.title)}</h3>
          <p class="desc">${this._escape(d.description)}</p>
        </div>
        <div class="actions">
          <button class="like-btn" aria-pressed="false">❤️ <span>Me gusta</span></button>
          <a class="btn-more" href="#">Ver más</a>
        </div>
      </article>
    `;

    // Listener para el botón dentro del Shadow DOM
    const likeBtn = this.shadowRoot.querySelector(".like-btn");
    if (likeBtn) {
      likeBtn.addEventListener("click", () => {
        likeBtn.classList.toggle("liked");
        const pressed = likeBtn.classList.contains("liked");
        likeBtn.setAttribute("aria-pressed", String(pressed));
      });
    }
  }

  connectedCallback() {
    // Si no hay datos pasados, renderizamos igual (fallback)
    if (!this._data) this.render();
  }

  // Simple escape para evitar inyección (básico)
  _escape(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }
}

customElements.define("generos-musicales", GenerosMusicales);

/* --------- Código que carga el JSON y crea componentes --------- */

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".genre-grid");
  if (!container) {
    console.error("No se encontró el contenedor #generos-container en el DOM.");
    return;
  }

  fetch("http://127.0.0.1:5501/JsCamp/generos.json")
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      // Asumimos que `data` es un array. Si no, lo adaptamos.
      const items = Array.isArray(data) ? data : (data.generos || [data]);
      items.forEach(({nombreGenero,descripcionGenero}) => {
        const el = document.createElement("generos-musicales");
        // Normalizamos campos: busca varias claves posibles
        const title = nombreGenero;
        const description = descripcionGenero;
        el.data = { title, description };
        container.appendChild(el);
      });
    })
    .catch(err => {
      console.error("Error cargando JSON:", err);
      container.innerHTML = `<p style="color:#f66">Error al cargar géneros: ${err.message}</p>`;
    });
});

