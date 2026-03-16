const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;


if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggleBtn.textContent = "☀ Light Mode";
}


toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "☀ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});



function searchProduct() {
  const input = document.getElementById("search").value.toLowerCase();
  const productCards = document.querySelectorAll(".card");

  productCards.forEach(card => {
    const productName = card.querySelector("h3").textContent.toLowerCase();
    if (productName.includes(input)) {
      card.style.display = "block"; 
    } else {
      card.style.display = "none"; 
    }
  });
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}