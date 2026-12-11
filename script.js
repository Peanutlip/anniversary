// PERSONALIZE THIS FILE: add your real anniversary date, photo captions, and letter.
const envelopeButton = document.getElementById("envelopeButton");
const envelopeHint = document.getElementById("envelopeHint");

envelopeButton.addEventListener("click", () => {
  const isOpen = envelopeButton.classList.toggle("open");
  envelopeHint.textContent = isOpen ? "A LETTER JUST FOR YOU ♥" : "TAP TO OPEN";
  if (isOpen) {
    document.getElementById("letter").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// Click any memory to view it larger.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Optional ambient music: put an audio file at audio/our-song.mp3.
// Browsers require a click before audio can play.
const soundToggle = document.getElementById("soundToggle");
const ambientAudio = document.getElementById("ambientAudio");
ambientAudio.src = "audio/our-song.mp3";
let musicOn = false;
soundToggle.addEventListener("click", async () => {
  try {
    if (!musicOn) {
      await ambientAudio.play();
      musicOn = true;
      soundToggle.innerHTML = "♫ <span>Music on</span>";
    } else {
      ambientAudio.pause();
      musicOn = false;
      soundToggle.innerHTML = "♫ <span>Music</span>";
    }
  } catch {
    alert("Add your music file at audio/our-song.mp3 first, then try again.");
  }
});
