
// ===================================
// YASMIN AMANI - PHOTO SELECTOR
// ===================================

const photos = [
  "assets/Gambar%20Yasmin%20White%20BG.jpeg",
  "assets/WhatsApp%20Image%202026-12-13%20at%2012.06.32.jpeg"
];

let currentPhoto = 0;

const characterPhoto = document.getElementById("characterPhoto");
const prevButton = document.getElementById("prevPhoto");
const nextButton = document.getElementById("nextPhoto");
const photoCounter = document.getElementById("photoCounter");

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;

  characterPhoto.src = photos[currentPhoto];
  photoCounter.textContent =
    String(currentPhoto + 1).padStart(2, "0") +
    " / " +
    String(photos.length).padStart(2, "0");
}

prevButton.addEventListener("click", () => {
  showPhoto(currentPhoto - 1);
});

nextButton.addEventListener("click", () => {
  showPhoto(currentPhoto + 1);
});

showPhoto(0);
