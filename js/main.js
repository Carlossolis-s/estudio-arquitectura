// ==========================================================================
// Estudio Verde — configuración de contacto
// Reemplazar estos valores por los datos reales antes de publicar.
// ==========================================================================
const CONTACTO = {
  whatsappNumero: "+56990662064", // TODO: reemplazar por el número real de Paula, formato internacional sin +
  whatsappMensajeDefault: "Hola! Vi la web de Estudio Verde y quería hacer una consulta",
  mail: "hola@estudioverde.com.ar", // TODO: reemplazar por el mail real del estudio
  instagramUsuario: "@estudioverde", // TODO: reemplazar
  instagramUrl: "https://instagram.com/estudioverde" // TODO: reemplazar
};

function construirLinkWhatsapp() {
  const numero = CONTACTO.whatsappNumero.replace(/\D/g, "");
  const mensaje = encodeURIComponent(CONTACTO.whatsappMensajeDefault);
  return `https://wa.me/${numero}?text=${mensaje}`;
}

function aplicarLinksDeContacto() {
  const linkWhatsapp = construirLinkWhatsapp();
  document.querySelectorAll(".js-whatsapp-link").forEach((el) => {
    el.href = linkWhatsapp;
  });
  document.querySelectorAll(".js-whatsapp-text").forEach((el) => {
    el.textContent = "WhatsApp";
  });

  document.querySelectorAll(".js-mail-link").forEach((el) => {
    el.href = `mailto:${CONTACTO.mail}`;
  });
  document.querySelectorAll(".js-mail-text").forEach((el) => {
    el.textContent = CONTACTO.mail;
  });

  document.querySelectorAll(".js-instagram-link").forEach((el) => {
    el.href = CONTACTO.instagramUrl;
  });
  document.querySelectorAll(".js-instagram-text").forEach((el) => {
    el.textContent = CONTACTO.instagramUsuario;
  });
}

// ==========================================================================
// Header sticky + menú mobile
// ==========================================================================
function initHeader() {
  const header = document.getElementById("header");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    header.classList.toggle("nav-open", isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      header.classList.remove("nav-open");
    });
  });
}

// ==========================================================================
// Lightbox de la galería
// ==========================================================================
function initLightbox() {
  const items = Array.from(document.querySelectorAll(".gallery__item"));
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  let indiceActual = 0;

  function abrir(indice) {
    indiceActual = indice;
    const item = items[indiceActual];
    img.src = item.dataset.full;
    img.alt = item.querySelector("img").alt;
    lightbox.hidden = false;
  }

  function cerrar() {
    lightbox.hidden = true;
    img.src = "";
  }

  function mover(delta) {
    indiceActual = (indiceActual + delta + items.length) % items.length;
    abrir(indiceActual);
  }

  items.forEach((item, indice) => {
    item.addEventListener("click", () => abrir(indice));
  });

  closeBtn.addEventListener("click", cerrar);
  prevBtn.addEventListener("click", () => mover(-1));
  nextBtn.addEventListener("click", () => mover(1));

  lightbox.addEventListener("click", (evento) => {
    if (evento.target === lightbox) cerrar();
  });

  document.addEventListener("keydown", (evento) => {
    if (lightbox.hidden) return;
    if (evento.key === "Escape") cerrar();
    if (evento.key === "ArrowLeft") mover(-1);
    if (evento.key === "ArrowRight") mover(1);
  });
}

// ==========================================================================
// Formulario de contacto → mailto:
//
// Sitio 100% estático sin backend: el envío arma un mailto: con los datos
// completados. Para conectar un servicio real (Formspree, Web3Forms, etc.)
// más adelante, alcanza con agregar `action="https://..."` y method="POST"
// al <form> en index.html y quitar (o dejar como fallback) este listener.
// ==========================================================================
function initFormularioContacto() {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const nota = document.getElementById("formNote");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validar() {
    let valido = true;
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    if (!nameInput.value.trim()) {
      nameError.textContent = "Contanos tu nombre.";
      valido = false;
    }
    if (!EMAIL_REGEX.test(emailInput.value.trim())) {
      emailError.textContent = "Ingresá un mail válido.";
      valido = false;
    }
    if (!messageInput.value.trim()) {
      messageError.textContent = "Contanos brevemente tu proyecto.";
      valido = false;
    }
    return valido;
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    nota.textContent = "";

    if (!validar()) return;

    const asunto = encodeURIComponent(`Consulta desde la web — ${nameInput.value.trim()}`);
    const cuerpo = encodeURIComponent(
      `Nombre: ${nameInput.value.trim()}\nMail: ${emailInput.value.trim()}\n\n${messageInput.value.trim()}`
    );

    window.location.href = `mailto:${CONTACTO.mail}?subject=${asunto}&body=${cuerpo}`;
    nota.textContent = "Se va a abrir tu cliente de mail con la consulta ya redactada. Si no pasa nada, escribinos directo a " + CONTACTO.mail + ".";
  });
}

// ==========================================================================
// Init
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  aplicarLinksDeContacto();
  initHeader();
  initLightbox();
  initFormularioContacto();

  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = `© ${new Date().getFullYear()} Estudio Verde`;
  }
});
