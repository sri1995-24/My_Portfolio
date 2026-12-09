
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");
const navbar = document.querySelector(".navbar");

const setMenuOpen = (isOpen) => {
    navLinks.classList.toggle("show", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
};

menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        setMenuOpen(false);
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

document.addEventListener("click", (event) => {
    if (
        menuToggle.getAttribute("aria-expanded") === "true" &&
        !navbar.contains(event.target)
    ) {
        setMenuOpen(false);
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 1080) setMenuOpen(false);
});

const sections = document.querySelectorAll("section[id]");
if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            navItems.forEach((link) => {
                const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
                link.classList.toggle("active", isCurrent);
                if (isCurrent) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    });

    sections.forEach((section) => sectionObserver.observe(section));
}

const animatedElements = document.querySelectorAll("[data-aos]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && window.AOS && typeof window.AOS.init === "function") {
    window.AOS.init({
        duration: 760,
        easing: "ease-out-cubic",
        offset: 75,
        once: true,
        anchorPlacement: "top-bottom"
    });
} else if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    animatedElements.forEach((element) => {
        element.classList.add("is-visible", "aos-animate");
    });
} else {
    document.body.classList.add("motion-ready");

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible", "aos-animate");
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: "0px 0px 40px 0px",
        threshold: 0.1
    });

    animatedElements.forEach((element) => {
        const delay = Number(element.getAttribute("data-aos-delay"));
        if (Number.isFinite(delay) && delay > 0) {
            element.style.setProperty("--animation-delay", `${delay}ms`);
        }
        animationObserver.observe(element);
    });
}

document.getElementById("year").textContent = new Date().getFullYear();

