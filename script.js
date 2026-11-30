
// =========================================
// AOMORI — CONFIGURACIÓN GENERAL
// =========================================

const CONFIG = {
    instagram: "",
    whatsapp: "",
    message: "Hola AOMORI! Quería consultar por sus productos."
};

// Agregar el usuario de Instagram sin @.
// Agregar el número de WhatsApp con código de país,
// sin +, espacios ni guiones.

document.body.classList.add("js-enabled");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

// =========================================
// ICONOS
// =========================================

if (window.lucide) {
    lucide.createIcons();
}

document.getElementById("year").textContent =
    new Date().getFullYear();

// =========================================
// ENLACES DE CONTACTO
// =========================================

function whatsappURL(message = CONFIG.message) {
    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

function configureContact(link, url, configured, platform) {
    if (configured) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    } else {
        link.addEventListener("click", event => {
            event.preventDefault();

            alert(
                `El enlace de ${platform} todavía no está configurado.`
            );
        });
    }
}

document.querySelectorAll("[data-instagram]").forEach(link => {
    configureContact(
        link,
        `https://www.instagram.com/${CONFIG.instagram}/`,
        Boolean(CONFIG.instagram),
        "Instagram"
    );
});

document.querySelectorAll("[data-whatsapp]").forEach(link => {
    configureContact(
        link,
        whatsappURL(),
        Boolean(CONFIG.whatsapp),
        "WhatsApp"
    );
});

document.querySelectorAll("[data-product]").forEach(link => {
    const product = link.dataset.product;

    const message =
        `Hola AOMORI! Quería consultar por ${product}.`;

    configureContact(
        link,
        whatsappURL(message),
        Boolean(CONFIG.whatsapp),
        "WhatsApp"
    );
});

// =========================================
// PANTALLA DE CARGA
// =========================================

const loader = document.getElementById("loader");
const loaderBar = document.getElementById("loader-bar");
const loaderCounter = document.getElementById("loader-counter");

let loadingProgress = 0;
let pageLoaded = document.readyState === "complete";
let loadingFinished = false;

window.addEventListener("load", () => {
    pageLoaded = true;
});

const loadingStart = performance.now();

function finishLoading() {
    if (loadingFinished) return;

    loadingFinished = true;

    loaderBar.style.width = "100%";
    loaderCounter.textContent = "100%";

    loader.classList.add("loaded");
    document.body.classList.add("ready");

    setTimeout(() => {
        loader.style.display = "none";
    }, 1100);
}

function animateLoader(now) {

    if (reducedMotion) {
        finishLoading();
        return;
    }

    const elapsed = now - loadingStart;

    if (pageLoaded || elapsed > 2800) {
        loadingProgress = Math.min(
            100,
            loadingProgress + 5
        );
    } else {
        loadingProgress = Math.min(
            90,
            loadingProgress + Math.random() * 2
        );
    }

    loaderBar.style.width = `${loadingProgress}%`;

    loaderCounter.textContent =
        `${Math.floor(loadingProgress)}%`;

    if (loadingProgress >= 100) {
        finishLoading();
        return;
    }

    requestAnimationFrame(animateLoader);
}

requestAnimationFrame(animateLoader);

document.querySelectorAll(".hero-enter").forEach((el, i) => {
    el.style.setProperty("--hero-delay", `${i * 110}ms`);
});

// =========================================
// MENÚ RESPONSIVE
// =========================================

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
const header = document.querySelector(".header");

function toggleMenu(force) {

    const isOpen = typeof force === "boolean"
        ? force
        : !navigation.classList.contains("active");

    navigation.classList.toggle("active", isOpen);
    menuButton.classList.toggle("active", isOpen);
    header.classList.toggle("menu-active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );
}

menuButton.addEventListener("click", () => toggleMenu());

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => toggleMenu(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        toggleMenu(false);
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
        toggleMenu(false);
    }
});

// =========================================
// REVEAL ON SCROLL
// =========================================

const revealElements = document.querySelectorAll(".reveal");

document.querySelectorAll(
    ".product-grid, .upcoming-grid"
).forEach(grid => {

    [...grid.children].forEach((card, i) => {
        card.style.setProperty(
            "--delay",
            `${i * 110}ms`
        );
    });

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
            threshold: .12
        }
    );

    revealElements.forEach(el => revealObserver.observe(el));

} else {
    revealElements.forEach(el => el.classList.add("visible"));
}

// =========================================
// TEXTO DEL MANIFIESTO PALABRA POR PALABRA
// =========================================

const manifesto = document.querySelector(".manifesto-text");

const originalNodes = [...manifesto.childNodes];

manifesto.replaceChildren();

originalNodes.forEach(node => {

    const highlight = node.nodeType === 1;

    const words = node.textContent.trim().split(/\s+/);

    words.filter(Boolean).forEach(word => {

        const span = document.createElement("span");

        span.className = highlight
            ? "word highlight"
            : "word";

        span.textContent = word;

        manifesto.append(span, " ");

    });

});

const manifestoWords = [
    ...manifesto.querySelectorAll(".word")
];

// =========================================
// SCROLL, PARALLAX Y PROGRESO
// =========================================

const progressBar = document.getElementById("scroll-progress");
const banner = document.querySelector(".impact-banner");
const bannerImage = banner.querySelector("img");
const heroImage = document.querySelector(".hero-image");

let scrollScheduled = false;

function updateScroll() {

    const scrollY = window.scrollY;

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = totalHeight > 0
        ? (scrollY / totalHeight) * 100
        : 0;

    progressBar.style.width = `${progress}%`;

    header.classList.toggle("scrolled", scrollY > 50);

    if (!reducedMotion) {

        if (scrollY < window.innerHeight) {
            heroImage.style.transform =
                `translateY(${scrollY * .15}px)`;
        }

        const bannerRect = banner.getBoundingClientRect();

        if (
            bannerRect.bottom > 0 &&
            bannerRect.top < window.innerHeight
        ) {
            const offset = (
                bannerRect.top +
                bannerRect.height / 2 -
                window.innerHeight / 2
            ) * -.13;

            bannerImage.style.transform =
                `translateY(${offset}px)`;
        }
    }

    const textRect = manifesto.getBoundingClientRect();

    const textProgress = Math.max(
        0,
        Math.min(
            1,
            (window.innerHeight * .88 - textRect.top) /
            (textRect.height + window.innerHeight * .25)
        )
    );

    const visibleWords = reducedMotion
        ? manifestoWords.length
        : Math.floor(textProgress * manifestoWords.length);

    manifestoWords.forEach((word, index) => {

        word.classList.toggle(
            "visible",
            index < visibleWords
        );

    });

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

// =========================================
// CURSOR PERSONALIZADO
// =========================================

if (finePointer && !reducedMotion) {

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let cursorVisible = false;

    document.addEventListener("mousemove", event => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!cursorVisible) {

            ringX = mouseX;
            ringY = mouseY;
            cursorVisible = true;

            document.body.classList.add("cursor-enabled");

            dot.style.opacity = "1";
            ring.style.opacity = "1";
        }

        dot.style.transform =
            `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

    });

    document.addEventListener("mouseout", event => {

        if (!event.relatedTarget) {

            cursorVisible = false;

            dot.style.opacity = "0";
            ring.style.opacity = "0";

            document.body.classList.remove("cursor-enabled");
        }

    });

    function animateCursor() {

        ringX += (mouseX - ringX) * .15;
        ringY += (mouseY - ringY) * .15;

        ring.style.transform =
            `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button").forEach(el => {

        el.addEventListener("mouseenter", () => {
            ring.classList.add("active");
        });

        el.addEventListener("mouseleave", () => {
            ring.classList.remove("active");
        });

    });
}

// =========================================
// BOTONES MAGNÉTICOS
// =========================================

if (finePointer && !reducedMotion) {

    document.querySelectorAll(".magnetic").forEach(button => {

        button.addEventListener("mousemove", event => {

            const rect = button.getBoundingClientRect();

            const x = event.clientX -
                rect.left - rect.width / 2;

            const y = event.clientY -
                rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * .14}px, ${y * .20}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform =
                "translate(0px, 0px)";

        });

    });
}

// =========================================
// TARJETAS CON PERSPECTIVA 3D
// =========================================

if (finePointer && !reducedMotion) {

    document.querySelectorAll(".tilt").forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = (
                event.clientX - rect.left
            ) / rect.width;

            const y = (
                event.clientY - rect.top
            ) / rect.height;

            const rotateY = (x - .5) * 15;
            const rotateX = (.5 - y) * 15;

            card.style.transform = `
                perspective(900px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.02)
            `;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(900px) rotateX(0) rotateY(0) scale(1)";

        });

    });
}

// =========================================
// GUÍA INTERACTIVA DE TALLES
// =========================================

const weightRange = document.getElementById("weight-range");
const weightValue = document.getElementById("weight-value");
const sizeValue = document.getElementById("size-value");
const sizeWhatsapp = document.getElementById("size-whatsapp");

const sizeOptions = document.querySelectorAll(".sizes-row span");

// Rangos ilustrativos.
// Reemplazar por los rangos validados de AOMORI.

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

    const match = sizeChart.find(item => weight <= item.max);

    const size = match ? match.size : "Consultar";

    weightValue.textContent = weight;
    sizeValue.textContent = size;

    if (size !== currentSize) {

        sizeValue.classList.remove("size-change");

        void sizeValue.offsetWidth;

        sizeValue.classList.add("size-change");

        currentSize = size;
    }

    const percentage =
        ((weight - Number(weightRange.min)) /
        (Number(weightRange.max) -
        Number(weightRange.min))) * 100;

    weightRange.style.background = `
        linear-gradient(
            90deg,
            #9146ff ${percentage}%,
            #303036 ${percentage}%
        )
    `;

    sizeOptions.forEach(option => {

        option.classList.toggle(
            "selected",
            option.textContent.trim() === size
        );

    });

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

        alert("El número de WhatsApp todavía no está configurado.");

    });
}

updateSize();

// =========================================
// PARTÍCULAS INTERACTIVAS
// =========================================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

const hero = document.querySelector(".hero");

let canvasWidth = 0;
let canvasHeight = 0;
let particles = [];

let heroVisible = true;
let particleFrame = 0;

const pointer = {
    x: -1000,
    y: -1000
};

function resizeCanvas() {

    const rect = hero.getBoundingClientRect();

    canvasWidth = rect.width;
    canvasHeight = rect.height;

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = canvasWidth * pixelRatio;
    canvas.height = canvasHeight * pixelRatio;

    ctx.setTransform(
        pixelRatio, 0,
        0, pixelRatio,
        0, 0
    );

    const particleCount =
        window.innerWidth < 600 ? 25 : 65;

    particles = Array.from(
        { length: particleCount },
        () => ({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            vx: (Math.random() - .5) * .65,
            vy: (Math.random() - .5) * .65,
            radius: Math.random() * 1.8 + .4
        })
    );
}

function drawParticles() {

    ctx.clearRect(
        0, 0, canvasWidth, canvasHeight
    );

    particles.forEach(p => {

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvasWidth;
        if (p.x > canvasWidth) p.x = 0;
        if (p.y < 0) p.y = canvasHeight;
        if (p.y > canvasHeight) p.y = 0;

        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;

        const distance = Math.hypot(dx, dy);

        if (distance < 120 && distance > 0) {

            p.x -= dx / distance * .8;
            p.y -= dy / distance * .8;

        }

        ctx.beginPath();

        ctx.arc(
            p.x, p.y,
            p.radius,
            0, Math.PI * 2
        );

        ctx.fillStyle = "rgba(175, 115, 255, .65)";
        ctx.fill();

    });

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const a = particles[i];
            const b = particles[j];

            const distance = Math.hypot(
                a.x - b.x,
                a.y - b.y
            );

            if (distance < 110) {

                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);

                ctx.strokeStyle =
                    `rgba(145,70,255,${(1 - distance / 110) * .17})`;

                ctx.lineWidth = .65;
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {

    if (
        !heroVisible ||
        document.hidden ||
        reducedMotion
    ) {
        particleFrame = 0;
        return;
    }

    drawParticles();

    particleFrame = requestAnimationFrame(
        animateParticles
    );
}

function startParticles() {

    if (
        !particleFrame &&
        heroVisible &&
        !document.hidden &&
        !reducedMotion
    ) {
        particleFrame = requestAnimationFrame(
            animateParticles
        );
    }
}

if (ctx && !reducedMotion) {

    resizeCanvas();
    startParticles();

    window.addEventListener("resize", resizeCanvas);

    hero.addEventListener("mousemove", event => {

        const rect = hero.getBoundingClientRect();

        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;

    });

    hero.addEventListener("mouseleave", () => {

        pointer.x = -1000;
        pointer.y = -1000;

    });

    if ("IntersectionObserver" in window) {

        const particleObserver =
            new IntersectionObserver(entries => {

                heroVisible = entries[0].isIntersecting;

                if (heroVisible) startParticles();

            });

        particleObserver.observe(hero);
    }

    document.addEventListener(
        "visibilitychange",
        startParticles
    );
}

console.log(
    "%c AOMORI® — BUILT FOR COMBAT",
    "background:#9146ff;color:white;padding:12px;font-size:16px;font-weight:bold;"
);
