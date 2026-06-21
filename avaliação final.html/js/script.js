document.addEventListener("DOMContentLoaded", function () {

  // FORMULÁRIO DE CONTATO
  const form = document.getElementById("contactForm");
  const message = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // impede envio real

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const userMessage = document.getElementById("message").value.trim();

      // VALIDAÇÕES
      if (name === "" || email === "" || userMessage === "") {
        message.style.color = "#ff4d4d";
        message.textContent = "Todos os campos precisam ser preenchidos.";
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        message.style.color = "#ff4d4d";
        message.textContent = "Digite um e-mail válido.";
        return;
      }

      // SIMULA ENVIO
      message.style.color = "#7CFC00";
      message.textContent = "Mensagem enviada por corvo com sucesso! 🐦";

      // LIMPAR CAMPOS
      form.reset();
    });
  }

  // EFEITO SIMPLES NOS CARDS (HABILIDADES)
  const cards = document.querySelectorAll(".skill-card");

  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.borderColor = "#3a4a5a";
    });

    card.addEventListener("mouseleave", () => {
      card.style.borderColor = "#1f2a36";
    });
  });

});