// Tela de Estoque

const itens = [
  { nome: "Filtro de óleo Wega WO120", detalhe: "Aplicação multimarcas", categoria: "Filtros", codigo: "FLT-0012", local: "A1-03", qtd: 28 },
  { nome: "Pastilha de freio Cobreq N-209", detalhe: "Jogo dianteiro", categoria: "Freios", codigo: "FR-0048", local: "B2-01", qtd: 6 },
  { nome: "Óleo motor 5W30 sintético 1L", detalhe: "API SP • ILSAC GF-6", categoria: "Lubrificantes", codigo: "OLE-0134", local: "A2-05", qtd: 42 },
  { nome: "Correia dentada Gates 5493XS", detalhe: "Linha leve", categoria: "Motor", codigo: "MOT-0087", local: "C1-02", qtd: 0 },
  { nome: "Vela de ignição NGK BKR6E", detalhe: "Unidade", categoria: "Ignição", codigo: "IGN-0021", local: "B1-04", qtd: 18 },
  { nome: "Lâmpada H7 Philips 12V", detalhe: "55W • luz branca", categoria: "Elétrica", codigo: "ELE-0056", local: "D2-03", qtd: 9 }
];

// Totais iguais aos do protótipo (a tabela mostra só uma amostra dos itens)
let totalItens = 184;
let totalUnidades = 1248;
let totalBaixo = 12;

const corpoTabela = document.getElementById("corpoTabela");
const buscaItem = document.getElementById("buscaItem");
const filtroCategoria = document.getElementById("filtroCategoria");
const filtroStatus = document.getElementById("filtroStatus");
const formItem = document.getElementById("formItem");

// Regra: 0 = sem estoque, menos de 10 = baixo
function verStatus(qtd) {
  if (qtd === 0) {
    return { texto: "Sem estoque", cor: "vermelho", simbolo: "✕" };
  } else if (qtd < 10) {
    return { texto: "Estoque baixo", cor: "amarelo", simbolo: "!" };
  }
  return { texto: "Em estoque", cor: "verde", simbolo: "✓" };
}

// Preenche as duas listas de categorias
itens.forEach(function (item) {
  filtroCategoria.add(new Option(item.categoria));
  document.getElementById("categoriaItem").add(new Option(item.categoria));
});

// Mostra na tabela somente os itens que passam nos filtros
function mostrarItens() {
  const busca = buscaItem.value.toLowerCase();
  corpoTabela.innerHTML = "";

  itens.forEach(function (item) {
    const status = verStatus(item.qtd);
    const texto = (item.nome + " " + item.codigo + " " + item.detalhe).toLowerCase();

    if (!texto.includes(busca)) return;
    if (filtroCategoria.value !== "" && item.categoria !== filtroCategoria.value) return;
    if (filtroStatus.value !== "" && status.texto !== filtroStatus.value) return;

    corpoTabela.innerHTML += `
      <tr>
        <td>
          <div class="produto">
            <span class="quadrado">${icone("caixa")}</span>
            <div><strong>${item.nome}</strong><small>${item.detalhe}</small></div>
          </div>
        </td>
        <td>${item.categoria}</td>
        <td><strong>${item.codigo}</strong></td>
        <td>${item.local}</td>
        <td><strong>${item.qtd}</strong></td>
        <td><span class="status ${status.cor}">${status.simbolo} ${status.texto}</span></td>
      </tr>
    `;
  });

  if (corpoTabela.innerHTML === "") {
    corpoTabela.innerHTML = "<tr><td colspan='6'>Nenhum item encontrado.</td></tr>";
  }
}

// Atualiza os números dos cartões
function atualizarResumo() {
  document.getElementById("totalItens").textContent = totalItens;
  document.getElementById("textoItens").textContent = totalItens;
  document.getElementById("totalUnidades").textContent = totalUnidades.toLocaleString("pt-BR");
  document.getElementById("totalBaixo").textContent = totalBaixo;
}

buscaItem.addEventListener("input", mostrarItens);
filtroCategoria.addEventListener("change", mostrarItens);
filtroStatus.addEventListener("change", mostrarItens);

document.getElementById("btnLimpar").addEventListener("click", function () {
  buscaItem.value = "";
  filtroCategoria.value = "";
  filtroStatus.value = "";
  mostrarItens();
});

document.getElementById("btnNovoItem").addEventListener("click", function () {
  formItem.classList.toggle("escondido");
});

formItem.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const novo = {
    nome: document.getElementById("nomeItem").value,
    detalhe: document.getElementById("detalhe").value,
    categoria: document.getElementById("categoriaItem").value,
    codigo: document.getElementById("codigo").value,
    local: document.getElementById("local").value,
    qtd: Number(document.getElementById("quantidade").value)
  };

  itens.push(novo);
  totalItens++;
  totalUnidades += novo.qtd;
  if (verStatus(novo.qtd).texto === "Estoque baixo") totalBaixo++;

  document.getElementById("hora").textContent =
    new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  formItem.reset();
  formItem.classList.add("escondido");
  atualizarResumo();
  mostrarItens();
});

mostrarItens();
