// ==========================
// mailmuse Landing Page
// ==========================

// Smooth fade-in animation
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Navbar shadow on scroll
window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 20) {
        header.style.background = "rgba(8,17,31,0.75)";
        header.style.backdropFilter = "blur(20px)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";
    } else {
        header.style.background = "transparent";
        header.style.backdropFilter = "none";
        header.style.boxShadow = "none";
    }

});

// Button animation
const buttons = document.querySelectorAll(".google-btn");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "translateY(-4px) scale(1.02)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translateY(0)";
    });

});

// Animate progress bars
const bars = document.querySelectorAll(".fill");

window.addEventListener("load", () => {

    bars.forEach(bar => {

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {
            bar.style.transition = "1.5s ease";
            bar.style.width = width;
        }, 300);

    });

});

// Floating animation for card
const card = document.querySelector(".card");

let direction = 1;

setInterval(() => {

    const current = parseFloat(card.dataset.y || "0");

    let next = current + direction;

    if (next >= 10) direction = -1;
    if (next <= -10) direction = 1;

    card.dataset.y = next;

    card.style.transform = `translateY(${next}px)`;

}, 80);

// Counter Animation
const counters = document.querySelectorAll(".box h3");

counters.forEach(counter => {

    const target = counter.innerText;

    const isPercent = target.includes("%");

    const end = parseInt(target);

    let current = 0;

    const speed = Math.ceil(end / 50);

    const update = () => {

        current += speed;

        if (current > end) current = end;

        counter.innerText = isPercent ? current + "%" : current;

        if (current < end) {
            requestAnimationFrame(update);
        }

    };

    update();

});

// Badge pulse
const dot = document.querySelector(".dot");

setInterval(() => {

    dot.style.transform = "scale(1.5)";

    setTimeout(() => {
        dot.style.transform = "scale(1)";
    },300);

},1200);

// Google Button Click
buttons.forEach(btn=>{

    btn.addEventListener("click",(e)=>{

        e.preventDefault();

        alert("Google Login will be connected here.");

    });

});

console.log("AI Email Agent Loaded Successfully 🚀");