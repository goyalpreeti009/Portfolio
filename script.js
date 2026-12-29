// Dark / Light Theme Toggle (with saved preference)
const toggleCheckbox = document.getElementById("theme-toggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme") || "dark";
root.setAttribute("data-theme", savedTheme);
toggleCheckbox.checked = savedTheme === "light";

toggleCheckbox.addEventListener("change", () => {
    const newTheme = toggleCheckbox.checked ? "light" : "dark";
    root.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    const leetcodeImg = document.getElementById("leetcode-card");
if (leetcodeImg) {
    const cardTheme = newTheme === "light" ? "light" : "nord";
    leetcodeImg.src = `https://leetcard.jacoblin.cool/preety_code?theme=${cardTheme}&font=Inter&ext=heatmap`;
}
});

// Typewriter Effect
const phrases = [
    "I build Edge AI & robotics systems.",
    "I contribute to open source.",
    "I solve DSA problems in C++ & Java."
];

const target = document.getElementById("typewriter");
let phraseIdx = 0;
let charIdx = 0;
let deleting = false;

function type() {
    const current = phrases[phraseIdx];
    target.textContent = deleting
        ? current.substring(0, charIdx - 1)
        : current.substring(0, charIdx + 1);

    charIdx += deleting ? -1 : 1;

    let speed = deleting ? 40 : 75;
    if (!deleting && charIdx === current.length) {
        speed = 1600;
        deleting = true;
    } else if (deleting && charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 400;
    }
    setTimeout(type, speed);
}
type();

// Subtle 3D Tilt on Role Cards
document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0)";
    });
});

// Space-Coded Twinkling Starfield Background
const canvas = document.getElementById("space-bg");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars() {
    const count = Math.floor((canvas.width * canvas.height) / 9000);
    stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        alpha: Math.random(),
        speed: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1),
        drift: Math.random() * 0.12 + 0.03
    }));
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = root.getAttribute("data-theme") === "light";

    for (const s of stars) {
        s.alpha += s.speed;
        if (s.alpha <= 0.15 || s.alpha >= 1) s.speed *= -1;
        s.y -= s.drift;
        if (s.y < -2) {
            s.y = canvas.height + 2;
            s.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight
            ? `rgba(2, 132, 199, ${s.alpha * 0.35})`
            : `rgba(226, 232, 240, ${s.alpha * 0.75})`;
        ctx.fill();
    }
    requestAnimationFrame(drawStars);
}

window.addEventListener("resize", () => {
    resizeCanvas();
    createStars();
});

resizeCanvas();
createStars();
drawStars();