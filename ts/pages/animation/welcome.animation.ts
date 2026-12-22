const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

type GSAPTarget = string | Element | Element[];
type GSAPVars = Record<string, unknown>;

interface GSAPTimeline {
  to(targets: GSAPTarget, vars: GSAPVars, position?: string): GSAPTimeline;

  fromTo(
    targets: GSAPTarget,
    fromVars: GSAPVars,
    toVars: GSAPVars,
    position?: string,
  ): GSAPTimeline;
}

interface GSAP {
  timeline(options?: GSAPVars): GSAPTimeline;
  set(targets: GSAPTarget, vars: GSAPVars): void;
  to(targets: GSAPTarget, vars: GSAPVars): void;
  utils: {
    toArray<T extends Element>(targets: string): T[];
  };
}

declare const gsap: GSAP;

let examCameraStream: MediaStream | null = null;

const notebook = document.querySelector<HTMLElement>(".notebook");
const cover = document.querySelector<HTMLElement>(".notebook-cover");

const notes = gsap.utils.toArray<HTMLElement>(".sticky-note");
const cards = gsap.utils.toArray<HTMLElement>(".exam-action");
const sparks = gsap.utils.toArray<HTMLElement>(".paper-spark");

const revealItems = gsap.utils.toArray<HTMLElement>(
  ".paper-kicker, #welcome-heading, .paper-subtitle, .paper-footer",
);

const noteRotations = [-5, 5, -3];

if (notebook && cover) {
  if (prefersReducedMotion) {
    gsap.set(cover, { autoAlpha: 0 });

    gsap.set(notebook, {
      autoAlpha: 1,
      clearProps: "transform",
    });

    gsap.set([...cards, ...revealItems, ...sparks], {
      autoAlpha: 1,
      clearProps: "transform",
    });

    notes.forEach((note, i) =>
      gsap.set(note, {
        autoAlpha: 1,
        rotation: noteRotations[i] ?? 0,
      }),
    );
  } else {
    gsap.set(notebook, { autoAlpha: 0, y: 60, scale: 0.94 });

    gsap.set(cover, {
      rotationY: 0,
      transformPerspective: 1800,
      transformOrigin: "left center",
    });

    gsap.set(revealItems, { autoAlpha: 0, y: 18 });
    gsap.set(cards, { autoAlpha: 0, y: 28, scale: 0.96 });

    notes.forEach((note, i) =>
      gsap.set(note, {
        autoAlpha: 0,
        y: 40,
        scale: 0.8,
        rotation: (noteRotations[i] ?? 0) * 2.5,
      }),
    );

    gsap.set(sparks, { autoAlpha: 0, scale: 0.4 });

    const opening = gsap.timeline({ defaults: { ease: "power3.out" } });

    opening
      .to(notebook, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: "power2.out",
      })
      .to(
        cover,
        { rotationY: -6, duration: 0.25, ease: "power1.out" },
        "+=0.15",
      )
      .to(cover, { rotationY: -172, duration: 1.5, ease: "power3.inOut" }, ">")
      .to(cover, { autoAlpha: 0, duration: 0.45, ease: "power1.in" }, "-=0.6")
      .to(
        revealItems,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
        },
        "-=0.7",
      )
      .to(
        cards,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.16,
          ease: "back.out(1.35)",
        },
        "-=0.3",
      )
      .to(
        notes,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotation: (index: number) => noteRotations[index] ?? 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.5)",
        },
        "-=0.3",
      )
      .to(
        sparks,
        { autoAlpha: 0.85, scale: 1, duration: 0.35, stagger: 0.1 },
        "-=0.4",
      );

    // Floating notes animation
    notes.forEach((note, index) => {
      gsap.to(note, {
        yPercent: index % 2 === 0 ? -2.5 : 2.5,
        duration: 2.4 + index * 0.25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 3.5,
      });
    });

    // Paper sparks animation
    sparks.forEach((spark, index) => {
      gsap.to(spark, {
        rotation: index % 2 === 0 ? 22 : -22,
        scale: 0.82,
        duration: 1.8 + index * 0.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2.5,
      });
    });

    // Exam buttons hover animation
    document
      .querySelectorAll<HTMLAnchorElement>(".exam-button")
      .forEach((button) => {
        button.addEventListener("pointerenter", () =>
          gsap.to(button, { y: -3, duration: 0.2, ease: "power2.out" }),
        );

        button.addEventListener("pointerleave", () =>
          gsap.to(button, { y: 0, duration: 0.25 }),
        );
      });

    // Cards hover animation
    cards.forEach((card) => {
      card.addEventListener("pointerenter", () =>
        gsap.to(card, { y: -5, duration: 0.22, ease: "power2.out" }),
      );

      card.addEventListener("pointerleave", () =>
        gsap.to(card, { y: 0, duration: 0.25, ease: "power2.out" }),
      );
    });

    // Mouse movement animation
    const layout = document.querySelector<HTMLElement>(".notebook-layout");

    if (layout && window.matchMedia("(pointer: fine)").matches) {
      layout.addEventListener("pointermove", (event: PointerEvent) => {
        const bounds = layout.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        notes.forEach((note, index) => {
          const distance = (index + 1) * 6;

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
        notes.forEach((note) =>
          gsap.to(note, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto",
          }),
        );
      });
    }
  }
}
