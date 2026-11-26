
/* =====================================
   ANTX.LAB - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // MENU MOBILE
    const menuToggle = document.querySelector(".menu-toggle");

    // Compatibilidade com as estruturas das páginas
    const navMenu = document.querySelector(".nav-links, .nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // Fecha ao clicar em um link
        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        // Fecha ao clicar fora do menu
        document.addEventListener("click", (event) => {

            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

        // Fecha com ESC
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

        // Fecha ao voltar para desktop
        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {

                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // HEADER AO ROLAR A PÁGINA
    const header = document.querySelector(".header");

    if (header) {

        window.addEventListener("scroll", () => {

            header.classList.toggle(
                "scrolled",
                window.scrollY > 30
            );

        });

    }


    // ANIMAÇÃO DE ENTRADA
    const revealElements = document.querySelectorAll(
        ".portfolio-card, .service-card, .feature-item, .process-item"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {

            element.classList.add("reveal");
            observer.observe(element);

        });

    }

});
