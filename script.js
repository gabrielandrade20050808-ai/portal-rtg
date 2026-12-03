/* ==================================================
   EQUIPAMENTOS RTG
================================================== */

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


/* ==================================================
   CARGA INICIAL DA PLANILHA

   Estes registros representam o estado inicial
   registrado na planilha.

   A carga inicial:
   - não cria movimentações;
   - não cria trocas fictícias;
   - marca todos os dados como A revisar;
   - pode ser executada somente quando não houver
     motores cadastrados.
================================================== */

const motoresCargaInicial = [
    {
        equipamento: "RTG-01",
        numero: "CRG14018",
        data: "2023-04-14",
        om: "158909",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-03",
        numero: "25439099",
        data: "2023-12-04",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "OM não informada na base inicial."
    },
    {
        equipamento: "RTG-04",
        numero: "CRH14018",
        data: "2025-08-29",
        om: "279539",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Existe possível divergência com o histórico. Conferir antes de confirmar."
    },
    {
        equipamento: "RTG-05",
        numero: "30369667",
        data: "2024-04-25",
        om: "205278",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-06",
        numero: "30372925",
        data: "2023-07-31",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Existe possível troca posterior sem número do motor preenchido. Conferir."
    },
    {
        equipamento: "RTG-08",
        numero: "80401836",
        data: "2023-05-22",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-09",
        numero: "80396976",
        data: "2023-06-26",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-10",
        numero: "80536962",
        data: "2025-01-03",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-11",
        numero: "79303787",
        data: "2025-08-04",
        om: "275861",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-12",
        numero: "79303790",
        data: "2023-12-14",
        om: "187805",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-13",
        numero: "79453828",
        data: "2025-12-06",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "OM não informada na base inicial."
    },
    {
        equipamento: "RTG-14",
        numero: "80699456",
        data: "2026-05-04",
        om: "319669",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Conferir horímetro, pois foram encontrados valores incompatíveis."
    },
    {
        equipamento: "RTG-15",
        numero: "79608931",
        data: "2022-09-27",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-16",
        numero: "80536966",
        data: "2024-04-26",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Existe possível motor posterior no histórico. Conferir antes de confirmar."
    },
    {
        equipamento: "RTG-17",
        numero: "80699454",
        data: "2026-08-28",
        om: "331939",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Conferir horímetro da instalação."
    },
    {
        equipamento: "RTG-18",
        numero: "80715861",
        data: "2026-01-27",
        om: "249226",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Conferir horímetro atual."
    },
    {
        equipamento: "RTG-19",
        numero: "79749484",
        data: "2022-09-26",
        om: "135401",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-20",
        numero: "79701414",
        data: "2021-02-19",
        om: "73499",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-21",
        numero: "79701421",
        data: "2023-11-30",
        om: "181263",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-22",
        numero: "79727097",
        data: "2024-11-08",
        om: "234015",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-23",
        numero: "79701420",
        data: "2022-12-15",
        om: "144727",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-24",
        numero: "79701419",
        data: "2023-11-27",
        om: "184859",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-25",
        numero: "79479511",
        data: "2026-04-08",
        om: "316920",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Existe possível movimentação posterior envolvendo o RTG-29. Conferir."
    },
    {
        equipamento: "RTG-26",
        numero: "79479509",
        data: "2026-03-20",
        om: "312962",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-27",
        numero: "79479504",
        data: "2025-12-06",
        om: "",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "OM não informada na base inicial."
    },
    {
        equipamento: "RTG-28",
        numero: "79303791",
        data: "2022-12-22",
        om: "145336",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-29",
        numero: "79479508",
        data: "2021-04-16",
        om: "78173",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Existe possível movimentação posterior envolvendo o RTG-25. Conferir."
    },
    {
        equipamento: "RTG-30",
        numero: "79701416",
        data: "2022-08-01",
        om: "129408",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-31",
        numero: "37289669",
        data: "2024-01-22",
        om: "192811",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-32",
        numero: "37289666",
        data: "2024-01-22",
        om: "192812",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-33",
        numero: "37289668",
        data: "2024-01-22",
        om: "192813",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-34",
        numero: "37289671",
        data: "2024-01-22",
        om: "192814",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-35",
        numero: "37289664",
        data: "2024-01-22",
        om: "192815",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-36",
        numero: "37289736",
        data: "2024-01-22",
        om: "192816",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-37",
        numero: "37289680",
        data: "2024-01-22",
        om: "192817",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-38",
        numero: "37289670",
        data: "2024-01-22",
        om: "192818",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-39",
        numero: "37289684",
        data: "2024-01-22",
        om: "192819",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-40",
        numero: "37289667",
        data: "2024-01-22",
        om: "192820",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    },
    {
        equipamento: "RTG-41",
        numero: "37289665",
        data: "2024-01-22",
        om: "192821",
        horimetro: "",
        situacao: "A revisar",
        origem: "Importação inicial",
        observacao: "Importado da planilha Diesel engine control.xlsx."
    }
];


/* ==================================================
   CHAVES DO ARMAZENAMENTO LOCAL
================================================== */

const CHAVE_MOTORES = "portalRtg_motores";
const CHAVE_MOVIMENTACOES = "portalRtg_movimentacoes";
const CHAVE_CARGA_INICIAL = "portalRtg_cargaInicialRealizada";


/* ==================================================
   LEITURA E GRAVAÇÃO DOS DADOS
================================================== */

function lerDados(chave) {
    const conteudo = localStorage.getItem(chave);

    if (!conteudo) {
        return [];
    }

    try {
        const dados = JSON.parse(conteudo);

        if (Array.isArray(dados)) {
            return dados;
        }

        return [];
    } catch (erro) {
        console.error("Erro ao consultar os dados:", erro);
        return [];
    }
}

function salvarDados(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

let motores = lerDados(CHAVE_MOTORES);
let movimentacoes = lerDados(CHAVE_MOVIMENTACOES);


/* ==================================================
   ELEMENTOS DAS TELAS
================================================== */

const telas = {
    painel: document.getElementById("telaPainel"),
    historico: document.getElementById("telaHistorico"),
    equipamentos: document.getElementById("telaEquipamentos"),
    movimentar: document.getElementById("telaMovimentar"),
    backup: document.getElementById("telaBackup")
};

const botoesMenu = {
    painel: document.getElementById("botaoPainel"),
    historico: document.getElementById("botaoHistorico"),
    equipamentos: document.getElementById("botaoEquipamentos"),
    movimentar: document.getElementById("botaoMovimentar"),
    backup: document.getElementById("botaoBackup")
};

const listaEquipamentos =
    document.getElementById("listaEquipamentos");

const listaCadastroEquipamentos =
    document.getElementById("listaCadastroEquipamentos");

const campoPesquisa =
    document.getElementById("campoPesquisa");

const pesquisaHistorico =
    document.getElementById("pesquisaHistorico");

const filtroSituacao =
    document.getElementById("filtroSituacao");

const corpoHistorico =
    document.getElementById("corpoHistorico");


/* ==================================================
   NAVEGAÇÃO
================================================== */

function abrirTela(nomeTela) {
    Object.keys(telas).forEach(function (nome) {
        telas[nome].classList.remove("ativa");
        botoesMenu[nome].classList.remove("ativo");
    });

    telas[nomeTela].classList.add("ativa");
    botoesMenu[nomeTela].classList.add("ativo");

    if (nomeTela === "historico") {
        mostrarHistorico();
    }

    if (nomeTela === "equipamentos") {
        mostrarCadastroEquipamentos();
    }

    if (nomeTela === "movimentar") {
        preencherListaRtg();
    }

    atualizarIndicadores();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

botoesMenu.painel.addEventListener("click", function () {
    abrirTela("painel");
});

botoesMenu.historico.addEventListener("click", function () {
    abrirTela("historico");
});

botoesMenu.equipamentos.addEventListener("click", function () {
    abrirTela("equipamentos");
});

botoesMenu.movimentar.addEventListener("click", function () {
    abrirTela("movimentar");
});

botoesMenu.backup.addEventListener("click", function () {
    abrirTela("backup");
});


/* ==================================================
   FUNÇÕES AUXILIARES
================================================== */

function obterMotorDoEquipamento(nomeEquipamento) {
    return motores.find(function (motor) {
        return motor.equipamento === nomeEquipamento;
    });
}

function formatarData(data) {
    if (!data) {
        return "Sem dados";
    }

    const partes = data.split("-");

    if (partes.length !== 3) {
        return data;
    }

    return partes[2] + "/" + partes[1] + "/" + partes[0];
}


/* ==================================================
   CARTÕES DOS EQUIPAMENTOS
================================================== */

function criarCartaoEquipamento(equipamento) {
    const motor = obterMotorDoEquipamento(equipamento.nome);

    const cartao = document.createElement("article");
    cartao.className = "equipamento";
    cartao.tabIndex = 0;

    const titulo = document.createElement("h3");
    titulo.textContent = equipamento.nome;

    const fabricante = document.createElement("p");
    fabricante.textContent =
        "Fabricante: " + equipamento.fabricante;

    const tag = document.createElement("p");
    tag.textContent = "TAG: " + equipamento.tag;

    const motorTexto = document.createElement("strong");
    motorTexto.className = "motor-cartao";

    if (motor) {
        motorTexto.textContent =
            "Motor atual: " + motor.numero;
    } else {
        motorTexto.textContent =
            "Motor atual: Não cadastrado";
    }

    const status = document.createElement("span");
    status.className = "status";

    if (!motor) {
        status.classList.add("status-sem-motor");
        status.textContent = "Sem motor cadastrado";
    } else if (motor.situacao === "Confirmado") {
        status.classList.add("status-confirmado");
        status.textContent = "Confirmado";
    } else {
        status.classList.add("status-revisar");
        status.textContent = "A revisar";
    }

    cartao.appendChild(titulo);
    cartao.appendChild(fabricante);
    cartao.appendChild(tag);
    cartao.appendChild(motorTexto);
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
        mensagem.textContent =
            "Nenhum equipamento foi encontrado.";

        listaEquipamentos.appendChild(mensagem);
        return;
    }

    lista.forEach(function (equipamento) {
        listaEquipamentos.appendChild(
            criarCartaoEquipamento(equipamento)
        );
    });
}

function mostrarCadastroEquipamentos() {
    listaCadastroEquipamentos.innerHTML = "";

    equipamentos.forEach(function (equipamento) {
        listaCadastroEquipamentos.appendChild(
            criarCartaoEquipamento(equipamento)
        );
    });
}

campoPesquisa.addEventListener("input", function () {
    const termo = campoPesquisa.value
        .trim()
        .toLowerCase();

    const resultado = equipamentos.filter(
        function (equipamento) {
            const motor =
                obterMotorDoEquipamento(equipamento.nome);

            const numeroMotor =
                motor ? motor.numero.toLowerCase() : "";

            return (
                equipamento.nome.toLowerCase().includes(termo) ||
                equipamento.fabricante
                    .toLowerCase()
                    .includes(termo) ||
                equipamento.tag.includes(termo) ||
                numeroMotor.includes(termo)
            );
        }
    );

    mostrarEquipamentos(resultado);
});


/* ==================================================
   MODAL DE DETALHES
================================================== */

const fundoModal =
    document.getElementById("fundoModal");

const tituloModal =
    document.getElementById("tituloModal");

const subtituloModal =
    document.getElementById("subtituloModal");

const motorAtualModal =
    document.getElementById("motorAtual");

const situacaoMotorModal =
    document.getElementById("situacaoMotor");

const ultimaMovimentacaoModal =
    document.getElementById("ultimaMovimentacao");

const ordemManutencaoModal =
    document.getElementById("ordemManutencao");

const botaoFecharModal =
    document.getElementById("botaoFecharModal");

const botaoMovimentarModal =
    document.getElementById("botaoMovimentarModal");

let equipamentoAberto = "";

function abrirDetalhes(equipamento) {
    equipamentoAberto = equipamento.nome;

    const motor =
        obterMotorDoEquipamento(equipamento.nome);

    tituloModal.textContent = equipamento.nome;

    subtituloModal.textContent =
        equipamento.fabricante +
        " | TAG " +
        equipamento.tag;

    if (motor) {
        motorAtualModal.textContent = motor.numero;
        situacaoMotorModal.textContent =
            motor.situacao;

        ultimaMovimentacaoModal.textContent =
            formatarData(motor.data);

        ordemManutencaoModal.textContent =
            motor.om || "Não informada";
    } else {
        motorAtualModal.textContent =
            "Não cadastrado";

        situacaoMotorModal.textContent =
            "Sem dados";

        ultimaMovimentacaoModal.textContent =
            "Sem dados";

        ordemManutencaoModal.textContent =
            "Sem dados";
    }

    fundoModal.classList.add("aberto");
    fundoModal.setAttribute("aria-hidden", "false");
}

function fecharDetalhes() {
    fundoModal.classList.remove("aberto");
    fundoModal.setAttribute("aria-hidden", "true");
}

botaoFecharModal.addEventListener(
    "click",
    fecharDetalhes
);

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


/* ==================================================
   FORMULÁRIO DE MOVIMENTAÇÃO
================================================== */

const formularioMovimentacao =
    document.getElementById("formularioMovimentacao");

const tipoMovimentacao =
    document.getElementById("tipoMovimentacao");

const equipamentoMovimentacao =
    document.getElementById("equipamentoMovimentacao");

const motorAtualFormulario =
    document.getElementById("motorAtualFormulario");

const motorInstalado =
    document.getElementById("motorInstalado");

const dataMovimentacao =
    document.getElementById("dataMovimentacao");

const ordemManutencaoFormulario =
    document.getElementById(
        "ordemManutencaoFormulario"
    );

const horimetroMovimentacao =
    document.getElementById(
        "horimetroMovimentacao"
    );

const situacaoMovimentacao =
    document.getElementById(
        "situacaoMovimentacao"
    );

const motivoMovimentacao =
    document.getElementById("motivoMovimentacao");

const mensagemFormulario =
    document.getElementById("mensagemFormulario");

const botaoLimparFormulario =
    document.getElementById("botaoLimparFormulario");


function preencherListaRtg() {
    const valorAtual = equipamentoMovimentacao.value;

    equipamentoMovimentacao.innerHTML = "";

    const opcaoInicial =
        document.createElement("option");

    opcaoInicial.value = "";
    opcaoInicial.textContent = "Selecione o RTG";

    equipamentoMovimentacao.appendChild(
        opcaoInicial
    );

    equipamentos.forEach(function (equipamento) {
        const opcao =
            document.createElement("option");

        opcao.value = equipamento.nome;

        opcao.textContent =
            equipamento.nome +
            " | TAG " +
            equipamento.tag;

        equipamentoMovimentacao.appendChild(opcao);
    });

    equipamentoMovimentacao.value = valorAtual;
}

function atualizarMotorAtualFormulario() {
    const nomeEquipamento =
        equipamentoMovimentacao.value;

    const motor =
        obterMotorDoEquipamento(nomeEquipamento);

    if (motor) {
        motorAtualFormulario.value = motor.numero;
    } else {
        motorAtualFormulario.value =
            "Nenhum motor cadastrado";
    }
}

equipamentoMovimentacao.addEventListener(
    "change",
    atualizarMotorAtualFormulario
);

function mostrarMensagemFormulario(
    mensagem,
    tipo
) {
    mensagemFormulario.textContent = mensagem;
    mensagemFormulario.className =
        "mensagem-formulario " + tipo;
}

function limparMensagemFormulario() {
    mensagemFormulario.textContent = "";
    mensagemFormulario.className =
        "mensagem-formulario";
}

function limparFormulario() {
    formularioMovimentacao.reset();

    tipoMovimentacao.value = "Troca";
    situacaoMovimentacao.value = "A revisar";

    motorAtualFormulario.value =
        "Nenhum motor cadastrado";

    dataMovimentacao.value =
        new Date().toISOString().split("T")[0];

    limparMensagemFormulario();
}

botaoLimparFormulario.addEventListener(
    "click",
    limparFormulario
);

botaoMovimentarModal.addEventListener(
    "click",
    function () {
        fecharDetalhes();
        abrirTela("movimentar");

        equipamentoMovimentacao.value =
            equipamentoAberto;

        atualizarMotorAtualFormulario();
    }
);

formularioMovimentacao.addEventListener(
    "submit",
    function (evento) {
        evento.preventDefault();
        limparMensagemFormulario();

        const nomeEquipamento =
            equipamentoMovimentacao.value;

        const tipo = tipoMovimentacao.value;

        const motorAnterior =
            obterMotorDoEquipamento(nomeEquipamento);

        const numeroMotorAnterior =
            motorAnterior ? motorAnterior.numero : "";

        const numeroMotorNovo =
            motorInstalado.value
                .trim()
                .toUpperCase();

        if (!nomeEquipamento) {
            mostrarMensagemFormulario(
                "Selecione um equipamento.",
                "erro"
            );
            return;
        }

        if (
            tipo !== "Remoção" &&
            numeroMotorNovo === ""
        ) {
            mostrarMensagemFormulario(
                "Informe o número do motor instalado.",
                "erro"
            );
            return;
        }

        if (
            tipo === "Remoção" &&
            !motorAnterior
        ) {
            mostrarMensagemFormulario(
                "Este equipamento não possui motor cadastrado para remoção.",
                "erro"
            );
            return;
        }

        if (
            motorAnterior &&
            numeroMotorNovo === motorAnterior.numero &&
            tipo !== "Remoção"
        ) {
            mostrarMensagemFormulario(
                "O motor informado já está registrado neste equipamento.",
                "erro"
            );
            return;
        }

        if (numeroMotorNovo !== "") {
            const motorEmOutroEquipamento =
                motores.find(function (motor) {
                    return (
                        motor.numero === numeroMotorNovo &&
                        motor.equipamento !== nomeEquipamento
                    );
                });

            if (motorEmOutroEquipamento) {
                mostrarMensagemFormulario(
                    "Este motor já está cadastrado no " +
                    motorEmOutroEquipamento.equipamento +
                    ". Registre primeiro a remoção ou transferência.",
                    "erro"
                );
                return;
            }
        }

        const novaMovimentacao = {
            id: Date.now(),
            data: dataMovimentacao.value,
            tipo: tipo,
            equipamento: nomeEquipamento,
            motorRetirado: numeroMotorAnterior,
            motorInstalado:
                tipo === "Remoção"
                    ? ""
                    : numeroMotorNovo,
            om:
                ordemManutencaoFormulario.value.trim(),
            horimetro:
                horimetroMovimentacao.value.trim(),
            situacao: situacaoMovimentacao.value,
            motivo: motivoMovimentacao.value.trim(),
            origem: "Registro manual"
        };

        movimentacoes.unshift(novaMovimentacao);

        motores = motores.filter(function (motor) {
            return motor.equipamento !== nomeEquipamento;
        });

        if (tipo !== "Remoção") {
            motores.push({
                numero: numeroMotorNovo,
                equipamento: nomeEquipamento,
                data: dataMovimentacao.value,
                om:
                    ordemManutencaoFormulario.value.trim(),
                situacao:
                    situacaoMovimentacao.value,
                horimetro:
                    horimetroMovimentacao.value.trim(),
                origem: "Registro manual",
                observacao:
                    motivoMovimentacao.value.trim()
            });
        }

        salvarDados(CHAVE_MOTORES, motores);

        salvarDados(
            CHAVE_MOVIMENTACOES,
            movimentacoes
        );

        mostrarMensagemFormulario(
            "Movimentação registrada com sucesso.",
            "sucesso"
        );

        motorInstalado.value = "";
        ordemManutencaoFormulario.value = "";
        horimetroMovimentacao.value = "";
        motivoMovimentacao.value = "";

        atualizarMotorAtualFormulario();
        atualizarTudo();
    }
);


/* ==================================================
   HISTÓRICO
================================================== */

function mostrarHistorico() {
    const termo = pesquisaHistorico.value
        .trim()
        .toLowerCase();

    const situacao = filtroSituacao.value;

    const resultado = movimentacoes.filter(
        function (movimentacao) {
            const texto =
                movimentacao.equipamento +
                " " +
                movimentacao.motorRetirado +
                " " +
                movimentacao.motorInstalado +
                " " +
                movimentacao.om;

            const correspondePesquisa =
                texto.toLowerCase().includes(termo);

            const correspondeSituacao =
                situacao === "" ||
                movimentacao.situacao === situacao;

            return (
                correspondePesquisa &&
                correspondeSituacao
            );
        }
    );

    corpoHistorico.innerHTML = "";

    if (resultado.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 6;
        celula.textContent =
            "Nenhuma movimentação encontrada.";

        linha.appendChild(celula);
        corpoHistorico.appendChild(linha);
        return;
    }

    resultado.forEach(function (movimentacao) {
        const linha = document.createElement("tr");

        const valores = [
            formatarData(movimentacao.data),
            movimentacao.equipamento,
            movimentacao.motorRetirado || "-",
            movimentacao.motorInstalado || "-",
            movimentacao.om || "-"
        ];

        valores.forEach(function (valor) {
            const celula =
                document.createElement("td");

            celula.textContent = valor;
            linha.appendChild(celula);
        });

        const celulaSituacao =
            document.createElement("td");

        const etiqueta =
            document.createElement("span");

        etiqueta.className = "etiqueta";

        if (
            movimentacao.situacao === "Confirmado"
        ) {
            etiqueta.classList.add(
                "etiqueta-confirmado"
            );
        } else {
            etiqueta.classList.add(
                "etiqueta-revisar"
            );
        }

        etiqueta.textContent =
            movimentacao.situacao;

        celulaSituacao.appendChild(etiqueta);
        linha.appendChild(celulaSituacao);

        corpoHistorico.appendChild(linha);
    });
}

pesquisaHistorico.addEventListener(
    "input",
    mostrarHistorico
);

filtroSituacao.addEventListener(
    "change",
    mostrarHistorico
);


/* ==================================================
   INDICADORES
================================================== */

function atualizarIndicadores() {
    document.getElementById("totalRtg").textContent =
        equipamentos.length;

    document.getElementById(
        "totalMotores"
    ).textContent = motores.length;

    const quantidadeARevisar = motores.filter(
        function (motor) {
            return motor.situacao === "A revisar";
        }
    ).length;

    document.getElementById(
        "totalRevisar"
    ).textContent = quantidadeARevisar;

    document.getElementById(
        "totalMovimentacoes"
    ).textContent = movimentacoes.length;
}


/* ==================================================
   CARGA INICIAL DA PLANILHA
================================================== */

const botaoCargaInicial =
    document.getElementById("botaoCargaInicial");

const mensagemCargaInicial =
    document.getElementById(
        "mensagemCargaInicial"
    );

function mostrarMensagemCarga(mensagem, tipo) {
    mensagemCargaInicial.textContent = mensagem;
    mensagemCargaInicial.className =
        "mensagem-formulario " + tipo;
}

function atualizarBotaoCargaInicial() {
    const foiRealizada =
        localStorage.getItem(CHAVE_CARGA_INICIAL)
        === "sim";

    if (foiRealizada || motores.length > 0) {
        botaoCargaInicial.textContent =
            "Carga inicial já realizada";

        botaoCargaInicial.disabled = true;

        botaoCargaInicial.style.opacity = "0.6";
        botaoCargaInicial.style.cursor = "not-allowed";
    } else {
        botaoCargaInicial.textContent =
            "Carregar motores da planilha";

        botaoCargaInicial.disabled = false;

        botaoCargaInicial.style.opacity = "1";
        botaoCargaInicial.style.cursor = "pointer";
    }
}

botaoCargaInicial.addEventListener(
    "click",
    function () {
        if (motores.length > 0) {
            mostrarMensagemCarga(
                "A carga não pode ser executada porque já existem motores cadastrados. Exporte um backup e apague os dados locais antes de efetuar uma nova carga.",
                "erro"
            );
            return;
        }

        const confirmar = window.confirm(
            "Serão carregados os motores atuais da planilha. Todos entrarão como A revisar e nenhuma movimentação será criada. Deseja continuar?"
        );

        if (!confirmar) {
            return;
        }

        motores = motoresCargaInicial.map(
            function (motor) {
                return {
                    numero: motor.numero,
                    equipamento: motor.equipamento,
                    data: motor.data,
                    om: motor.om,
                    horimetro: motor.horimetro,
                    situacao: motor.situacao,
                    origem: motor.origem,
                    observacao: motor.observacao
                };
            }
        );

        salvarDados(CHAVE_MOTORES, motores);

        localStorage.setItem(
            CHAVE_CARGA_INICIAL,
            "sim"
        );

        atualizarTudo();

        mostrarMensagemCarga(
            motores.length +
            " motores foram carregados. O RTG-02 permaneceu sem motor cadastrado. Todos os registros foram marcados como A revisar.",
            "sucesso"
        );

        atualizarBotaoCargaInicial();
    }
);


/* ==================================================
   BACKUP
================================================== */

const botaoExportarBackup =
    document.getElementById("botaoExportarBackup");

const arquivoBackup =
    document.getElementById("arquivoBackup");

const botaoApagarDados =
    document.getElementById("botaoApagarDados");

botaoExportarBackup.addEventListener(
    "click",
    function () {
        const backup = {
            versao: 2,
            exportadoEm:
                new Date().toISOString(),
            cargaInicialRealizada:
                localStorage.getItem(
                    CHAVE_CARGA_INICIAL
                ) === "sim",
            motores: motores,
            movimentacoes: movimentacoes
        };

        const conteudo = JSON.stringify(
            backup,
            null,
            2
        );

        const arquivo = new Blob(
            [conteudo],
            { type: "application/json" }
        );

        const endereco =
            URL.createObjectURL(arquivo);

        const link =
            document.createElement("a");

        link.href = endereco;

        link.download =
            "backup-portal-rtg-" +
            new Date()
                .toISOString()
                .split("T")[0] +
            ".json";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(endereco);
    }
);

arquivoBackup.addEventListener(
    "change",
    function (evento) {
        const arquivo =
            evento.target.files[0];

        if (!arquivo) {
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function () {
            try {
                const backup =
                    JSON.parse(leitor.result);

                if (
                    !Array.isArray(backup.motores) ||
                    !Array.isArray(
                        backup.movimentacoes
                    )
                ) {
                    throw new Error(
                        "Estrutura inválida"
                    );
                }

                const confirmar = window.confirm(
                    "A importação substituirá os dados atuais. Deseja continuar?"
                );

                if (!confirmar) {
                    arquivoBackup.value = "";
                    return;
                }

                motores = backup.motores;
                movimentacoes =
                    backup.movimentacoes;

                salvarDados(
                    CHAVE_MOTORES,
                    motores
                );

                salvarDados(
                    CHAVE_MOVIMENTACOES,
                    movimentacoes
                );

                if (
                    backup.cargaInicialRealizada ||
                    motores.length > 0
                ) {
                    localStorage.setItem(
                        CHAVE_CARGA_INICIAL,
                        "sim"
                    );
                } else {
                    localStorage.removeItem(
                        CHAVE_CARGA_INICIAL
                    );
                }

                atualizarTudo();

                window.alert(
                    "Backup importado com sucesso."
                );
            } catch (erro) {
                window.alert(
                    "O arquivo selecionado não é um backup válido do Portal RTG."
                );
            }

            arquivoBackup.value = "";
        };

        leitor.readAsText(arquivo);
    }
);

botaoApagarDados.addEventListener(
    "click",
    function () {
        const confirmar = window.confirm(
            "Esta ação apagará todos os motores e movimentações deste navegador. Exporte um backup antes de continuar. Deseja realmente apagar?"
        );

        if (!confirmar) {
            return;
        }

        motores = [];
        movimentacoes = [];

        localStorage.removeItem(CHAVE_MOTORES);
        localStorage.removeItem(
            CHAVE_MOVIMENTACOES
        );
        localStorage.removeItem(
            CHAVE_CARGA_INICIAL
        );

        mensagemCargaInicial.textContent = "";
        mensagemCargaInicial.className =
            "mensagem-formulario";

        atualizarTudo();

        window.alert(
            "Os dados locais foram apagados."
        );
    }
);


/* ==================================================
   ATUALIZAÇÃO GERAL
================================================== */

function atualizarTudo() {
    mostrarEquipamentos(equipamentos);
    mostrarCadastroEquipamentos();
    mostrarHistorico();
    atualizarIndicadores();
    atualizarBotaoCargaInicial();
}


/* ==================================================
   INICIALIZAÇÃO
================================================== */

preencherListaRtg();

dataMovimentacao.value =
    new Date().toISOString().split("T")[0];

atualizarTudo();
