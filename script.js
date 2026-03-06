const foods = [
    { name: "Pizza", icon: "🍕" },
    { name: "Burger", icon: "🍔" },
    { name: "Momos", icon: "🥟" },
    { name: "Fries", icon: "🍟" },
    { name: "Noodles", icon: "🍜" },
    { name: "Sandwich", icon: "🥪" },
    { name: "Tacos", icon: "🌮" },
    { name: "Hotdog", icon: "🌭" },
    { name: "Pasta", icon: "🍝" },
    { name: "Donut", icon: "🍩" },
    { name: "Ice Cream", icon: "🍦" },
    { name: "Sushi", icon: "🍣" },
    { name: "Fried Rice", icon: "🍛" },
    { name: "Cake", icon: "🍰" },
    { name: "Shawarma", icon: "🌯" }
];

const colors = [
    "#FF595E", "#FFCA3A", "#8AC926", "#1982C4", "#6A4C93",
    "#FF924C", "#52A675", "#3E5C76", "#E07A5F", "#81B29A",
    "#F2CC8F", "#E56B6F", "#B56576", "#6D597A", "#355070"
];

const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spin-btn");
const resultText = document.getElementById("result-text");
const resultSpan = resultText.querySelector("span");

const numSegments = foods.length;
const segmentAngle = 360 / numSegments;
let currentRotation = 0;
let isSpinning = false;

function initWheel() {
    let bgColors = [];

    foods.forEach((food, index) => {
        const startAngle = index * segmentAngle;
        const endAngle = startAngle + segmentAngle;
        bgColors.push(`${colors[index]} ${startAngle}deg ${endAngle}deg`);

        const item = document.createElement("div");
        item.classList.add("wheel-item");

        const midAngle = startAngle + (segmentAngle / 2);

        const translateY = window.innerWidth >= 600 ? -130 : -100;
        item.style.transform = `translate(-50%, -50%) rotate(${midAngle}deg) translateY(${translateY}px)`;

        item.innerHTML = `
            <span class="icon">${food.icon}</span>
            <span class="text">${food.name}</span>
        `;

        wheel.appendChild(item);
    });

    wheel.style.background = `conic-gradient(${bgColors.join(", ")})`;
}

// Adjust item translation on resize to keep responsive
window.addEventListener('resize', () => {
    const items = document.querySelectorAll('.wheel-item');
    items.forEach((item, index) => {
        const midAngle = (index * segmentAngle) + (segmentAngle / 2);
        const translateY = window.innerWidth >= 600 ? -130 : -100;
        item.style.transform = `translate(-50%, -50%) rotate(${midAngle}deg) translateY(${translateY}px)`;
    });
});

initWheel();

function fireConfetti() {
    var count = 200;
    var defaults = {
        origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}

spinBtn.addEventListener("click", () => {
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.disabled = true;
    resultText.classList.add("hidden");

    const randomAngle = Math.floor(Math.random() * 360);
    const spinMultiplier = 8; // 8 full rotations
    currentRotation += (360 * spinMultiplier) + randomAngle;

    wheel.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {
        isSpinning = false;
        spinBtn.disabled = false;

        // Calculate winner
        const normalizedRotation = currentRotation % 360;

        // As the wheel rotates clockwise, the section at pointer (top, which is 0 degrees) changes.
        // The degree currently at the pointer is actually (360 - normalizedRotation) % 360 relative to initial wheel.
        const pointingAngle = (360 - normalizedRotation) % 360;

        const winningIndex = Math.floor(pointingAngle / segmentAngle);
        const winner = foods[winningIndex];

        resultSpan.innerText = winner.icon + " " + winner.name;
        resultText.classList.remove("hidden");

        fireConfetti();
    }, 4000); // Wait for the transition
});
