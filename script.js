
// ======================================
// AOMORI — CONFIGURACIÓN
// ======================================

const CONFIG = {
    instagram: "",
    whatsapp: "",
    message: "Hola AOMORI! Quería consultar por sus productos."
};

// Instagram: usuario sin @
// WhatsApp: código de país + número,
// sin espacios, guiones ni signo +.

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

document.body.classList.add("js-enabled");

document.getElementById("year").textContent =
    new Date().getFullYear();


// ======================================
// ANIMACIÓN INICIAL
// ======================================

document.querySelectorAll(".entrance").forEach((element, index) => {

    element.style.setProperty(
        "--delay",
        `${100 + index * 115}ms`
    );

});

requestAnimationFrame(() => {

    requestAnimationFrame(() => {

        document.body.classList.add("ready");

    });

});


// ======================================
// CONTACTO Y REDES SOCIALES
// ======================================

function whatsappURL(message = CONFIG.message) {

    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

}

function configureLink(element, url, enabled, platform) {

    if (enabled) {

        element.href = url;
        element.target = "_blank";
        element.rel = "noopener noreferrer";

    } else {

        element.addEventListener("click", event => {

            event.preventDefault();

            alert(
                `El contacto de ${platform} todavía no está configurado.`
            );

        });

    }

}

document.querySelectorAll("[data-instagram]").forEach(link => {

    configureLink(
        link,
        `https://www.instagram.com/${CONFIG.instagram}/`,
        Boolean(CONFIG.instagram),
        "Instagram"
    );

});

document.querySelectorAll("[data-whatsapp]").forEach(link => {

    configureLink(
        link,
        whatsappURL(),
        Boolean(CONFIG.whatsapp),
        "WhatsApp"
    );

});

document.querySelectorAll("[data-product]").forEach(link => {

    const message =
        `Hola AOMORI! Quería consultar por ${link.dataset.product}.`;

    configureLink(
        link,
        whatsappURL(message),
        Boolean(CONFIG.whatsapp),
        "WhatsApp"
    );

});


// ======================================
// MENÚ RESPONSIVE
// ======================================

const header = document.getElementById("header");

const navigation = document.getElementById("navigation");

const menuButton = document.getElementById("menu-button");

function toggleMenu(force) {

    const open = typeof force === "boolean"
        ? force
        : !navigation.classList.contains("active");

    navigation.classList.toggle("active", open);
    menuButton.classList.toggle("active", open);
    header.classList.toggle("menu-active", open);

    document.body.classList.toggle("menu-open", open);

    menuButton.setAttribute("aria-expanded", String(open));

    menuButton.setAttribute(
        "aria-label",
        open ? "Cerrar menú" : "Abrir menú"
    );

}

menuButton.addEventListener("click", () => {

    toggleMenu();

});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        toggleMenu(false);

    });

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        toggleMenu(false);

    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 750) {

        toggleMenu(false);

    }

});


// ======================================
// REVELADO PROGRESIVO
// ======================================

const animatedElements = document.querySelectorAll(
    ".reveal, .image-reveal"
);

document.querySelectorAll(".product-card").forEach((card, index) => {

    card.style.setProperty(
        "--delay",
        `${index * 90}ms`
    );

});

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: .08,
            rootMargin: "0px 0px -15px 0px"
        }
    );

    animatedElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    animatedElements.forEach(element => {

        element.classList.add("visible");

    });

}


// ======================================
// SCROLL Y PARALLAX
// ======================================

const hero = document.querySelector(".hero");

const heroVisual = document.querySelector(".hero-visual");

const heroBackground = document.querySelector(
    ".hero-background-text"
);

const progressBar = document.getElementById(
    "scroll-progress"
);

let scrollScheduled = false;

function updateScroll() {

    const scroll = window.scrollY;

    const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = maxScroll > 0
        ? Math.min(1, Math.max(0, scroll / maxScroll))
        : 0;

    progressBar.style.transform =
        `scaleX(${progress})`;

    header.classList.toggle(
        "scrolled",
        scroll > 45
    );

    if (!reducedMotion && window.innerWidth > 750) {

        const heroHeight = hero.offsetHeight;

        if (scroll < heroHeight) {

            heroVisual.style.transform =
                `translateY(${scroll * .14}px)`;

            heroBackground.style.transform =
                `translate(-50%, calc(-50% + ${scroll * .19}px))`;

        }

    } else {

        heroVisual.style.transform = "";
        heroBackground.style.transform = "";

    }

    scrollScheduled = false;

}

window.addEventListener("scroll", () => {

    if (!scrollScheduled) {

        scrollScheduled = true;

        requestAnimationFrame(updateScroll);

    }

}, { passive: true });

window.addEventListener("resize", updateScroll);

updateScroll();


// ======================================
// MOVIMIENTO DEL PRODUCTO PRINCIPAL
// ======================================

if (finePointer && !reducedMotion) {

    hero.addEventListener("pointermove", event => {

        const rect = hero.getBoundingClientRect();

        const x =
            (event.clientX - rect.left) / rect.width - .5;

        const y =
            (event.clientY - rect.top) / rect.height - .5;

        heroVisual.style.setProperty(
            "--move-x",
            `${x * 35}px`
        );

        heroVisual.style.setProperty(
            "--move-y",
            `${y * 30}px`
        );

    });

    hero.addEventListener("pointerleave", () => {

        heroVisual.style.setProperty("--move-x", "0px");

        heroVisual.style.setProperty("--move-y", "0px");

    });

}


// ======================================
// GALERÍA HORIZONTAL
// ======================================

const gallery = document.getElementById("product-gallery");

const galleryPrev = document.getElementById("gallery-prev");

const galleryNext = document.getElementById("gallery-next");

const galleryProgress = document.getElementById(
    "gallery-progress-bar"
);

function getCardWidth() {

    const card = gallery.querySelector(".product-card");

    const styles = window.getComputedStyle(gallery);

    const gap = parseFloat(styles.columnGap) || 0;

    return card.getBoundingClientRect().width + gap;

}

function moveGallery(direction) {

    gallery.scrollBy({

        left: direction * getCardWidth(),

        behavior: reducedMotion ? "instant" : "smooth"

    });

}

galleryPrev.addEventListener("click", () => {

    moveGallery(-1);

});

galleryNext.addEventListener("click", () => {

    moveGallery(1);

});

function updateGallery() {

    const max = gallery.scrollWidth - gallery.clientWidth;

    const progress = max > 0
        ? Math.min(1, Math.max(0, gallery.scrollLeft / max))
        : 1;

    galleryProgress.style.transform =
        `scaleX(${.25 + progress * .75})`;

    galleryPrev.disabled = gallery.scrollLeft <= 2;

    galleryNext.disabled =
        max <= 2 || gallery.scrollLeft >= max - 2;

    galleryPrev.style.opacity =
        galleryPrev.disabled ? ".3" : "1";

    galleryNext.style.opacity =
        galleryNext.disabled ? ".3" : "1";

}

gallery.addEventListener(
    "scroll",
    updateGallery,
    { passive: true }
);

window.addEventListener("resize", updateGallery);

updateGallery();


// ======================================
// 04 / SIZE GUIDE
// ======================================

const weightRange = document.getElementById("weight-range");

const weightValue = document.getElementById("weight-value");

const sizeValue = document.getElementById("size-value");

const sizeWhatsapp = document.getElementById("size-whatsapp");

const sizeOptions = document.querySelectorAll(".sizes-row span");


// IMPORTANTE:
// Rangos orientativos de ejemplo.
// Sustituir por los rangos validados de AOMORI.

const sizeChart = [

    { size: "XS", max: 55 },

    { size: "S", max: 65 },

    { size: "M", max: 75 },

    { size: "L", max: 85 },

    { size: "XL", max: 95 },

    { size: "2XL", max: 105 },

    { size: "3XL", max: 120 }

];

let currentSize = "";

function updateSize() {

    const weight = Number(weightRange.value);

    const match = sizeChart.find(
        item => weight <= item.max
    );

    const size = match ? match.size : "Consultar";

    weightValue.textContent = weight;

    sizeValue.textContent = size;

    // Animación al cambiar de talle

    if (currentSize !== size) {

        sizeValue.classList.remove("changed");

        void sizeValue.offsetWidth;

        sizeValue.classList.add("changed");

        currentSize = size;

    }

    // Progreso del selector

    const percentage =
        ((weight - Number(weightRange.min)) /
        (Number(weightRange.max) -
        Number(weightRange.min))) * 100;

    weightRange.style.background = `
        linear-gradient(
            90deg,
            #8270c4 ${percentage}%,
            #34323a ${percentage}%
        )
    `;

    // Destacar talle seleccionado

    sizeOptions.forEach(option => {

        option.classList.toggle(
            "selected",
            option.textContent.trim() === size
        );

    });

    // Mensaje personalizado de WhatsApp

    const message =
        `Hola AOMORI! Peso ${weight} kg y la guía me recomienda el talle ${size}. Quería confirmar si es el talle correcto para mí.`;

    if (CONFIG.whatsapp) {

        sizeWhatsapp.href = whatsappURL(message);

        sizeWhatsapp.target = "_blank";

        sizeWhatsapp.rel = "noopener noreferrer";

    }

}

weightRange.addEventListener("input", updateSize);

if (!CONFIG.whatsapp) {

    sizeWhatsapp.addEventListener("click", event => {

        event.preventDefault();

        alert(
            "El número de WhatsApp todavía no está configurado."
        );

    });

}

updateSize();


// ======================================
// AOMORI
// ======================================

console.log(
    "%c AOMORI — Independent Fightwear",
    "background:#0b0b0d;color:#b6a9e6;padding:15px;font-size:18px;"
);
