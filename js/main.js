"use strict";
/*
Mujer Virtuosa Nails Spa
Archivo principal JavaScript
Autor: JayOsorioWeb
*/

(function () {

    document.addEventListener("DOMContentLoaded", init);

    /* Función Principal */
    function init() {
        hamburger();
        headerScroll();
    }

    /* Menu Hamburguesa*/
    function hamburger() {
        const hamburger = document.querySelector(".hamburger");
        const menu = document.querySelector(".menu");
        if (!hamburger || !menu) return;
        hamburger.addEventListener("click", () => {
            menu.classList.toggle("active");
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

})();