import { places } from "../data/places.mjs";

// 1. Mobile navigation toggle
const menuBtn = document.getElementById("menu");
const navList = document.querySelector(".navigation");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("open");
    navList.classList.toggle("open");
});

// 2. Footer year and last modified date
document.getElementById("current-year").textContent = new Date().getFullYear();
document.getElementById("last-modified").textContent = `Last Modified: ${document.lastModified}`;

// 3. Visitor message using localStorage
const visitMessage = document.getElementById("visit-message");
const visitBanner = document.querySelector(".visit-banner");
const closeBanner = document.getElementById("close-banner");

const msInDay = 1000 * 60 * 60 * 24;
const now = Date.now();
const lastVisit = localStorage.getItem("josDiscoverLastVisit");

if (!lastVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const timeDiff = now - Number(lastVisit);
    const daysBetween = Math.floor(timeDiff / msInDay);

    if (daysBetween < 1) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else if (daysBetween === 1) {
        visitMessage.textContent = "You last visited 1 day ago.";
    } else {
        visitMessage.textContent = `You last visited ${daysBetween} days ago.`;
    }
}

localStorage.setItem("josDiscoverLastVisit", now);

closeBanner.addEventListener("click", () => {
    visitBanner.style.display = "none";
});

// 4. Build the 8 Discover cards
const gridContainer = document.getElementById("discover-grid");

places.forEach((place, index) => {
    const card = document.createElement("article");
    card.className = `discover-card card-${index + 1}`;

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = place.image;
    img.alt = place.name;
    img.width = 300;
    img.height = 200;
    if (index > 1) {
        img.loading = "lazy";
    }
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const desc = document.createElement("p");
    desc.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Learn More";

    card.append(title, figure, address, desc, button);
    gridContainer.appendChild(card);
});