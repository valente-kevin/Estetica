// =========================
// ELEMENTOS
// =========================

const header = document.querySelector(".header");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const scrollTopBtn = document.querySelector(".scroll-top");
const faqQuestions = document.querySelectorAll(".faq-question");
const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");

// =========================
// MENU MOVIL
// =========================

menuBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    navLinks.classList.toggle("active");

});

// =========================
// CERRAR MENU AL HACER CLICK
// FUERA DEL MENU
// =========================

document.addEventListener("click", (e) => {

    const clickDentroMenu =
        navLinks.contains(e.target);

    const clickBoton =
        menuBtn.contains(e.target);

    if (!clickDentroMenu && !clickBoton) {

        navLinks.classList.remove("active");

    }

});

// =========================
// CERRAR MENU AL DAR CLICK
// EN UN ENLACE
// =========================

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// =========================
// HEADER SCROLL
// =========================

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

// =========================
// BOTON SUBIR
// =========================

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =========================
// FAQ ACORDEON
// =========================

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer =
            question.nextElementSibling;

        const isOpen =
            answer.style.maxHeight;

        document
        .querySelectorAll(".faq-answer")
        .forEach(item => {

            item.style.maxHeight = null;

        });

        if (!isOpen) {

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        }

    });

});

// =========================
// SCROLL REVEAL
// =========================

const revealObserver =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

},

{
    threshold: 0.15
}

);

reveals.forEach(section => {

    revealObserver.observe(section);

});

// =========================
// CONTADORES
// =========================

let counterStarted = false;

function startCounters() {

    counters.forEach(counter => {

        const target =
            +counter.dataset.target;

        const speed = 200;

        const updateCounter = () => {

            const current =
                +counter.innerText;

            const increment =
                Math.ceil(target / speed);

            if (current < target) {

                counter.innerText =
                    current + increment;

                setTimeout(
                    updateCounter,
                    10
                );

            } else {

                counter.innerText =
                    target;

            }

        };

        updateCounter();

    });

}

const statsSection =
document.querySelector(".stats");

const counterObserver =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (
            entry.isIntersecting &&
            !counterStarted
        ) {

            startCounters();

            counterStarted = true;

        }

    });

},

{
    threshold: 0.3
}

);

if (statsSection) {

    counterObserver.observe(statsSection);

}

// =========================
// EFECTO PARALLAX HERO
// =========================

window.addEventListener("scroll", () => {

    const hero =
        document.querySelector(".hero");

    const scroll =
        window.pageYOffset;

    if (hero) {

        hero.style.backgroundPositionY =
            scroll * 0.4 + "px";

    }

});

// =========================
// ANIMACION CARDS
// =========================

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / 15);

        const rotateY =
            ((centerX - x) / 15);

        card.style.transform =
            `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
            `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0)";

    });

});

// =========================
// APARICION SUAVE GALERIA
// =========================

const images =
document.querySelectorAll(
".gallery-grid img"
);

images.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transition =
            ".5s ease";

    });

});

// =========================
// EFECTO RIPPLE BOTONES
// =========================

const buttons =
document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("click", function(e){

        const circle =
            document.createElement("span");

        const diameter =
            Math.max(
                this.clientWidth,
                this.clientHeight
            );

        const radius =
            diameter / 2;

        circle.style.width =
            circle.style.height =
            `${diameter}px`;

        circle.style.left =
            `${e.clientX -
            this.offsetLeft -
            radius}px`;

        circle.style.top =
            `${e.clientY -
            this.offsetTop -
            radius}px`;

        circle.classList.add("ripple");

        const ripple =
            this.querySelector(".ripple");

        if(ripple){

            ripple.remove();

        }

        this.appendChild(circle);

    });

});

// =========================
// MENSAJE DE CARGA
// =========================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// =========================
// AÑO AUTOMATICO FOOTER
// =========================

const footerYear =
document.querySelector(".year");

if(footerYear){

    footerYear.textContent =
        new Date().getFullYear();

}

console.log(
"✨ Estética Integral cargada correctamente"
);