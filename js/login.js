const formLogin = document.getElementById("formLogin");
formLogin.addEventListener("submit", function(event) {
event.preventDefault();
const email = document.getElementById("email").value.trim();
const senha = document.getElementById("senha").value.trim();
if (email === "" || senha === "") {
    alert("Preencha todos os campos!");
    return;
}
alert("Campos preenchidos!");
});