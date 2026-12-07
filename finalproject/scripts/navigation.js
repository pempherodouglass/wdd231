const hamBtn = document.querySelector("#ham-btn");
const navMenu = document.querySelector("#nav-menu");

hamBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  hamBtn.setAttribute("aria-expanded", isOpen);
});

document.querySelector("#year").textContent = new Date().getFullYear();
