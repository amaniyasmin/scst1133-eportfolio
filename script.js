const startButton = document.getElementById("startButton");
const startScreen = document.getElementById("startScreen");
const desktop = document.getElementById("desktop");

startButton.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  desktop.classList.remove("hidden");
});

document.querySelectorAll(".desktop-icon").forEach((icon) => {
  icon.addEventListener("click", () => {
    const target = document.getElementById(icon.dataset.window);
    if (target) target.classList.remove("hidden");
  });
});

document.querySelectorAll(".modal .close").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".modal").classList.add("hidden");
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.add("hidden");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal").forEach((modal) => modal.classList.add("hidden"));
  }
});

document.getElementById("homeLink").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelectorAll(".modal").forEach((modal) => modal.classList.add("hidden"));
});
