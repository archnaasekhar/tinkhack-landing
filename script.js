// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Dummy form
function handleSubmit(event) {
  event.preventDefault();
  alert("✅ Thank you for registering! (Demo only)");
}

// Typing Effect
const textArray = [
  "24 hours of coding.",
  "Build something new.",
  "Hack. Learn. Innovate."
];
let i = 0, j = 0, isDeleting = false;
function type() {
  const currentText = textArray[i];
  document.getElementById("typed-text").textContent =
    currentText.substring(0, j);

  if (!isDeleting && j < currentText.length) j++;
  else if (isDeleting && j > 0) j--;
  else {
    isDeleting = !isDeleting;
    if (!isDeleting) i = (i + 1) % textArray.length;
    setTimeout(type, 1000);
    return;
  }
  setTimeout(type, isDeleting ? 50 : 100);
}
type();

// Timeline Scroll Animation
const items = document.querySelectorAll(".timeline-item");
function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  items.forEach(item => {
    const boxTop = item.getBoundingClientRect().top;
    if (boxTop < triggerBottom) item.classList.remove("hidden");
    else item.classList.add("hidden");
  });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Custom Cursor
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
document.querySelectorAll("button,a,input").forEach(el => {
  el.addEventListener("mouseover", () => cursor.style.transform = "scale(2)");
  el.addEventListener("mouseleave", () => cursor.style.transform = "scale(1)");
});

// Dark/Light Mode
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});
