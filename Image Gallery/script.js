const photos = [
  { title: "Quiet Wilderness", category: "nature", place: "Dolomites, Italy", url: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000&q=85" },
  { title: "Lines & Light", category: "architecture", place: "Copenhagen, Denmark", url: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1000&q=85" },
  { title: "Golden Hour", category: "nature", place: "Alpine valley", url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85" },
  { title: "A Human Story", category: "people", place: "Everyday moments", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1000&q=85" },
  { title: "Concrete Poetry", category: "architecture", place: "Urban geometry", url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85" },
  { title: "Into the Blue", category: "nature", place: "Coastal escape", url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1000&q=85" },
  { title: "The In Between", category: "people", place: "Portrait study", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&q=85" },
  { title: "Modern Shapes", category: "architecture", place: "Minimal design", url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85&sat=-35" },
  { title: "Forest Hush", category: "nature", place: "Morning walk", url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&q=85" },
  { title: "City Portrait", category: "people", place: "Street photography", url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1000&q=85" },
  { title: "Open Roads", category: "nature", place: "The long way home", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=85" },
  { title: "Built to Inspire", category: "architecture", place: "Contemporary spaces", url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85&blur=0" }
];

const grid = document.getElementById("gallery-grid");
const count = document.getElementById("photo-count");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCounter = document.getElementById("lightbox-counter");
let visiblePhotos = [...photos];
let currentIndex = 0;

function renderGallery(category = "all") {
  visiblePhotos = category === "all" ? [...photos] : photos.filter(photo => photo.category === category);
  count.textContent = visiblePhotos.length;
  grid.innerHTML = visiblePhotos.map((photo, index) => `
    <article class="gallery-card" tabindex="0" role="button" aria-label="View ${photo.title}" data-index="${index}">
      <img src="${photo.url}" alt="${photo.title}" loading="lazy">
      <div class="card-caption"><strong>${photo.title}</strong><span>${photo.place}</span></div>
    </article>
  `).join("");

  grid.querySelectorAll(".gallery-card").forEach(card => {
    const open = () => openLightbox(Number(card.dataset.index));
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
    });
  });
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("close-lightbox").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function updateLightbox() {
  const photo = visiblePhotos[currentIndex];
  lightboxImage.src = photo.url;
  lightboxImage.alt = photo.title;
  lightboxTitle.textContent = `${photo.title} — ${photo.place}`;
  lightboxCounter.textContent = `${currentIndex + 1} / ${visiblePhotos.length}`;
}
function changePhoto(step) {
  currentIndex = (currentIndex + step + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");
    renderGallery(button.dataset.filter);
  });
});
document.getElementById("close-lightbox").addEventListener("click", closeLightbox);
document.getElementById("prev-btn").addEventListener("click", () => changePhoto(-1));
document.getElementById("next-btn").addEventListener("click", () => changePhoto(1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") changePhoto(-1);
  if (event.key === "ArrowRight") changePhoto(1);
});

renderGallery();
