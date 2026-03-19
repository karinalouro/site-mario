const form = document.querySelector(".Fala-conosco");
const mascara = document.querySelector(".mascara-formulario");

function cliqueNoBotao() {
  form.style.left = "50%";
  form.style.transform = "translatex(-50 %)";
  mascara.style.visibility = "visible";
}
