const navButton = document.querySelector("#nav-button");
const navigation = document.querySelector("#primary-nav");

if (navButton && navigation) {
  navButton.addEventListener("click", () => {
    const isOpen = navButton.classList.toggle("show");
    navigation.classList.toggle("open", isOpen);
    navButton.setAttribute("aria-expanded", isOpen);
  });
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
