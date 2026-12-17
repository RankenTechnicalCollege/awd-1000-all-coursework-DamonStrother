/*
    Name: Damon Strother
    File: script.js
    Date: 11/06/2026
*/


"use strict";

// Reveal sections as they enter the screen
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });
} else {
    revealItems.forEach(function (item) {
        item.classList.add("is-visible");
    });
}

// Update the thin progress line while scrolling
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
    if (scrollProgress) {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollAmount = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

        scrollProgress.style.transform = "scaleX(" + scrollAmount + ")";
    }
}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

updateScrollProgress();

// Close the mobile navigation after a section link is selected
const navLinks = document.querySelectorAll("#mainNav .nav-link");
const navMenu = document.getElementById("mainNav");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (window.innerWidth < 992 && navMenu && navMenu.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
            bsCollapse.hide();
        }
    });
});

// Show the Jotform iframe only after its placeholder ID has been replaced
const jotformFrame = document.querySelector(".jotform-frame");
const jotformPlaceholder = document.querySelector(".jotform-placeholder");

if (jotformFrame && jotformFrame.src.includes("YOUR_JOTFORM_FORM_ID")) {
    jotformFrame.hidden = true;
} else if (jotformFrame) {
    jotformFrame.hidden = false;

    if (jotformPlaceholder) {
        jotformPlaceholder.hidden = true;
    }
}