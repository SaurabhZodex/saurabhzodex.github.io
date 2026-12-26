
// ====================================
// 1. NAVBAR SCROLL EFFECT
// ====================================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// ====================================
// 2. MOBILE NAVIGATION
// ====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// ====================================
// 3. SCROLL REVEAL ANIMATIONS
// ====================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }

);

revealElements.forEach(element => {

    observer.observe(element);

});


// ====================================
// 4. SCROLL PROGRESS BAR
// ====================================

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    progressBar.style.width = `${progress}%`;

});


// ====================================
// 5. CURSOR GLOW EFFECT
// ====================================

const cursorGlow = document.getElementById("cursorGlow");

const isFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (isFinePointer) {

    window.addEventListener("mousemove", (event) => {

        cursorGlow.style.left = `${event.clientX}px`;

        cursorGlow.style.top = `${event.clientY}px`;

    });

} else {

    cursorGlow.style.display = "none";

}


// ====================================
// 6. CURRENT YEAR IN FOOTER
// ====================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ====================================
// 7. SMOOTH NAVIGATION
// ====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});
