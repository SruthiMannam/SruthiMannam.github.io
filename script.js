const roles = ["an AI/ML Engineer", "an AI/ML Developer", "a Software Engineer", "a Full Stack Developer", "a Data Scientist", "a Data Analyst"];
const roleNode = document.getElementById("typed-role");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = false;
function typeRole() {
  if (!roleNode || reduceMotion) return;
  const current = roles[roleIndex];
  roleNode.textContent = current.slice(0, charIndex);
  let delay = deleting ? 48 : 82;
  if (!deleting && charIndex === current.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 320;
  } else {
    charIndex += deleting ? -1 : 1;
  }
  window.setTimeout(typeRole, delay);
}
if (!reduceMotion) window.setTimeout(typeRole, 1800);
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
