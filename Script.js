
// =========================================
// ANO AUTOMÁTICO NO RODAPÉ
// =========================================
document.getElementById("current-year").textContent =
    new Date().getFullYear();


// =========================================
// ABRIR E FECHAR PROJETOS
// =========================================
const projectCards = document.querySelectorAll("[data-project]");
let lastFocusedElement = null;

function abrirProjeto(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    lastFocusedElement = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const closeButton = modal.querySelector(".close-modal");
    if (closeButton) closeButton.focus();
}

function fecharProjeto(modal) {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".modal.is-open") &&
        !document.querySelector(".lightbox.is-open")) {
        document.body.classList.remove("modal-open");
    }

    if (lastFocusedElement) lastFocusedElement.focus();
}

projectCards.forEach(card => {
    const open = () => abrirProjeto(card.dataset.project);

    card.addEventListener("click", open);

    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
        }
    });
});

document.querySelectorAll(".modal").forEach(modal => {
    const closeButton = modal.querySelector(".close-modal");

    if (closeButton) {
        closeButton.addEventListener("click", () => fecharProjeto(modal));
    }

    modal.addEventListener("click", event => {
        if (event.target === modal) fecharProjeto(modal);
    });
});


// =========================================
// AMPLIAR E NAVEGAR PELAS FOTOGRAFIAS
// =========================================
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCounter = lightbox.querySelector(".lightbox-counter");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const lightboxPrev = lightbox.querySelector(".lightbox-prev");
const lightboxNext = lightbox.querySelector(".lightbox-next");

let currentImages = [];
let currentImageIndex = 0;

function imagensVisiveisDoProjeto(modal) {
    return Array.from(modal.querySelectorAll(".gallery-item img"))
        .filter(img =>
            img.getAttribute("src") &&
            img.complete &&
            img.naturalWidth > 0
        );
}

function mostrarImagem(index) {
    if (!currentImages.length) return;

    currentImageIndex =
        (index + currentImages.length) % currentImages.length;

    const img = currentImages[currentImageIndex];

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || "Imagem do projeto";

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${currentImages.length}`;
}

function abrirLightbox(modal, clickedImage) {
    currentImages = imagensVisiveisDoProjeto(modal);

    const index = currentImages.indexOf(clickedImage);
    if (index < 0) return;

    mostrarImagem(index);

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    lightboxClose.focus();
}

function fecharLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";

    if (!document.querySelector(".modal.is-open")) {
        document.body.classList.remove("modal-open");
    }
}

function imagemAnterior() {
    mostrarImagem(currentImageIndex - 1);
}

function proximaImagem() {
    mostrarImagem(currentImageIndex + 1);
}

document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
        const modal = item.closest(".modal");
        const img = item.querySelector("img");

        if (modal && img && img.naturalWidth > 0) {
            abrirLightbox(modal, img);
        }
    });
});

lightboxClose.addEventListener("click", fecharLightbox);
lightboxPrev.addEventListener("click", imagemAnterior);
lightboxNext.addEventListener("click", proximaImagem);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        fecharLightbox();
    }
});


// =========================================
// TECLADO: ESC E SETAS
// =========================================
document.addEventListener("keydown", event => {

    if (lightbox.classList.contains("is-open")) {

        if (event.key === "Escape") fecharLightbox();

        if (event.key === "ArrowLeft") imagemAnterior();

        if (event.key === "ArrowRight") proximaImagem();

        return;
    }

    if (event.key === "Escape") {
        const openModal = document.querySelector(".modal.is-open");

        if (openModal) fecharProjeto(openModal);
    }
});

console.log("Portfólio carregado com sucesso!");
