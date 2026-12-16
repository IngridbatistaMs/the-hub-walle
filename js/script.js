// Código usado nas duas páginas

// Ícones desenhados em SVG (assim não precisa instalar nenhuma biblioteca)
const icones = {
  chave: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-3-3z"/>',
  casa: '<path d="M3 11l9-8 9 8v10H3z M9 21v-7h6v7"/>',
  pessoas: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M16 4a4 4 0 0 1 0 8 M22 21v-2a5 5 0 0 0-3-4.5"/>',
  agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18 M8 3v4 M16 3v4"/>',
  caixa: '<path d="M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10"/>',
  caixas: '<path d="M8 3h8v8H8z M3 13h8v8H3z M13 13h8v8h-8z"/>',
  engrenagem: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 2v2 M12 20v2 M2 12h2 M20 12h2"/>',
  sair: '<path d="M9 21H4V3h5 M16 17l5-5-5-5 M21 12H9"/>',
  lupa: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  mais: '<path d="M12 5v14 M5 12h14"/>',
  carro: '<path d="M3 17v-5l3-5h11l4 6v4z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  editar: '<path d="M4 20h4L20 8l-4-4L4 16z"/>',
  aviso: '<path d="M12 3l10 18H2z M12 10v4 M12 17v1"/>',
  filtro: '<path d="M3 6h18 M6 12h12 M10 18h4"/>'
};

// Devolve o SVG completo de um ícone
function icone(nome) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icones[nome] + '</svg>';
}

// Coloca o ícone em todo elemento que tem o atributo data-icone
document.querySelectorAll("[data-icone]").forEach(function (elemento) {
  elemento.innerHTML = icone(elemento.dataset.icone);
});

// Telas que ainda não foram prototipadas
document.querySelectorAll(".em-breve").forEach(function (link) {
  link.addEventListener("click", function (evento) {
    evento.preventDefault();
    alert("Tela em construção!");
  });
});

document.getElementById("btnSair").addEventListener("click", function () {
  if (confirm("Deseja realmente sair?")) {
    alert("Você saiu do sistema.");
  }
});
