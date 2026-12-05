// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport.
const sections = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  sections.forEach((section) => observer.observe(section));
} else {
  // Fallback for browsers without IntersectionObserver.
  sections.forEach((section) => section.classList.add("visible"));
}
