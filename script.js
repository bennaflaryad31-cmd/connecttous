document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".question").forEach(question => {
    question.addEventListener("click", () => {
      question.nextElementSibling.classList.toggle("active");
    });
  });
});



const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    cards.forEach(card => {
      card.style.display =
        filter === "all" || card.classList.contains(filter)
          ? "block"
          : "none";
    });
  });
});
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message");

  if (name === "") {
    message.textContent = "Veuillez remplir tous les champs.";
  } else {
    message.textContent = `Merci ${name}, votre message a bien été envoyé !`;
  }
});


