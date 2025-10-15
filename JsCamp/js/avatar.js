// creamos una clase de tipo elemento html
class DevjobsAvatar extends HTMLElement {
  constructor() {
    //super() llama al constructor de HTMLElement. Es obligatorio cuando extiendes una clase.
    super();
    //¿Qué hace el Shadow DOM? Aísla el HTML y CSS del componente del resto de la página. Tus estilos dentro del shadowRoot no "contaminarán" el sitio, ni el sitio afectará tus estilos.
    this.attachShadow({ mode: "open" }); //mode: "open" significa que desde JavaScript externo puedes acceder a element.shadowRoot
  }

  //Este método pinta el contenido dentro del shadow DOM
  render() {
    /**
     * this.getAttribute("service") lee el atributo service si lo colocas en el HTML: <devjobs-avatar service="github">.
        || "github" es el valor por defecto si el atributo no existe.
     */
    const service = this.getAttribute("service") || "github";
    const username = this.getAttribute("username") || "usuario";
    const size = this.getAttribute("size") || "48";

    // Construimos la URL usando la API de unavatar.io
    const avatarURL = `https://unavatar.io/${service}/${username}?size=${size}`;

    // Escribimos el HTML dentro del shadowRoot
    this.shadowRoot.innerHTML = `
      <style>
        img {
          display: block;
          margin: auto;
          border-radius: 50%;
          background-color: hsl(0, 0%, 90%);
          width: ${size}px;
          height: ${size}px;
          border: 1px solid white;
        }
      </style>
      <img src="${avatarURL}" alt="Avatar de ${username}">
    `;
  }

  // 3️⃣ Se ejecuta automáticamente cuando el componente se inserta en el DOM
  connectedCallback() {
    this.render();
  }
}

//Registramos el nuevo elemento personalizado
customElements.define("devjobs-avatar", DevjobsAvatar);
