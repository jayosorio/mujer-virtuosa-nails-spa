"use strict";
/*
Mujer Virtuosa Nails Spa
Archivo principal
Autor: JayOsorioWeb
*/

(function () {

    document.addEventListener("DOMContentLoaded", init);

    /* Función Principal */
    function init() {
        hamburger();
        headerScroll();
        activeMenu();
        scrollAnimation();
        Modal();
        Inteligente();
        subir();
    }

    /** Animacion Secciones */
    AOS.init({
        duration: 1000,
        once: true
    });

    /* Menu Hamburguesa */
    function hamburger() {
        const hamburger = document.querySelector(".hamburger");
        const menu = document.querySelector(".menu");
        const links = document.querySelectorAll(".menu a");

        if (!hamburger || !menu) return;

        // Abrir y cerrar menú
        hamburger.addEventListener("click", () => {
            menu.classList.toggle("active");
        });

        // Cerrar menú al seleccionar un link
        links.forEach(link => {
            link.addEventListener("click", () => {
                menu.classList.remove("active");
            });
        });
    }

    /* Header Scroll */
    function headerScroll() {
        const header = document.querySelector(".header");
        if (!header) return;
        window.addEventListener("scroll", () => {
            header.classList.toggle("scrolled", window.scrollY > 50);
        });
    }

    /* Activar Menu */
    function activeMenu() {
        const sections = document.querySelectorAll("section");
        const navLinks = document.querySelectorAll(".menu a");
        window.addEventListener("scroll", () => {
            let current = "";
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                if (pageYOffset >= sectionTop) {
                    current = section.getAttribute("id");
                }
            });
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + current) {
                    link.classList.add("active");
                }
            });
        });
    }

    /* Animación Scroll */
    function scrollAnimation() {
        const elements = document.querySelectorAll(".fade-in");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        }, {
            threshold: 0.2
        });
        elements.forEach(el => observer.observe(el));
    }

    /** Modal */
    function Modal() {
        const imagenes = document.querySelectorAll('.galeria-grid img');
        const modal = document.getElementById('modal');
        const modalImg = document.getElementById('modal-img');
        const cerrar = document.getElementById('cerrar');
        const anterior = document.getElementById('anterior');
        const siguiente = document.getElementById('siguiente');

        let indice = 0;

        imagenes.forEach((img, i) => {
            img.addEventListener('click', () => {
                modal.style.display = "flex";
                modalImg.src = img.src;
                indice = i;
            });
        });

        cerrar.addEventListener('click', () => {
            modal.style.display = "none";
        });

        siguiente.addEventListener('click', () => {
            indice++;
            if (indice >= imagenes.length) {
                indice = 0;
            }
            modalImg.src = imagenes[indice].src;
        });

        anterior.addEventListener('click', () => {
            indice--;
            if (indice < 0) {
                indice = imagenes.length - 1;
            }
            modalImg.src = imagenes[indice].src;
        });
    }

    // Header Inteligente
    function Inteligente() {
        let lastScroll = 0;
        const header = document.querySelector("header");

        window.addEventListener("scroll", () => {

            const currentScroll = window.pageYOffset;

            if (currentScroll <= 0) {
                header.classList.remove("header-hidden");
                return;
            }

            if (currentScroll > lastScroll && !header.classList.contains("header-hidden")) {
                // Scroll hacia abajo
                header.classList.add("header-hidden");

            } else if (currentScroll < lastScroll && header.classList.contains("header-hidden")) {
                // Scroll hacia arriba
                header.classList.remove("header-hidden");
            }

            lastScroll = currentScroll;
        });
    }

    /** Testimoniales */
    document.addEventListener("DOMContentLoaded", function () {

        const form = document.getElementById("form-testimonio");
        const container = document.getElementById("testimonios-container");

        // Cargar testimonios
        cargarTestimonios();

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const nombre = document.getElementById("nombre").value;
            const mensaje = document.getElementById("mensaje").value;

            const fecha = new Date().toLocaleDateString("es-CO", {
                year: "numeric",
                month: "long",
                day: "numeric"
            });

            agregarTestimonio(nombre, mensaje, fecha);
            guardarTestimonio(nombre, mensaje, fecha);

            form.reset();

        });

        // Agregar al HTML
        function agregarTestimonio(nombre, mensaje, fecha) {

            const nuevoTestimonio = document.createElement("div");
            nuevoTestimonio.classList.add("testimonio");

            nuevoTestimonio.innerHTML = `
        <p>"${mensaje}"</p>
        <h4>${nombre}</h4>
        <span class="fecha">${fecha}</span>
    `;

            container.appendChild(nuevoTestimonio);

        }

        // Guardar LocalStorage
        function guardarTestimonio(nombre, mensaje, fecha) {

            let testimonios = JSON.parse(localStorage.getItem("testimonios")) || [];

            testimonios.push({
                nombre,
                mensaje,
                fecha
            });

            localStorage.setItem("testimonios", JSON.stringify(testimonios));

        }

        // Cargar testimonios
        function cargarTestimonios() {

            let testimonios = JSON.parse(localStorage.getItem("testimonios")) || [];

            testimonios.forEach(function (testimonio) {

                agregarTestimonio(
                    testimonio.nombre,
                    testimonio.mensaje,
                    testimonio.fecha
                );

            });

        }

    });


    function subir() {
        const btnArriba = document.getElementById("btnArriba");

        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                btnArriba.style.display = "block";
            } else {
                btnArriba.style.display = "none";
            }
        });

        btnArriba.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

})();

