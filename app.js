// =========================================================
// PARTE B: DATOS DE LOS PROYECTOS (CAMBIA AQUÍ TUS ENLACES)
// =========================================================
const proyectosPortfolio = [
  {
    titulo: "Larry Tequila",
    motor: "Unity",
    imagen: "./media/gameplay-fondo.gif",
    descripcionCorta: "Proyecto plataformas de combate.",
    descripcionLarga:
      "Juego desarrollado en Unity. Incluye sistemas de combate y movimiento fluido en tres dimensiones, enemigos y diseño de niveles pensado para ofrecer una experiencia fluida y directa.",
    detalles: [
      "Rol: Programación",
      "Estado: Vertical Slice jugable"
    ],
    enlace: "https://javiermoso.itch.io/larry-tequila",
    textoEnlace: "Ver proyecto →"
  },
  {
    titulo: "Dobble Runner",
    motor: "Unity",
    imagen: "./media/dobble-runner.jpg",
    descripcionCorta: "Juegos de carreras cooperativo.",
    descripcionLarga:
      "Título desarrollado desde cero en Unity y blender, centrado en carreras, competición y sistemas de rebufo y cohetes con turbo para jugar con un amigo.",
    detalles: [
      "Rol: Programación, diseño de juego y modelaje",
      "Estado: 2 niveles jugables"
    ],
    enlace: "https://javiermoso.itch.io/doble-runner",
    textoEnlace: "Ver proyecto →"
  },
  {
    titulo: "Bob Appètit",
    motor: "Unity",
    imagen: "./media/bob-apetit.jpg",
    descripcionCorta: "Juego plataformas 3D.",
    descripcionLarga:
      "Título desarrollado para la Global Game Jam premiado como juego original.",
    detalles: [
      "Rol: Programación, diseño de juego",
      "Estado: Vertical Slice Jugable"
    ],
    enlace: "https://coffeegames-team.itch.io/bobappetit",
    textoEnlace: "Ver proyecto →"
  },
  {
    titulo: "Historia Sumergida",
    motor: "Unity",
    imagen: "./media/historia-sumergida.jpg",
    descripcionCorta: "Juego 3D contra reloj.",
    descripcionLarga:
      "Título desarrollado para la Cultural Game Jam de España premiado como uno de los mejores 8 juegos y expuesto en el museo del videojuego OXO de Málaga.",
    detalles: [
      "Rol: Programación, diseño de juego",
      "Estado: Vertical Slice Jugable"
    ],
    enlace: "https://coffeegames-team.itch.io/historia-sumergida",
    textoEnlace: "Ver proyecto →"
  },
  {
    titulo: "Hero Dash",
    motor: "Unity",
    imagen: "./media/hero-dash.jpg",
    descripcionCorta: "Juego 2D por oleadas.",
    descripcionLarga:
      "Título desarrollado para la Mini Game Jam de itchio premiado como uno de los mejores 16 juegos.",
    detalles: [
      "Rol: Programación, diseño de juego",
      "Estado: Jugable"
    ],
    enlace: "https://javiermoso.itch.io/herodash",
    textoEnlace: "Ver proyecto →"
  },
  {
    titulo: "Gunpower and Blood",
    motor: "Unity",
    imagen: "./media/gunpowder.jpg",
    descripcionCorta: "Juego estrategia en tiempo real.",
    descripcionLarga:
      "Título desarrollado por la empresa Tree Games Studio.",
    detalles: [
      "Rol: Programación, diseño de juego",
      "Estado: Próximamente"
    ],
    enlace: "https://store.steampowered.com/app/2497950/Gunpowder_and_Blood/?l=latam",
    textoEnlace: "Ver proyecto →"
  },
  {
    titulo: "Quiz Rociero!!!",
    motor: "Unity",
    imagen: "./media/quiz.jpg",
    descripcionCorta: "Juego quiz.",
    descripcionLarga:
      "Título de preguntas sobre la Romería del Rocío.",
    detalles: [
      "Rol: Programación, diseño de juego",
      "Estado: Publicado"
    ],
    enlace: "https://play.google.com/store/apps/details?id=com.Javier.QuizRocio&utm_source=emea_Med",
    textoEnlace: "Ver proyecto →"
  }
];

// =========================================================
// PARTE C: REFERENCIAS AL GRID Y AL MODAL DEL DOM
// =========================================================
const gridProyectos = document.getElementById("grid-proyectos");

const modalProyecto = document.getElementById("modal-proyecto");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
const modalImagen = document.getElementById("modal-imagen");
const modalMotor = document.getElementById("modal-motor");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescripcionLarga = document.getElementById("modal-descripcion-larga");
const modalDetalles = document.getElementById("modal-detalles");
const modalEnlace = document.getElementById("modal-enlace");

// =========================================================
// PARTE D: FUNCIONES PARA ABRIR Y CERRAR EL MODAL
// =========================================================
function abrirModal(juego) {
  if (!modalProyecto) return;

  if (modalImagen) {
    modalImagen.src = juego.imagen;
    modalImagen.alt = "Captura de " + juego.titulo;
  }
  if (modalMotor) modalMotor.textContent = juego.motor;
  if (modalTitulo) modalTitulo.textContent = juego.titulo;
  if (modalDescripcionLarga) modalDescripcionLarga.textContent = juego.descripcionLarga;

  if (modalDetalles) {
    modalDetalles.innerHTML = "";
    if (Array.isArray(juego.detalles)) {
      juego.detalles.forEach((dato) => {
        const li = document.createElement("li");
        li.textContent = "• " + dato;
        modalDetalles.appendChild(li);
      });
    }
  }

  // Configuramos el enlace directo si tiene una URL válida
  if (modalEnlace) {
    const urlLimpia = typeof juego.enlace === "string" ? juego.enlace.trim() : "";
    if (urlLimpia !== "" && urlLimpia !== "#") {
      modalEnlace.href = urlLimpia;
      modalEnlace.textContent = juego.textoEnlace || "Abrir enlace del proyecto →";
      modalEnlace.style.display = "inline-block";
    } else {
      modalEnlace.removeAttribute("href");
      modalEnlace.style.display = "none";
    }
  }

  modalProyecto.classList.add("abierto");
  modalProyecto.setAttribute("aria-hidden", "false");
}

function cerrarModal() {
  if (!modalProyecto) return;
  modalProyecto.classList.remove("abierto");
  modalProyecto.setAttribute("aria-hidden", "true");
}

if (btnCerrarModal) {
  btnCerrarModal.addEventListener("click", cerrarModal);
}

if (modalProyecto) {
  modalProyecto.addEventListener("click", (event) => {
    if (event.target === modalProyecto) {
      cerrarModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalProyecto && modalProyecto.classList.contains("abierto")) {
    cerrarModal();
  }
});

// =========================================================
// PARTE E: PINTAR LAS TARJETAS CON FOTO AL LADO Y ANIMACIÓN
// =========================================================
function pintarTarjetasProyectos() {
  if (!gridProyectos) return;

  gridProyectos.innerHTML = "";

  proyectosPortfolio.forEach((juego, indice) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-proyecto animar-entrada";
    tarjeta.style.transitionDelay = `${Math.min(indice * 65, 390)}ms`;

    const img = document.createElement("img");
    img.className = "tarjeta-imagen";
    img.src = juego.imagen;
    img.alt = "Imagen de " + juego.titulo;

    const info = document.createElement("div");
    info.className = "tarjeta-info";

    const badge = document.createElement("span");
    badge.className = "badge-motor";
    badge.textContent = juego.motor;

    const titulo = document.createElement("h3");
    titulo.textContent = juego.titulo;

    const desc = document.createElement("p");
    desc.textContent = juego.descripcionCorta;

    const hint = document.createElement("span");
    hint.className = "ver-ficha-hint";
    hint.textContent = "Ver ficha completa →";

    info.appendChild(badge);
    info.appendChild(titulo);
    info.appendChild(desc);
    info.appendChild(hint);

    tarjeta.appendChild(img);
    tarjeta.appendChild(info);

    tarjeta.addEventListener("click", () => {
      tarjeta.classList.add("pulsada");
      setTimeout(() => {
        tarjeta.classList.remove("pulsada");
        abrirModal(juego);
      }, 110);
    });

    gridProyectos.appendChild(tarjeta);
  });
}

// =========================================================
// PARTE F: ANIMACIONES AL HACER SCROLL
// =========================================================
function activarAnimacionesScroll() {
  const elementosContacto = document.querySelectorAll(
    ".encabezado-seccion, .tarjeta-contacto"
  );
  elementosContacto.forEach((el, i) => {
    el.classList.add("animar-entrada");
    el.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
  });

  const elementos = document.querySelectorAll(".animar-entrada");
  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elementos.forEach((el) => observador.observe(el));
}

pintarTarjetasProyectos();
activarAnimacionesScroll();