// Tela de Atendimentos

// Lista (array) com os clientes. Em um sistema real viria de um banco de dados.
const clientes = [
  { nome: "João Silva", cpf: "000.000.000-00", telefone: "(00) 00000-0000", placa: "XXX-0000" },
  { nome: "Maria Oliveira", cpf: "111.111.111-11", telefone: "(00) 90000-0000", placa: "XXX-0000" }
];

const listaClientes = document.getElementById("listaClientes");
const formBusca = document.getElementById("formBusca");
const formCliente = document.getElementById("formCliente");
const textoPlaca = document.getElementById("textoPlaca");

// Deixa só letras e números, para comparar com ou sem pontos e traços
function limpar(texto) {
  return texto.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Desenha os clientes na tela
function mostrarClientes(lista) {
  listaClientes.innerHTML = "";

  if (lista.length === 0) {
    listaClientes.innerHTML = "<p class='subtitulo'>Nenhum cliente encontrado.</p>";
    return;
  }

  lista.forEach(function (cliente) {
    const div = document.createElement("div");
    div.className = "cliente";
    div.innerHTML = `
      <span class="quadrado">${icone("pessoas")}</span>
      <div class="dados">
        <strong>${cliente.nome}</strong>
        <small>CPF ${cliente.cpf} • ${cliente.telefone}</small>
      </div>
      <button class="botao botao-branco editar">${icone("editar")} Editar</button>
      <button class="botao botao-azul nova-os">${icone("mais")} Nova O.S.</button>
      <button class="botao botao-azul relatorios">Relatórios</button>
    `;

    div.querySelector(".editar").addEventListener("click", function () {
      const novoNome = prompt("Novo nome do cliente:", cliente.nome);
      if (novoNome) {
        cliente.nome = novoNome;
        mostrarClientes(lista);
      }
    });

    div.querySelector(".nova-os").addEventListener("click", function () {
      alert("Nova ordem de serviço para " + cliente.nome);
    });

    div.querySelector(".relatorios").addEventListener("click", function () {
      alert("Relatórios de " + cliente.nome);
    });

    listaClientes.appendChild(div);
  });
}

// Busca por placa ou CPF
formBusca.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const busca = limpar(document.getElementById("campoBusca").value);

  const encontrados = clientes.filter(function (cliente) {
    return limpar(cliente.placa).includes(busca) || limpar(cliente.cpf).includes(busca);
  });

  if (busca !== "" && encontrados.length > 0) {
    textoPlaca.textContent = "PLACA: " + encontrados[0].placa;
  } else {
    textoPlaca.textContent = "PLACA: XXX-0000";
  }

  mostrarClientes(encontrados);
});

// Mostra ou esconde o formulário de cadastro
document.getElementById("btnCadastrar").addEventListener("click", function () {
  formCliente.classList.toggle("escondido");
});

formCliente.addEventListener("submit", function (evento) {
  evento.preventDefault();

  clientes.push({
    nome: document.getElementById("nome").value,
    cpf: document.getElementById("cpf").value,
    telefone: document.getElementById("telefone").value,
    placa: document.getElementById("placa").value.toUpperCase()
  });

  formCliente.reset();
  formCliente.classList.add("escondido");
  mostrarClientes(clientes);
});

mostrarClientes(clientes);
