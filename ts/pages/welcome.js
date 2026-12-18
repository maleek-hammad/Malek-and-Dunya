"use strict";
/* =========================================
   GSAP TypeScript Definitions
========================================= */
/* =========================================
   Preferences & DOM Elements
========================================= */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const notebook = document.querySelector(".notebook");
const leftPetal = document.querySelector(".fold-left");
const rightPetal = document.querySelector(".fold-right");
const foldedPaper = document.querySelector(".folded-paper");
const notes = gsap.utils.toArray(".sticky-note");
const cards = gsap.utils.toArray(".exam-action");
const sparks = gsap.utils.toArray(".paper-spark");
const revealItems = gsap.utils.toArray(".paper-kicker, #welcome-heading, .paper-subtitle, .paper-footer");
/* =========================================
   Main Animation
========================================= */
if (notebook && leftPetal && rightPetal && foldedPaper) {
    // Reduced Motion
    if (prefersReducedMotion) {
        gsap.set(foldedPaper, {
            autoAlpha: 0,
        });
        gsap.set(notebook, {
            autoAlpha: 1,
            clearProps: "transform",
        });
        gsap.set(leftPetal, {
            scaleX: 1,
            rotationY: -155,
            xPercent: 0,
        });
        gsap.set(rightPetal, {
            scaleX: 1,
            rotationY: 155,
            xPercent: 0,
        });
        gsap.set([...notes, ...cards, ...revealItems, ...sparks], {
            autoAlpha: 1,
            clearProps: "transform",
        });
    }
    else {
        /* =====================================
           Initial States
        ===================================== */
        gsap.set(notebook, {
            autoAlpha: 0,
            y: 50,
            rotateX: -9,
            scale: 0.92,
            transformPerspective: 1400,
        });
        gsap.set(leftPetal, {
            rotationY: 0,
            rotationX: 0,
            scaleX: 0.08,
            xPercent: 92,
            transformOrigin: "left center",
        });
        gsap.set(rightPetal, {
            rotationY: 0,
            rotationX: 0,
            scaleX: 0.08,
            xPercent: -92,
            transformOrigin: "right center",
        });
        gsap.set(revealItems, {
            autoAlpha: 0,
            y: 16,
        });
        gsap.set(cards, {
            autoAlpha: 0,
            y: 24,
            scale: 0.97,
        });
        gsap.set(notes, {
            autoAlpha: 0,
        });
        gsap.set(sparks, {
            autoAlpha: 0,
            scale: 0.4,
        });
        /* =====================================
           Notebook Opening Timeline
        ===================================== */
        const opening = gsap.timeline({
            defaults: {
                ease: "power3.out",
            },
        });
        opening
            // Notebook entrance
            .to(notebook, {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.65,
            ease: "power2.out",
        })
            // Left paper unfolds
            .to(leftPetal, {
            scaleX: 1,
            xPercent: 0,
            rotationY: -155,
            rotationX: -8,
            duration: 1.25,
            ease: "power3.inOut",
        }, "-=0.05")
            // Right paper unfolds
            .to(rightPetal, {
            scaleX: 1,
            xPercent: 0,
            rotationY: 155,
            rotationX: -8,
            duration: 1.25,
            ease: "power3.inOut",
        }, "<")
            // Hide folded paper
            .to(foldedPaper, {
            autoAlpha: 0,
            duration: 0.28,
            ease: "power1.out",
        }, "-=0.18")
            // Reveal notebook content
            .to(revealItems, {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.13,
            ease: "power2.out",
        }, "-=0.1")
            // Exam cards entrance
            .to(cards, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.16,
            ease: "back.out(1.35)",
        }, "-=0.12")
            // Sticky notes entrance
            .to(notes, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotation: (index) => index === 1 ? 5 : index === 2 ? -3 : -5,
            duration: 0.72,
            stagger: 0.14,
            ease: "back.out(1.4)",
        }, "-=0.25")
            // Decorative sparks
            .to(sparks, {
            autoAlpha: 0.85,
            scale: 1,
            duration: 0.35,
            stagger: 0.1,
        }, "-=0.35");
        /* =====================================
           Floating Sticky Notes
        ===================================== */
        notes.forEach((note, index) => {
            gsap.to(note, {
                y: index % 2 === 0 ? -5 : 5,
                duration: 2.4 + index * 0.25,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 3,
            });
        });
        /* =====================================
           Floating Sparks
        ===================================== */
        sparks.forEach((spark, index) => {
            gsap.to(spark, {
                rotation: index % 2 === 0 ? 22 : -22,
                scale: 0.82,
                duration: 1.8 + index * 0.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 2,
            });
        });
        /* =====================================
           Button Hover
        ===================================== */
        document
            .querySelectorAll(".exam-button")
            .forEach((button) => {
            button.addEventListener("pointerenter", () => {
                gsap.to(button, {
                    y: -3,
                    duration: 0.2,
                    ease: "power2.out",
                });
            });
            button.addEventListener("pointerleave", () => {
                gsap.to(button, {
                    y: 0,
                    duration: 0.25,
                });
            });
        });
        /* =====================================
           Exam Cards Hover
        ===================================== */
        cards.forEach((card) => {
            card.addEventListener("pointerenter", () => {
                gsap.to(card, {
                    y: -4,
                    duration: 0.22,
                    ease: "power2.out",
                });
            });
            card.addEventListener("pointerleave", () => {
                gsap.to(card, {
                    y: 0,
                    duration: 0.25,
                    ease: "power2.out",
                });
            });
        });
        /* =====================================
           Mouse Parallax
        ===================================== */
        const layout = document.querySelector(".notebook-layout");
        if (layout && window.matchMedia("(pointer: fine)").matches) {
            layout.addEventListener("pointermove", (event) => {
                const bounds = layout.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                notes.forEach((note, index) => {
                    const distance = (index + 1) * 3;
                    gsap.to(note, {
                        x: x * distance,
                        y: y * distance,
                        duration: 0.55,
                        ease: "power2.out",
                        overwrite: "auto",
                    });
                });
            });
            layout.addEventListener("pointerleave", () => {
                notes.forEach((note) => {
                    gsap.to(note, {
                        x: 0,
                        duration: 0.5,
                        ease: "power2.out",
                        overwrite: "auto",
                    });
                });
            });
        }
    }
}
