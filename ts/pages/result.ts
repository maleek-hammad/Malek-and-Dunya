export {};

interface ExamResult {
  studentName: string;
  examName: string;
  subject: string;
  totalQuestions: number;
  totalMarks: number;
  score: number;
  correct: number;
  wrong: number;
  unanswered: number;
  duration: number;
  timeSpent: number;
  classRank: number;
}

const examResult: ExamResult = {
  studentName: "Ahmed Mohamed",
  examName: "Final Exam — Web Development",
  subject: "Web Development",
  totalQuestions: 50,
  totalMarks: 50,
  score: 42,
  correct: 42,
  wrong: 6,
  unanswered: 2,
  duration: 60,
  timeSpent: 48,
  classRank: 7
};

/* =====================================================
   2. CALCULATIONS
===================================================== */

const percentage = (examResult.score / examResult.totalMarks) * 100;

const accuracy =
  (examResult.correct / (examResult.correct + examResult.wrong)) * 100;

const remainingTime = examResult.duration - examResult.timeSpent;

/* =====================================================
   3. HELPER FUNCTION
===================================================== */

function setText(id: string, value: string): void {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

/* =====================================================
   4. STUDENT INFORMATION
===================================================== */

setText("studentName", examResult.studentName);
setText("studentNameNav", examResult.studentName);

setText(
  "studentAvatar",
  examResult.studentName
    .split(" ")
    .map(name => name.charAt(0))
    .join("")
);

setText("examName", examResult.examName);
setText("subjectTag", examResult.subject);
setText("questionsTag", examResult.totalQuestions + " questions");
setText("durationTag", examResult.duration + " minutes");

/* =====================================================
   5. STATISTICS
===================================================== */

setText("finalScore", examResult.score.toString());
setText("scoreTotal", "/ " + examResult.totalMarks);
setText("classRank", examResult.classRank.toString());
setText("accuracy", Math.round(accuracy).toString());

setText(
  "accuracyDetails",
  examResult.correct +
    " correct of " +
    (examResult.correct + examResult.wrong) +
    " answered"
);

setText("timeSpent", examResult.timeSpent.toString());

setText(
  "timeRemaining",
  remainingTime + " min left of " + examResult.duration
);

setText("correctAnswers", examResult.correct.toString());
setText("wrongAnswers", examResult.wrong.toString());
setText("unanswered", examResult.unanswered.toString());

/* =====================================================
   6. PROGRESS BAR
===================================================== */

const progress = document.getElementById("scoreProgress");

if (progress) {
  (progress as HTMLElement).style.width = percentage + "%";
}

/* =====================================================
   7. NUTCRACKER HELPERS
===================================================== */

type Point = [number, number];

interface Fragment {
  el: HTMLDivElement;
  x: number;
  y: number;
  rotation: number;
  vx: number;
  vy: number;
  vr: number;
  floor: number;
  bounces: number;
}

interface Dust {
  el: HTMLDivElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function random(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function easeIn(value: number): number {
  return value * value * value;
}

function easeOut(value: number): number {
  return 1 - Math.pow(1 - value, 3);
}

function getElement<T extends Element>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Element not found: ${id}`);
  }
  return element as unknown as T;
}

/* =====================================================
   8. DRAW THE NUT
===================================================== */

const nutShape = `
M42 3
C47 3 52 6 58 11
C72 22 80 38 80 56
C80 76 62 90 42 90
C22 90 4 76 4 56
C4 38 12 22 26 11
C32 6 37 3 42 3Z
`;

let uniqueID = 0;

function nutSVG(): string {
  uniqueID++;
  const id = uniqueID;

  return `
    <svg viewBox="0 0 84 92" width="84" height="92">
      <defs>
        <radialGradient id="nutColor${id}" cx=".34" cy=".28" r=".95">
          <stop offset="0" stop-color="#e9b877"/>
          <stop offset=".45" stop-color="#b3713a"/>
          <stop offset=".85" stop-color="#693c15"/>
          <stop offset="1" stop-color="#4a2809"/>
        </radialGradient>

        <radialGradient id="nutShade${id}" cx=".72" cy=".78" r=".6">
          <stop offset="0" stop-color="#2a1304" stop-opacity=".55"/>
          <stop offset="1" stop-color="#2a1304" stop-opacity="0"/>
        </radialGradient>

        <filter id="nutTexture${id}">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".85 .045"
            numOctaves="3"
            seed="${id * 7}"/>
          <feColorMatrix values="
            0 0 0 0 .2
            0 0 0 0 .09
            0 0 0 0 .02
            0 0 0 1.5 -.5"/>
        </filter>

        <clipPath id="nutClip${id}">
          <path d="${nutShape}"/>
        </clipPath>
      </defs>

      <g clip-path="url(#nutClip${id})">
        <path d="${nutShape}" fill="url(#nutColor${id})"/>

        <rect width="84" height="92"
          filter="url(#nutTexture${id})"
          opacity=".75"/>

        <g fill="none" stroke="#3a1c07" stroke-opacity=".3" stroke-width="1.1">
          <path d="M42 3 C30 28 26 60 34 92"/>
          <path d="M42 3 C40 30 40 60 42 92"/>
          <path d="M42 3 C54 30 58 60 50 92"/>
          <path d="M30 8 C12 30 8 62 22 90"/>
          <path d="M54 8 C72 30 76 62 62 90"/>
        </g>

        <rect width="84" height="92" fill="url(#nutShade${id})"/>

        <ellipse cx="42" cy="89" rx="26" ry="13" fill="#f1dcaf"/>
        <ellipse cx="42" cy="89" rx="26" ry="13"
          fill="none" stroke="#8c6633" stroke-width="1.6"/>
        <ellipse cx="42" cy="87" rx="14" ry="6" fill="#d9bd88"/>

        <ellipse cx="29" cy="25" rx="9" ry="16"
          fill="#fff" opacity=".24"
          transform="rotate(24 29 25)"/>
      </g>
    </svg>
  `;
}

/* =====================================================
   9. DRAW THE NUT KERNEL
===================================================== */

function kernelSVG(): string {
  return `
    <svg viewBox="0 0 84 92" width="84" height="92">
      <defs>
        <radialGradient id="kernelColor" cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#fbefd2"/>
          <stop offset=".7" stop-color="#e2c38a"/>
          <stop offset="1" stop-color="#b78f50"/>
        </radialGradient>
      </defs>

      <path
        d="
        M42 14
        C58 14 70 30 70 50
        C70 68 58 80 42 80
        C26 80 14 68 14 50
        C14 30 26 14 42 14Z"
        fill="url(#kernelColor)"/>

      <ellipse cx="33" cy="40" rx="6" ry="11"
        fill="#fff" opacity=".35"
        transform="rotate(20 33 40)"/>
    </svg>
  `;
}

/* =====================================================
   10. NUTCRACKER ARMS
===================================================== */

const hingeX = 366;
const hingeY = 180;

function setAngle(angle: number): void {
  getElement<SVGElement>("armTop").setAttribute(
    "transform",
    `rotate(${angle} ${hingeX} ${hingeY})`
  );

  getElement<SVGElement>("armBottom").setAttribute(
    "transform",
    `rotate(${-angle} ${hingeX} ${hingeY})`
  );
}

function moveArms(
  from: number,
  to: number,
  duration: number,
  easing: (value: number) => number,
  done?: () => void
): void {
  const start = performance.now();

  function animate(now: number): void {
    const progressValue = Math.min(1, (now - start) / duration);
    const value = easing(progressValue);

    setAngle(from + (to - from) * value);

    if (progressValue < 1) {
      requestAnimationFrame(animate);
    } else {
      done?.();
    }
  }

  requestAnimationFrame(animate);
}

/* =====================================================
   11. CREATE SHELL PIECES
===================================================== */

interface Piece {
  points: Point[];
  outer: boolean;
}

function makePieces(): Piece[] {
  const count = 7;
  const base = random(0, Math.PI * 2);

  const angles = Array.from({ length: count }, (_, i) => {
    return base + (i / count) * Math.PI * 2 + random(-0.28, 0.28);
  });

  function point(angle: number, radius: number): Point {
    return [
      50 + Math.cos(angle) * radius * 0.62,
      50 + Math.sin(angle) * radius * 0.68
    ];
  }

  const inner = angles.map(angle => point(angle, random(22, 34)));
  const outer = angles.map(angle => point(angle, random(85, 100)));

  function middle(first: Point, second: Point): Point {
    return [
      (first[0] + second[0]) / 2 + random(-5, 5),
      (first[1] + second[1]) / 2 + random(-5, 5)
    ];
  }

  const spokes = inner.map((value, i) => middle(value, outer[i]!));

  const ring = inner.map((value, i) =>
    middle(value, inner[(i + 1) % count]!)
  );

  const pieces: Piece[] = [];

  for (let i = 0; i < count; i++) {
    const next = (i + 1) % count;

    pieces.push({
      outer: false,
      points: [[50, 50], inner[i]!, ring[i]!, inner[next]!]
    });

    pieces.push({
      outer: true,
      points: [
        inner[i]!,
        spokes[i]!,
        outer[i]!,
        outer[next]!,
        spokes[next]!,
        inner[next]!,
        ring[i]!
      ]
    });
  }

  return pieces;
}

/* =====================================================
   12. CREATE FLYING FRAGMENTS
===================================================== */

function createFragments(stage: HTMLElement): Fragment[] {
  const fragments: Fragment[] = [];

  makePieces().forEach(piece => {
    const element = document.createElement("div");
    element.className = "frag";

    const clipped = document.createElement("div");
    clipped.style.width = "100%";
    clipped.style.height = "100%";
    clipped.style.clipPath = `polygon(${piece.points
      .map(p => p[0] + "% " + p[1] + "%")
      .join(",")})`;

    clipped.innerHTML = nutSVG();

    element.appendChild(clipped);
    stage.appendChild(element);

    const centerX =
      piece.points.reduce((sum, p) => sum + p[0], 0) / piece.points.length -
      50;

    const centerY =
      piece.points.reduce((sum, p) => sum + p[1], 0) / piece.points.length -
      50;

    const length = Math.hypot(centerX, centerY) || 1;

    const speed = piece.outer ? random(220, 420) : random(110, 230);

    fragments.push({
      el: element,
      x: 0,
      y: 0,
      rotation: 0,
      vx: (centerX / length) * speed + random(-40, 40),
      vy: (centerY / length) * speed - random(150, 340),
      vr: random(-520, 520),
      floor: 190 - centerY * 0.92 - random(2, 10),
      bounces: 0
    });
  });

  return fragments;
}

/* =====================================================
   13. CREATE DUST PARTICLES
===================================================== */

function createDust(stage: HTMLElement): Dust[] {
  const particles: Dust[] = [];

  const colors = ["#c9a06a", "#a8743a", "#e6cfa0", "#7a4a1d"];

  for (let i = 0; i < 35; i++) {
    const element = document.createElement("div");
    const size = random(2, 6);

    element.className = "dust";
    element.style.width = size + "px";
    element.style.height = size + "px";
    element.style.left = "295px";
    element.style.top = "180px";
    element.style.background = colors[i % colors.length] ?? "#c9a06a";

    stage.appendChild(element);

    const angle = random(0, Math.PI * 2);
    const speed = random(60, 320);

    particles.push({
      el: element,
      x: 0,
      y: 0,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 120
    });
  }

  return particles;
}

/* =====================================================
   14. FRAGMENT PHYSICS
===================================================== */

function burst(stage: HTMLElement): void {
  const fragments = createFragments(stage);
  const particles = createDust(stage);

  let lastTime = performance.now();
  let elapsed = 0;

  function animate(now: number): void {
    const delta = Math.min(0.033, (now - lastTime) / 1000);
    lastTime = now;
    elapsed += delta;

    fragments.forEach(fragment => {
      // Gravity
      fragment.vy += 1500 * delta;

      // Movement
      fragment.x += fragment.vx * delta;
      fragment.y += fragment.vy * delta;
      fragment.rotation += fragment.vr * delta;

      // Bounce
      if (fragment.y > fragment.floor) {
        fragment.y = fragment.floor;
        fragment.vy *= -0.32;
        fragment.vx *= 0.72;
        fragment.vr *= 0.55;
        fragment.bounces++;

        if (fragment.bounces > 2) {
          fragment.vy = 0;
          fragment.vx *= 0.8;
          fragment.vr = 0;
        }
      }

      fragment.el.style.transform = `translate(${fragment.x}px,${fragment.y}px) rotate(${fragment.rotation}deg)`;

      if (elapsed > 1.7) {
        fragment.el.style.opacity = String(
          Math.max(0, 1 - (elapsed - 1.7) / 0.6)
        );
      }
    });

    particles.forEach(particle => {
      particle.vy += 420 * delta;
      particle.vx *= 0.96;
      particle.vy *= 0.985;

      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;

      particle.el.style.transform = `translate(${particle.x}px,${particle.y}px)`;

      particle.el.style.opacity = String(Math.max(0, 1 - elapsed / 1.1));
    });

    if (elapsed < 2.4) {
      requestAnimationFrame(animate);
    } else {
      fragments.forEach(fragment => fragment.el.remove());
      particles.forEach(particle => particle.el.remove());
    }
  }

  requestAnimationFrame(animate);
}

/* =====================================================
   15. START NUTCRACKER
===================================================== */

const stage = getElement<HTMLButtonElement>("stage");
const nut = getElement<HTMLDivElement>("nut");
const kernel = getElement<HTMLDivElement>("kernel");
const ring = getElement<HTMLDivElement>("ring");
const crack = getElement<SVGElement>("crack");

nut.innerHTML = nutSVG();
kernel.innerHTML = kernelSVG();

setAngle(40);

// Responsive size
function fitStage(): void {
  const hero = stage.closest(".hero") as HTMLElement | null;
  const room = hero?.clientWidth ?? window.innerWidth;

  const scale = Math.min(1, Math.max(0.55, (room - 60) / 460));

  document.documentElement.style.setProperty("--s", scale.toString());
}

window.addEventListener("resize", fitStage);
fitStage();

let busy = false;
let resultShown = false;

stage.addEventListener("click", () => {
  if (busy) return;
  busy = true;

  ring.style.display = "none";

  const hint = document.getElementById("hint");
  if (hint) {
    hint.style.visibility = "hidden";
  }

  // Squeeze
  moveArms(40, 31, 540, easeIn);

  // Vibration
  let count = 0;

  const vibration = window.setInterval(() => {
    const movement = Math.min(2.4, ++count * 0.12);

    nut.style.transform = `translate(${random(-movement, movement)}px, ${random(
      -movement,
      movement
    )}px) rotate(${random(-movement, movement)}deg)`;
  }, 30);

  // Crack lines
  window.setTimeout(() => {
    crack.classList.add("on");
  }, 250);

  // Shell breaks
  window.setTimeout(() => {
    clearInterval(vibration);

    nut.style.display = "none";
    crack.style.display = "none";

    /* =================================
       SOUND CONDITIONS
    ================================= */

    if (examResult.score > examResult.totalMarks / 2) {
      // ADD SUCCESS SOUND HERE
    } else {
      // ADD FAIL SOUND HERE
    }

    // Flying pieces
    burst(stage);

    // Show kernel
    kernel.classList.add("show");

    // Shake
    stage.classList.add("shake");

    window.setTimeout(() => {
      stage.classList.remove("shake");
    }, 420);

    // Open cracker
    moveArms(31, 23, 70, easeOut, () => {
      moveArms(23, 38, 750, easeOut);
    });
  }, 820);

  // Open result after breaking
  window.setTimeout(() => {
    if (resultShown) return;
    resultShown = true;
    showResult();
  }, 2100);
});

/* =====================================================
   16. SHOW RESULT POPUP
===================================================== */

function showResult(): void {
  const dashboard = getElement<HTMLElement>("dashboard");
  const popup = getElement<HTMLElement>("resultPopup");

  // Unlock dashboard
  dashboard.classList.remove("locked");
  dashboard.classList.add("unlocked");

  // Score
  setText("popupScore", examResult.score.toString());
  setText("popupTotal", "/ " + examResult.totalMarks);
  setText("popupPercentage", Math.round(percentage) + "%");

  // Pass or fail
  if (examResult.score > examResult.totalMarks / 2) {
    setText("popupEmoji", "🏆");
    setText("popupMessage", "Congratulations!");
    setText("popupDescription", "Amazing work! You passed the exam.");
  } else {
    setText("popupEmoji", "💙");
    setText("popupMessage", "Don't Give Up!");
    setText(
      "popupDescription",
      "Keep learning and try again. You can do it!"
    );
  }

  popup.classList.add("show");
}

/* =====================================================
   17. POPUP BUTTONS
===================================================== */

const closePopup = document.getElementById("closePopup");

closePopup?.addEventListener("click", () => {
  getElement<HTMLElement>("resultPopup").classList.remove("show");
});

const viewResult = document.getElementById("viewResult");

viewResult?.addEventListener("click", () => {
  getElement<HTMLElement>("resultPopup").classList.remove("show");

  getElement<HTMLElement>("dashboard").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =====================================================
   18. DARK / LIGHT MODE
===================================================== */

const lamp = document.getElementById("lamp");

lamp?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  lamp.setAttribute("aria-pressed", isDark.toString());
});