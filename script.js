// Bara ammaa footer irratti ofumaan agarsiisuuf
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form irratti ergaa ergame mirkaneessuuf
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Fuulli akka hin haaromne (refresh hin taane) dhorka

  const name = document.getElementById("name").value.trim();

  if (name !== "") {
    formMessage.textContent = Galatoomi, ${name}! Ergaan kee milkaa'inaan qabameera.;
    contactForm.reset();
  }
});