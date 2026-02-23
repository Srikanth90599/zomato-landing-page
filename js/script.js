// Smooth fade in effect when page loads
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Add typing animation in search placeholder
const searchInput = document.querySelector("main input");

const words = [
    "Search for Biryani...",
    "Search for Pizza...",
    "Search for North Indian...",
    "Search for Cafés..."
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {
    if (charIndex < words[wordIndex].length) {
        searchInput.placeholder += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 50);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        searchInput.placeholder = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 30);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 200);
    }
}

// Start typing animation
document.addEventListener("DOMContentLoaded", () => {
    searchInput.placeholder = "";
    typeEffect();
});

// Navbar scroll shadow effect
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
    } else {
        header.style.boxShadow = "none";
    }
});