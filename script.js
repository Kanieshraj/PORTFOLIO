const skills = [
  "Frontend Developer",
  "React Developer",
  "UI&UX Designer",
  "Java Programmer",
  "Python Coder",
  "Full Stack Developer"
];

let skillIndex = 0;
const skillElement = document.querySelector(".typed-skill");

function changeSkill() {
  // Animate out
  skillElement.classList.remove("fadeSlideIn");
  skillElement.classList.add("fade-slide-out");

  setTimeout(() => {
    // Change text
    skillElement.textContent = skills[skillIndex];
    skillElement.classList.remove("fade-slide-out");
    skillElement.classList.add("fadeSlideIn");

    skillIndex = (skillIndex + 1) % skills.length;
  }, 400); // Match with fadeSlideOut duration
}

setInterval(changeSkill, 2500);
window.addEventListener("DOMContentLoaded", () => {
  skillElement.textContent = skills[skillIndex];
  skillElement.classList.add("fadeSlideIn");
  skillIndex++;
});
/* === Achievements carousel === */
(function () {
  const track = document.querySelector(".carousel-track");
  if (!track) return;                // section not on the page

  const slides = Array.from(track.children);
  const prevBtn = document.getElementById("prevAch");
  const nextBtn = document.getElementById("nextAch");
  let current = 0;

  function update() {
    // clear previous classes
    slides.forEach(s => s.classList.remove("active", "prev", "next"));

    // add new classes
    slides[current].classList.add("active");
    slides[(current - 1 + slides.length) % slides.length].classList.add("prev");
    slides[(current + 1) % slides.length].classList.add("next");
  }

  // initial paint
  update();

  // button handlers
  prevBtn.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    update();
  });

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    update();
  });
})();
