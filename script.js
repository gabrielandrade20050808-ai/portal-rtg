/* ==================================================
   EQUIPAMENTOS INICIAIS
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
   CHAVES DO ARMAZENAMENTO LOCAL
================================================== */

const CHAVE_MOTORES = "portalRtg_motores";
const CHAVE_MOVIMENTACOES = "portalRtg_movimentacoes";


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
        console.error("Erro ao ler os dados:", erro);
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

function criarTexto(elemento, texto) {
    elemento.textContent = texto;
    return elemento;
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
    criarTexto(titulo, equipamento.nome);

    const fabricante = document.createElement("p");
    criarTexto(
        fabricante,
        "Fabricante: " + equipamento.fabricante
    );

    const tag = document.createElement("p");
    criarTexto(tag, "TAG: " + equipamento.tag);

    const motorTexto = document.createElement("strong");
    motorTexto.className = "motor-cartao";

    if (motor) {
        criarTexto(
            motorTexto,
            "Motor atual: " + motor.numero
        );
    } else {
        criarTexto(
            motorTexto,
            "Motor atual: Não cadastrado"
        );
    }

    const status = document.createElement("span");
    status.className = "status";

    if (!motor) {
        status.classList.add("status-sem-motor");
        criarTexto(status, "Sem motor cadastrado");
    } else if (motor.situacao === "Confirmado") {
        status.classList.add("status-confirmado");
        criarTexto(status, "Confirmado");
    } else {
        status.classList.add("status-revisar");
        criarTexto(status, "A revisar");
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
        situacaoMotorModal.textContent = motor.situacao;
        ultimaMovimentacaoModal.textContent =
            formatarData(motor.data);
        ordemManutencaoModal.textContent =
            motor.om || "Não informada";
    } else {
        motorAtualModal.textContent = "Não cadastrado";
        situacaoMotorModal.textContent = "Sem dados";
        ultimaMovimentacaoModal.textContent = "Sem dados";
        ordemManutencaoModal.textContent = "Sem dados";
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
    document.getElementById(
        "botaoLimparFormulario"
    );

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
        const opcao = document.createElement("option");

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
            motivo: motivoMovimentacao.value.trim()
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
                    horimetroMovimentacao.value.trim()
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
            const celula = document.createElement("td");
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
            versao: 1,
            exportadoEm:
                new Date().toISOString(),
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
}


/* ==================================================
   INICIALIZAÇÃO
================================================== */

preencherListaRtg();

dataMovimentacao.value =
    new Date().toISOString().split("T")[0];

atualizarTudo();
