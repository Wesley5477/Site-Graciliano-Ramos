// ================== BOTÃO DE CURIOSIDADE ==================
const btn = document.getElementById("btn-curiosidade");
if (btn) {
  btn.addEventListener("click", function() {
    const curiosidade = document.getElementById("curiosidade");
    if (curiosidade.style.display === "none") {
      curiosidade.style.display = "block";
      this.textContent = "Esconder curiosidade";
    } else {
      curiosidade.style.display = "none";
      this.textContent = "Mostrar curiosidade";
    }
  });
}

// ================== FADE-IN SUAVE ==================
const sections = document.querySelectorAll(".container, .fragmento, .card, .content");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add("fade-in");
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));
