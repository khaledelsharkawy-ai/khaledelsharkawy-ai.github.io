/* KH.AI — interaction layer
   Deliberately small: mobile nav, scroll reveal with reduced-motion respect,
   current-section highlighting. No frameworks, no particles. */

(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- mobile navigation ---- */
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");

    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                nav.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("is-open")) {
                nav.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.focus();
            }
        });
    }

    /* ---- scroll reveal ---- */
    var revealables = document.querySelectorAll(".reveal");

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealables.forEach(function (el) { el.classList.add("is-in"); });
    } else {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-in");
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

        revealables.forEach(function (el) { observer.observe(el); });
    }

    /* ---- current section in the nav ---- */
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));

    if (sections.length && navLinks.length && "IntersectionObserver" in window) {
        var byId = {};
        navLinks.forEach(function (link) {
            byId[link.getAttribute("href").slice(1)] = link;
        });

        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var link = byId[entry.target.id];
                if (!link) { return; }
                if (entry.isIntersecting) {
                    navLinks.forEach(function (other) { other.removeAttribute("aria-current"); });
                    link.setAttribute("aria-current", "true");
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        sections.forEach(function (section) { sectionObserver.observe(section); });
    }

    /* ---- language switch ---- */
    var langButton = document.querySelector(".lang-switch");
    if (langButton) {
        langButton.addEventListener("click", function () {
            var target = document.documentElement.getAttribute("data-alt-lang-url");
            if (target) { window.location.href = target; }
        });
    }

    /* ---- year in the footer ---- */
    var year = document.getElementById("year");
    if (year) { year.textContent = String(new Date().getFullYear()); }
})();
