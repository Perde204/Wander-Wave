// Прелоадер
window.addEventListener("load", () => {
  document.getElementById("preloader").style.display = "none";
});

// Бургер-меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("show");
});

// Прогресс-бар
window.addEventListener("scroll", () => {
  const bar = document.getElementById("progress-bar");
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  bar.style.width = scrolled + "%";
});

// Появление при скролле
const faders = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
});
faders.forEach(fader => observer.observe(fader));

// Анимация чисел
const counters = document.querySelectorAll(".count");
const speed = 200;
counters.forEach(counter => {
  const update = () => {
    const target = +counter.dataset.target;
    const count = +counter.innerText;
    const inc = target / speed;
    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(update, 20);
    } else counter.innerText = target;
  };
  window.addEventListener("scroll", () => {
    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) update();
  });
});

// Эффект печати текста
const text = "WanderWave — Путешествия без границ";
let i = 0;
function typeWriter() {
  if (i < text.length) {
    document.getElementById("typed-text").textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 80);
  }
}
window.onload = typeWriter;

// Ripple
document.querySelectorAll(".ripple").forEach(btn => {
  btn.addEventListener("click", e => {
    const circle = document.createElement("span");
    const rect = btn.getBoundingClientRect();
    circle.style.left = e.clientX - rect.left + "px";
    circle.style.top = e.clientY - rect.top + "px";
    circle.classList.add("ripple-effect");
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
});

// Аккордеон
document.querySelectorAll(".accordion button").forEach(btn => {
  btn.addEventListener("click", () => btn.classList.toggle("active"));
});

// Проверка формы
const form = document.getElementById("contact-form");
form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("input[required]").forEach(input => {
    if (!input.value.trim()) {
      input.classList.add("error");
      valid = false;
      setTimeout(() => input.classList.remove("error"), 500);
    }
  });
  if (valid) alert("Сообщение отправлено!");
});
