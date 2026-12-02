const equipamentos = [
    { nome: "RTG-01", fabricante: "KONECRANES", tag: "701" },
    { nome: "RTG-02", fabricante: "KONECRANES", tag: "702" },
    { nome: "RTG-03", fabricante: "KONECRANES", tag: "703" },
    { nome: "RTG-04", fabricante: "KONECRANES", tag: "704" },
    { nome: "RTG-05", fabricante: "KONECRANES", tag: "705" },
    { nome: "RTG-06", fabricante: "KONECRANES", tag: "706" },

    { nome: "RTG-08", fabricante: "KALMAR", tag: "708" },
    { nome: "RTG-09", fabricante: "KALMAR", tag: "709" },
    { nome: "RTG-10", fabricante: "KALMAR", tag: "710" },

    { nome: "RTG-11", fabricante: "KONECRANES", tag: "711" },
    { nome: "RTG-12", fabricante: "KONECRANES", tag: "712" },
    { nome: "RTG-13", fabricante: "KONECRANES", tag: "713" },
    { nome: "RTG-14", fabricante: "KONECRANES", tag: "714" },
    { nome: "RTG-15", fabricante: "KONECRANES", tag: "715" },
    { nome: "RTG-16", fabricante: "KONECRANES", tag: "716" },
    { nome: "RTG-17", fabricante: "KONECRANES", tag: "717" },
    { nome: "RTG-18", fabricante: "KONECRANES", tag: "718" },
    { nome: "RTG-19", fabricante: "KONECRANES", tag: "719" },
    { nome: "RTG-20", fabricante: "KONECRANES", tag: "720" },

    { nome: "RTG-21", fabricante: "KALMAR", tag: "721" },
    { nome: "RTG-22", fabricante: "KALMAR", tag: "722" },
    { nome: "RTG-23", fabricante: "KALMAR", tag: "723" },
    { nome: "RTG-24", fabricante: "KALMAR", tag: "724" },
    { nome: "RTG-25", fabricante: "KALMAR", tag: "725" },
    { nome: "RTG-26", fabricante: "KALMAR", tag: "726" },
    { nome: "RTG-27", fabricante: "KALMAR", tag: "727" },
    { nome: "RTG-28", fabricante: "KALMAR", tag: "728" },
    { nome: "RTG-29", fabricante: "KALMAR", tag: "729" },
    { nome: "RTG-30", fabricante: "KALMAR", tag: "730" },

    { nome: "RTG-31", fabricante: "ZPMC", tag: "731" },
    { nome: "RTG-32", fabricante: "ZPMC", tag: "732" },
    { nome: "RTG-33", fabricante: "ZPMC", tag: "733" },
    { nome: "RTG-34", fabricante: "ZPMC", tag: "734" },
    { nome: "RTG-35", fabricante: "ZPMC", tag: "735" },
    { nome: "RTG-36", fabricante: "ZPMC", tag: "736" },
    { nome: "RTG-37", fabricante: "ZPMC", tag: "737" },
    { nome: "RTG-38", fabricante: "ZPMC", tag: "738" },
    { nome: "RTG-39", fabricante: "ZPMC", tag: "739" },
    { nome: "RTG-40", fabricante: "ZPMC", tag: "740" },
    { nome: "RTG-41", fabricante: "ZPMC", tag: "741" }
];

const listaEquipamentos = document.getElementById("listaEquipamentos");
const campoPesquisa = document.getElementById("campoPesquisa");

const fundoModal = document.getElementById("fundoModal");
const tituloModal = document.getElementById("tituloModal");
const subtituloModal = document.getElementById("subtituloModal");
const botaoFecharModal = document.getElementById("botaoFecharModal");

function criarCartao(equipamento) {
    const cartao = document.createElement("article");
    cartao.className = "equipamento";
    cartao.tabIndex = 0;

    const titulo = document.createElement("h3");
    titulo.textContent = equipamento.nome;

    const fabricante = document.createElement("p");
    fabricante.textContent = "Fabricante: " + equipamento.fabricante;

    const tag = document.createElement("p");
    tag.textContent = "TAG: " + equipamento.tag;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = "Aguardando dados ALS";

    cartao.appendChild(titulo);
    cartao.appendChild(fabricante);
    cartao.appendChild(tag);
    cartao.appendChild(status);

    cartao.addEventListener("click", function () {
        abrirDetalhes(equipamento);
    });

    cartao.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            abrirDetalhes(equipamento);
        }
    });

    return cartao;
}

function mostrarEquipamentos(lista) {
    listaEquipamentos.innerHTML = "";

    if (lista.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.className = "mensagem-vazia";
        mensagem.textContent = "Nenhum equipamento foi encontrado.";

        listaEquipamentos.appendChild(mensagem);
        return;
    }

    lista.forEach(function (equipamento) {
        const cartao = criarCartao(equipamento);
        listaEquipamentos.appendChild(cartao);
    });
}

function abrirDetalhes(equipamento) {
    tituloModal.textContent = equipamento.nome;

    subtituloModal.textContent =
        equipamento.fabricante + " | TAG " + equipamento.tag;

    fundoModal.classList.add("aberto");
    fundoModal.setAttribute("aria-hidden", "false");
}

function fecharDetalhes() {
    fundoModal.classList.remove("aberto");
    fundoModal.setAttribute("aria-hidden", "true");
}

campoPesquisa.addEventListener("input", function () {
    const termo = campoPesquisa.value
        .trim()
        .toLowerCase();

    const resultado = equipamentos.filter(function (equipamento) {
        const nome = equipamento.nome.toLowerCase();
        const fabricante = equipamento.fabricante.toLowerCase();
        const tag = equipamento.tag.toLowerCase();

        return (
            nome.includes(termo) ||
            fabricante.includes(termo) ||
            tag.includes(termo)
        );
    });

    mostrarEquipamentos(resultado);
});

botaoFecharModal.addEventListener("click", fecharDetalhes);

fundoModal.addEventListener("click", function (evento) {
    if (evento.target === fundoModal) {
        fecharDetalhes();
    }
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        fecharDetalhes();
    }
});

document.getElementById("totalRtg").textContent =
    equipamentos.length;

mostrarEquipamentos(equipamentos);
