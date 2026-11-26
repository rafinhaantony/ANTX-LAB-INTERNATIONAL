
/* =====================================
   ANTX.LAB — MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // MOBILE NAVIGATION
    // =================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu, .nav-links");

    function closeMenu() {

        if (!menuToggle || !navMenu) return;

        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", event => {

            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                closeMenu();

            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {

                closeMenu();

            }

        });

    }


    // =================================
    // HEADER SCROLL EFFECT
    // =================================

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );

    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    // =================================
    // SCROLL REVEAL ANIMATIONS
    // =================================

    const revealElements = document.querySelectorAll(
        ".portfolio-card, " +
        ".service-card, " +
        ".feature-item, " +
        ".process-item"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    // =================================
    // IMAGE FALLBACK
    // =================================

    const projectImages = document.querySelectorAll(
        ".project-screenshot"
    );

    projectImages.forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

            image.alt = "Project preview unavailable";

        });

    });


    // =================================
    // CURRENT YEAR
    // =================================

    const yearElements = document.querySelectorAll(
        "[data-current-year]"
    );

    yearElements.forEach(element => {

        element.textContent = new Date().getFullYear();

    });

});
