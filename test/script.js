// (function () {
//     var root = document.documentElement;
//     var $ = function (s, c) {
//         return (c || document).querySelector(s);
//     };
//     var $$ = function (s, c) {
//         return Array.prototype.slice.call((c || document).querySelectorAll(s));
//     };
//     var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
//     var hasGsap = !!(window.gsap && window.ScrollTrigger);

//     var lamp = $("#lamp");
//     function setTheme(t, save) {
//         root.dataset.theme = t;
//         lamp.setAttribute("aria-pressed", String(t === "light"));
//         if (save) {
//             try {
//                 localStorage.setItem("examly-theme", t);
//             } catch (e) { }
//         }
//     }
//     setTheme(root.dataset.theme);
//     lamp.addEventListener("click", function () {
//         setTheme(root.dataset.theme === "light" ? "dark" : "light", true);
//         if (hasGsap && !reduce) {
//             gsap.fromTo(
//                 ".lamp .pull",
//                 { y: 0 },
//                 { y: 9, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" },
//             );
//             gsap.fromTo(
//                 ".lamp .cord",
//                 { scaleY: 1, transformOrigin: "50% 0%" },
//                 { scaleY: 1.4, duration: 0.12, yoyo: true, repeat: 1 },
//             );
//             gsap.fromTo(
//                 ".lamp svg",
//                 { rotation: -6, transformOrigin: "50% 0%" },
//                 { rotation: 0, duration: 0.9, ease: "elastic.out(1,.3)" },
//             );
//         }
//     });

//     var nav = $(".navbar");
//     addEventListener(
//         "scroll",
//         function () {
//             nav.classList.toggle("scrolled", scrollY > 30);
//         },
//         { passive: true },
//     );

//     var cards = $$(".feedback-card"),
//         dots = $$(".feedback-dot"),
//         cur = -1,
//         timer;
//     function show(i) {
//         var prev = cards[cur];
//         if (i === cur) return;
//         dots.forEach(function (d, k) {
//             d.classList.toggle("active", k === i);
//         });
//         if (hasGsap && !reduce) {
//             if (prev)
//                 gsap.to(prev, {
//                     autoAlpha: 0,
//                     rotationX: 60,
//                     duration: 0.35,
//                     ease: "power2.in",
//                 });
//             gsap.fromTo(
//                 cards[i],
//                 { autoAlpha: 0, rotationX: -60 },
//                 {
//                     autoAlpha: 1,
//                     rotationX: 0,
//                     duration: 0.7,
//                     delay: prev ? 0.3 : 0,
//                     ease: "power3.out",
//                 },
//             );
//         } else {
//             if (prev) {
//                 prev.style.opacity = 0;
//                 prev.style.visibility = "hidden";
//             }
//             cards[i].style.opacity = 1;
//             cards[i].style.visibility = "visible";
//         }
//         cur = i;
//     }
//     function auto() {
//         clearInterval(timer);
//         timer = setInterval(function () {
//             show((cur + 1) % cards.length);
//         }, 4500);
//     }
//     dots.forEach(function (d, i) {
//         d.addEventListener("click", function () {
//             show(i);
//             auto();
//         });
//     });
//     var slider = $(".feedback-slider");
//     slider.addEventListener("mouseenter", function () {
//         clearInterval(timer);
//     });
//     slider.addEventListener("mouseleave", auto);
//     show(0);
//     auto();

//     if (!hasGsap) {
//         return;
//     }
//     gsap.registerPlugin(ScrollTrigger);
//     if (reduce) {
//         return;
//     }

//     gsap
//         .timeline({ defaults: { ease: "power3.out" } })
//         .from(".navbar", { y: -60, autoAlpha: 0, duration: 0.8 })
//         .from(
//             ".hero-content > *",
//             { y: 34, autoAlpha: 0, duration: 0.8, stagger: 0.12 },
//             "-=.4",
//         )
//         .from(".scene", { autoAlpha: 0, duration: 1.4 }, 0);

//     gsap.to(".hero-glow", {
//         y: 40,
//         x: -30,
//         duration: 6,
//         yoyo: true,
//         repeat: -1,
//         ease: "sine.inOut",
//         stagger: 1.5,
//     });

//     var video = $(".scroll-video");
//     function initVideo() {
//         if (!Number.isFinite(video.duration) || video.duration <= 0) return;

//         var START = 0;
//         var END = 1.5;

//         video.pause();
//         video.currentTime = START;

//         gsap.fromTo(
//             video,
//             { currentTime: START },
//             {
//                 currentTime: Math.min(END, video.duration - 0.05),
//                 ease: "none",
//                 scrollTrigger: {
//                     trigger: ".hero",
//                     start: "top top",
//                     end: "+=2100",
//                     scrub: 0.6,
//                     pin: true,
//                     anticipatePin: 1,
//                     invalidateOnRefresh: true,
//                 },
//             }
//         );

//         ScrollTrigger.refresh();
//     }
//     video.muted = true;
//     video.pause();
//     if (video.readyState >= 1) initVideo();
//     else video.addEventListener("loadedmetadata", initVideo, { once: true });
//     video.addEventListener("error", function () {
//         console.error("Video not found: check assets/video.mp4");
//     });

//     gsap.from(".features-section .section-heading > *", {
//         y: 30,
//         autoAlpha: 0,
//         duration: 0.7,
//         stagger: 0.1,
//         scrollTrigger: { trigger: ".features-section", start: "top 75%" },
//     });
//     gsap.from(".feature-card", {
//         y: 60,
//         autoAlpha: 0,
//         duration: 0.8,
//         stagger: 0.15,
//         ease: "power3.out",
//         scrollTrigger: { trigger: ".features-container", start: "top 80%" },
//     });
//     gsap.from(".about-content > *", {
//         x: -40,
//         autoAlpha: 0,
//         duration: 0.8,
//         stagger: 0.1,
//         scrollTrigger: { trigger: ".about-section", start: "top 70%" },
//     });
//     var line = document.createElement("span");
//     line.className = "steps-line";
//     $(".steps").appendChild(line);
//     gsap.fromTo(
//         line,
//         { scaleY: 0 },
//         {
//             scaleY: 1,
//             ease: "none",
//             scrollTrigger: {
//                 trigger: ".steps",
//                 start: "top 70%",
//                 end: "bottom 60%",
//                 scrub: true,
//             },
//         },
//     );
//     gsap.from(".step", {
//         x: 60,
//         autoAlpha: 0,
//         duration: 0.8,
//         stagger: 0.25,
//         ease: "power3.out",
//         scrollTrigger: { trigger: ".steps", start: "top 75%" },
//     });
//     gsap.from(".stats", {
//         y: 40,
//         autoAlpha: 0,
//         duration: 0.8,
//         scrollTrigger: { trigger: ".stats", start: "top 90%" },
//     });
//     $$(".stats em").forEach(function (el) {
//         var o = { v: 0 },
//             to = +el.dataset.to;
//         gsap.to(o, {
//             v: to,
//             duration: 0.5,
//             ease: "power2.out",
//             onUpdate: function () {
//                 el.textContent = Math.round(o.v);
//             },
//             scrollTrigger: { trigger: ".stats", start: "top 90%", once: true },
//         });
//     });

//     gsap.from(".feedback-section .section-heading > *, .feedback-dots", {
//         y: 30,
//         autoAlpha: 0,
//         duration: 0.2,
//         stagger: 0.1,
//         scrollTrigger: { trigger: ".feedback-section", start: "top 75%" },
//     });
//     gsap.from(".footer-content > *", {
//         y: 30,
//         autoAlpha: 0,
//         duration: 0.7,
//         stagger: 0.1,
//         scrollTrigger: { trigger: ".footer", start: "top 90%" },
//     });

//     addEventListener("load", function () {
//         ScrollTrigger.refresh();
//     });
// })();
