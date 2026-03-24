// Hamburger
const ham = document.getElementById("hamburger");
const mob = document.getElementById("mobile-menu");
ham.addEventListener("click", () => mob.classList.toggle("open"));

// Scroll effects
const scrollTop = document.getElementById("scrollTop");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  scrollTop.classList.toggle("visible", y > 400);
  document.getElementById("navbar").style.boxShadow =
    y > 10 ? "0 2px 24px rgba(30,58,138,.12)" : "none";
});

// Intersection Observer for animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

// Stagger children
document
  .querySelectorAll(".courses-grid, .toppers-grid, .faculty-grid, .testi-grid")
  .forEach((grid) => {
    grid.querySelectorAll(".fade-up").forEach((card, i) => {
      card.style.transitionDelay = i * 0.08 + "s";
    });
  });

// FAQ toggle
function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = el.classList.contains("active");
  document.querySelectorAll(".faq-q").forEach((q) => {
    q.classList.remove("active");
    q.nextElementSibling.classList.remove("open");
  });
  if (!isOpen) {
    el.classList.add("active");
    el.nextElementSibling.classList.add("open");
  }
}

// Form submit
function handleSubmit() {
  const btn = document.querySelector(".form-submit");
  btn.innerHTML =
    '<i class="fa-solid fa-circle-check"></i> Request Sent! We\'ll call you soon.';
  btn.style.background = "#059669";
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Book My Free Demo';
    btn.style.background = "";
  }, 4000);
}
