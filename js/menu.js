const btnMenu = document.getElementById("btnMenu");
const sidebar = document.getElementById("sidebar");

btnMenu.addEventListener("click", () => {
  sidebar.classList.toggle("aberto");
});