/* ==================================================
   PORTAL DE CONFIABILIDADE RTG
   VERSÃO 6 - REVISÃO DE MOTORES
================================================== */


/* ==================================================
   EQUIPAMENTOS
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
   CARGA INICIAL
================================================== */

const motoresIniciais = [
    ["01", "CRG14018", "2023-04-14", "158909"],
    ["03", "25439099", "2023-12-04", ""],
    ["04", "CRH14018", "2025-08-29", "279539"],
    ["05", "30369667", "2024-04-25", "205278"],
    ["06", "30372925", "2023-07-31", ""],
    ["08", "80401836", "2023-05-22", ""],
    ["09", "80396976", "2023-06-26", ""],
    ["10", "80536962", "2025-01-03", ""],
    ["11", "79303787", "2025-08-04", "275861"],
    ["12", "79303790", "2023-12-14", "187805"],
    ["13", "79453828", "2025-12-06", ""],
    ["14", "80699456", "2026-05-04", "319669"],
    ["15", "79608931", "2022-09-27", ""],
    ["16", "80536966", "2024-04-26", ""],
    ["17", "80699454", "2026-08-28", "331939"],
    ["18", "80715861", "2026-01-27", "249226"],
    ["19", "79749484", "2022-09-26", "135401"],
    ["20", "79701414", "2021-02-19", "73499"],
    ["21", "79701421", "2023-11-30", "181263"],
    ["22", "79727097", "2024-11-08", "234015"],
    ["23", "79701420", "2022-12-15", "144727"],
    ["24", "79701419", "2023-11-27", "184859"],
    ["25", "79479511", "2026-04-08", "316920"],
    ["26", "79479509", "2026-03-20", "312962"],
    ["27", "79479504", "2025-12-06", ""],
    ["28", "79303791", "2022-12-22", "145336"],
    ["29", "79479508", "2021-04-16", "78173"],
    ["30", "79701416", "2022-08-01", "129408"],
    ["31", "37289669", "2024-01-22", "192811"],
    ["32", "37289666", "2024-01-22", "192812"],
    ["33", "37289668", "2024-01-22", "192813"],
    ["34", "37289671", "2024-01-22", "192814"],
    ["35", "37289664", "2024-01-22", "192815"],
    ["36", "37289736", "2024-01-22", "192816"],
    ["37", "37289680", "2024-01-22", "192817"],
    ["38", "37289670", "2024-01-22", "192818"],
    ["39", "37289684", "2024-01-22", "192819"],
    ["40", "37289667", "2024-01-22", "192820"],
    ["41", "37289665", "2024-01-22", "192821"]
].map(function (registro) {
    return {
        equipamento: "RTG-" + registro[0],
        numero: registro[1],
        data: registro[2],
        om: registro[3],
        situacao: "A revisar",
        origem: "Carga inicial"
    };
});


/* ==================================================
   ARMAZENAMENTO LOCAL
================================================== */

const CHAVE_MOTORES = "portalRtg_motores";
const CHAVE_HISTORICO = "portalRtg_historico";
const CHAVE_MOVIMENTACOES = "portalRtg_movimentacoes";
const CHAVE_REVISOES = "portalRtg_revisoes";


function lerDados(chave) {
    try {
        const dados = JSON.parse(
            localStorage.getItem(chave) || "[]"
        );

        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        console.error("Erro ao ler dados:", erro);
        return [];
    }
}


function salvarDados(chave, dados) {
    localStorage.setItem(
        chave,
        JSON.stringify(dados)
    );
}


let motores = lerDados(CHAVE_MOTORES);
let historico = lerDados(CHAVE_HISTORICO);
let movimentacoes = lerDados(CHAVE_MOVIMENTACOES);
let revisoes = lerDados(CHAVE_REVISOES);

let equipamentoAberto = "";


function elemento(id) {
    return document.getElementById(id);
}


/* ==================================================
   NAVEGAÇÃO
================================================== */

const telas = {
    painel: elemento("telaPainel"),
    historico: elemento("telaHistorico"),
    equipamentos: elemento("telaEquipamentos"),
    movimentar: elemento("telaMovimentar"),
    dados: elemento("telaDados")
};


const botoesMenu = {
    painel: elemento("botaoPainel"),
    historico: elemento("botaoHistorico"),
    equipamentos: elemento("botaoEquipamentos"),
    movimentar: elemento("botaoMovimentar"),
    dados: elemento("botaoDados")
};


function abrirTela(nome) {
    Object.keys(telas).forEach(function (chave) {
        telas[chave].classList.remove("ativa");
        botoesMenu[chave].classList.remove("ativo");
    });

    telas[nome].classList.add("ativa");
    botoesMenu[nome].classList.add("ativo");

    if (nome === "historico") {
        mostrarHistorico();
    }

    if (nome === "equipamentos") {
        mostrarEquipamentos(
            equipamentos,
            elemento("listaCadastroEquipamentos")
        );
    }

    window.scrollTo(0, 0);
}


Object.keys(botoesMenu).forEach(function (nome) {
    botoesMenu[nome].addEventListener(
        "click",
        function () {
            abrirTela(nome);
        }
    );
});


/* ==================================================
   FUNÇÕES AUXILIARES
================================================== */

function obterMotorAtual(equipamento) {
    return motores.find(function (motor) {
        return motor.equipamento === equipamento;
    });
}


function formatarData(data) {
    if (!data || data === "0" || data === "-") {
        return "-";
    }

    const partes = data.split("-");

    if (partes.length === 3) {
        return (
            partes[2] + "/" +
            partes[1] + "/" +
            partes[0]
        );
    }

    return data;
}


function contarPassagens(equipamento) {
    const antigas = historico.filter(function (registro) {
        return registro.equipamento === equipamento;
    }).length;

    const novas = movimentacoes.filter(function (registro) {
        return registro.equipamento === equipamento;
    }).length;

    return antigas + novas;
}


function mostrarMensagem(id, texto, tipo) {
    const campo = elemento(id);

    campo.textContent = texto;
    campo.className = "mensagem-formulario " + tipo;
}


/* ==================================================
   CARTÕES DOS EQUIPAMENTOS
================================================== */

function criarCartaoEquipamento(equipamento) {
    const motor = obterMotorAtual(equipamento.nome);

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

    motorTexto.textContent = motor
        ? "Motor atual: " + motor.numero
        : "Motor atual: Não cadastrado";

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

    const passagens = document.createElement("p");
    passagens.textContent =
        contarPassagens(equipamento.nome) +
        " registro(s) histórico(s)";

    cartao.appendChild(titulo);
    cartao.appendChild(fabricante);
    cartao.appendChild(tag);
    cartao.appendChild(motorTexto);
    cartao.appendChild(status);
    cartao.appendChild(passagens);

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


function mostrarEquipamentos(lista, destino) {
    const alvo = destino || elemento("listaEquipamentos");

    alvo.innerHTML = "";

    if (lista.length === 0) {
        alvo.textContent = "Nenhum equipamento encontrado.";
        return;
    }

    lista.forEach(function (equipamento) {
        alvo.appendChild(criarCartaoEquipamento(equipamento));
    });
}


elemento("campoPesquisa").addEventListener(
    "input",
    function (evento) {
        const termo = evento.target.value.toLowerCase();

        const filtrados = equipamentos.filter(
            function (equipamento) {
                const motor = obterMotorAtual(equipamento.nome);

                const texto = [
                    equipamento.nome,
                    equipamento.fabricante,
                    equipamento.tag,
                    motor ? motor.numero : ""
                ].join(" ").toLowerCase();

                return texto.includes(termo);
            }
        );

        mostrarEquipamentos(filtrados);
    }
);


/* ==================================================
   JANELA DE DETALHES
================================================== */

function abrirDetalhes(equipamento) {
    equipamentoAberto = equipamento.nome;

    const motor = obterMotorAtual(equipamento.nome);

    elemento("tituloModal").textContent = equipamento.nome;

    elemento("subtituloModal").textContent =
        equipamento.fabricante + " | TAG " + equipamento.tag;

    elemento("motorAtual").textContent =
        motor ? motor.numero : "Não cadastrado";

    elemento("situacaoMotor").textContent =
        motor ? motor.situacao : "Sem dados";

    elemento("ultimaMovimentacao").textContent =
        motor ? formatarData(motor.data) : "Sem dados";

    elemento("ordemManutencao").textContent =
        motor && motor.om ? motor.om : "Sem dados";

    elemento("quantidadePassagens").textContent =
        contarPassagens(equipamento.nome);

    elemento("quantidadeAlertas").textContent =
        historico.filter(function (registro) {
            return (
                registro.equipamento === equipamento.nome &&
                registro.situacao === "Alerta"
            );
        }).length;

    elemento("formularioCorrecao").hidden = true;

    elemento("mensagemRevisao").className =
        "mensagem-formulario";

    elemento("mensagemRevisao").textContent = "";

    elemento("botaoConfirmarMotor").disabled =
        !motor || motor.situacao === "Confirmado";

    elemento("botaoCorrigirMotor").disabled = !motor;

    elemento("fundoModal").classList.add("aberto");

    elemento("fundoModal").setAttribute(
        "aria-hidden",
        "false"
    );
}


function fecharDetalhes() {
    elemento("fundoModal").classList.remove("aberto");

    elemento("fundoModal").setAttribute(
        "aria-hidden",
        "true"
    );

    elemento("formularioCorrecao").hidden = true;
}


elemento("botaoFecharModal").addEventListener(
    "click",
    fecharDetalhes
);


elemento("fundoModal").addEventListener(
    "click",
    function (evento) {
        if (evento.target === elemento("fundoModal")) {
            fecharDetalhes();
        }
    }
);


document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        fecharDetalhes();
    }
);


elemento("botaoVerHistoricoModal").addEventListener(
    "click",
    function () {
        fecharDetalhes();

        elemento("pesquisaHistorico").value =
            equipamentoAberto;

        abrirTela("historico");
    }
);


elemento("botaoMovimentarModal").addEventListener(
    "click",
    function () {
        fecharDetalhes();

        abrirTela("movimentar");

        elemento("equipamentoMovimentacao").value =
            equipamentoAberto;

        atualizarMotorFormulario();
    }
);


/* ==================================================
   CONFIRMAR MOTOR ATUAL
================================================== */

elemento("botaoConfirmarMotor").addEventListener(
    "click",
    function () {
        const motor = obterMotorAtual(equipamentoAberto);

        if (!motor) {
            return;
        }

        if (motor.situacao === "Confirmado") {
            return;
        }

        const confirmar = window.confirm(
            "Você conferiu que o motor " +
            motor.numero +
            " está atualmente instalado no " +
            equipamentoAberto +
            "?"
        );

        if (!confirmar) {
            return;
        }

        const dataConfirmacao = new Date().toISOString();

        revisoes.push({
            id: Date.now(),
            tipo: "Confirmação",
            equipamento: equipamentoAberto,
            motorAnterior: motor.numero,
            motorNovo: motor.numero,
            situacaoAnterior: motor.situacao,
            situacaoNova: "Confirmado",
            data: dataConfirmacao,
            motivo: "Motor atual conferido"
        });

        motor.situacao = "Confirmado";
        motor.confirmadoEm = dataConfirmacao;

        salvarDados(CHAVE_MOTORES, motores);
        salvarDados(CHAVE_REVISOES, revisoes);

        atualizarTudo();

        const equipamento = equipamentos.find(
            function (item) {
                return item.nome === equipamentoAberto;
            }
        );

        abrirDetalhes(equipamento);

        mostrarMensagem(
            "mensagemRevisao",
            "Motor confirmado com sucesso!",
            "sucesso"
        );
    }
);


/* ==================================================
   ABRIR FORMULÁRIO DE CORREÇÃO
================================================== */

elemento("botaoCorrigirMotor").addEventListener(
    "click",
    function () {
        const motor = obterMotorAtual(equipamentoAberto);

        if (!motor) {
            return;
        }

        elemento("correcaoNumeroMotor").value =
            motor.numero;

        elemento("correcaoDataInstalacao").value =
            motor.data || "";

        elemento("correcaoOM").value =
            motor.om || "";

        elemento("correcaoSituacao").value =
            motor.situacao === "Confirmado"
                ? "Confirmado"
                : "A revisar";

        elemento("correcaoMotivo").value = "";

        elemento("formularioCorrecao").hidden = false;

        elemento("correcaoNumeroMotor").focus();
    }
);


elemento("botaoCancelarCorrecao").addEventListener(
    "click",
    function () {
        elemento("formularioCorrecao").hidden = true;
    }
);


/* ==================================================
   SALVAR CORREÇÃO CADASTRAL
================================================== */

elemento("formularioCorrecao").addEventListener(
    "submit",
    function (evento) {
        evento.preventDefault();

        const motor = obterMotorAtual(equipamentoAberto);

        if (!motor) {
            return;
        }

        const numeroNovo = elemento("correcaoNumeroMotor")
            .value.trim().toUpperCase();

        const dataNova = elemento("correcaoDataInstalacao").value;

        const omNova = elemento("correcaoOM").value.trim();

        const situacaoNova = elemento("correcaoSituacao").value;

        const motivo = elemento("correcaoMotivo").value.trim();

        if (!numeroNovo || !motivo) {
            mostrarMensagem(
                "mensagemRevisao",
                "Informe o número do motor e o motivo da correção.",
                "erro"
            );

            return;
        }

        const duplicado = motores.some(function (outro) {
            return (
                outro !== motor &&
                outro.numero.toUpperCase() === numeroNovo
            );
        });

        if (duplicado) {
            mostrarMensagem(
                "mensagemRevisao",
                "Este motor já está cadastrado em outro RTG.",
                "erro"
            );

            return;
        }

        const anterior = {
            numero: motor.numero,
            data: motor.data,
            om: motor.om,
            situacao: motor.situacao
        };

        const mudou =
            anterior.numero !== numeroNovo ||
            anterior.data !== dataNova ||
            anterior.om !== omNova ||
            anterior.situacao !== situacaoNova;

        if (!mudou) {
            mostrarMensagem(
                "mensagemRevisao",
                "Nenhuma informação foi alterada.",
                "erro"
            );

            return;
        }

        const confirmar = window.confirm(
            "Salvar a correção cadastral do " +
            equipamentoAberto +
            "? Esta operação não será registrada como troca física."
        );

        if (!confirmar) {
            return;
        }

        motor.numero = numeroNovo;
        motor.data = dataNova;
        motor.om = omNova;
        motor.situacao = situacaoNova;

        if (situacaoNova === "Confirmado") {
            motor.confirmadoEm = new Date().toISOString();
        } else {
            delete motor.confirmadoEm;
        }

        revisoes.push({
            id: Date.now(),
            tipo: "Correção cadastral",
            equipamento: equipamentoAberto,
            anterior: anterior,
            novo: {
                numero: numeroNovo,
                data: dataNova,
                om: omNova,
                situacao: situacaoNova
            },
            motivo: motivo,
            data: new Date().toISOString()
        });

        salvarDados(CHAVE_MOTORES, motores);
        salvarDados(CHAVE_REVISOES, revisoes);

        atualizarTudo();

        const equipamento = equipamentos.find(
            function (item) {
                return item.nome === equipamentoAberto;
            }
        );

        abrirDetalhes(equipamento);

        mostrarMensagem(
            "mensagemRevisao",
            "Cadastro corrigido com sucesso. Nenhuma movimentação foi criada.",
            "sucesso"
        );
    }
);


/* ==================================================
   HISTÓRICO UNIFICADO
================================================== */

function obterHistoricoUnificado() {
    const registros = [...historico];

    movimentacoes.forEach(function (movimentacao) {
        if (movimentacao.motorRetirado) {
            registros.push({
                equipamento: movimentacao.equipamento,
                motor: movimentacao.motorRetirado,
                entrada: "",
                saida: movimentacao.data,
                om: movimentacao.om,
                horas: movimentacao.horimetro,
                origem: "Portal",
                situacao: movimentacao.situacao,
                observacao: movimentacao.observacao
            });
        }

        if (movimentacao.motorInstalado) {
            registros.push({
                equipamento: movimentacao.equipamento,
                motor: movimentacao.motorInstalado,
                entrada: movimentacao.data,
                saida: "",
                om: movimentacao.om,
                horas: movimentacao.horimetro,
                origem: "Portal",
                situacao: movimentacao.situacao,
                observacao: movimentacao.observacao
            });
        }
    });

    return registros;
}


function mostrarHistorico() {
    const termo = elemento("pesquisaHistorico")
        .value.toLowerCase();

    const origem = elemento("filtroOrigem").value;

    const situacao = elemento("filtroSituacao").value;

    const registros = obterHistoricoUnificado().filter(
        function (registro) {
            const texto = [
                registro.equipamento,
                registro.motor,
                registro.om,
                registro.observacao
            ].join(" ").toLowerCase();

            return (
                texto.includes(termo) &&
                (!origem || registro.origem === origem) &&
                (!situacao || registro.situacao === situacao)
            );
        }
    );

    const corpo = elemento("corpoHistorico");

    corpo.innerHTML = "";

    if (registros.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 8;
        celula.textContent = "Nenhum registro encontrado.";

        linha.appendChild(celula);
        corpo.appendChild(linha);

        return;
    }

    registros.forEach(function (registro) {
        const linha = document.createElement("tr");

        const valores = [
            registro.equipamento,
            registro.motor,
            formatarData(registro.entrada),
            formatarData(registro.saida),
            registro.om || "-",
            registro.horas || "-",
            registro.origem
        ];

        valores.forEach(function (valor) {
            const celula = document.createElement("td");

            celula.textContent = valor;

            linha.appendChild(celula);
        });

        const celulaSituacao = document.createElement("td");
        const etiqueta = document.createElement("span");

        etiqueta.className = "etiqueta";
        etiqueta.textContent = registro.situacao;

        if (registro.situacao === "Confirmado") {
            etiqueta.classList.add("etiqueta-confirmado");
        } else if (registro.situacao === "Alerta") {
            etiqueta.classList.add("etiqueta-alerta");
        } else {
            etiqueta.classList.add("etiqueta-revisar");
        }

        celulaSituacao.appendChild(etiqueta);
        linha.appendChild(celulaSituacao);
        corpo.appendChild(linha);
    });
}


[
    "pesquisaHistorico",
    "filtroOrigem",
    "filtroSituacao"
].forEach(function (id) {
    elemento(id).addEventListener("input", mostrarHistorico);
});


/* ==================================================
   FORMULÁRIO DE MOVIMENTAÇÃO
================================================== */

function preencherListaRtg() {
    const campo = elemento("equipamentoMovimentacao");

    campo.innerHTML = '<option value="">Selecione</option>';

    equipamentos.forEach(function (equipamento) {
        const opcao = document.createElement("option");

        opcao.value = equipamento.nome;
        opcao.textContent =
            equipamento.nome + " | TAG " + equipamento.tag;

        campo.appendChild(opcao);
    });
}


function atualizarMotorFormulario() {
    const equipamento = elemento("equipamentoMovimentacao").value;

    const motor = obterMotorAtual(equipamento);

    elemento("motorAtualFormulario").value =
        motor ? motor.numero : "Nenhum motor cadastrado";
}


elemento("equipamentoMovimentacao").addEventListener(
    "change",
    atualizarMotorFormulario
);


elemento("botaoLimparFormulario").addEventListener(
    "click",
    function () {
        elemento("formularioMovimentacao").reset();

        elemento("dataMovimentacao").value =
            new Date().toISOString().slice(0, 10);

        atualizarMotorFormulario();
    }
);


elemento("formularioMovimentacao").addEventListener(
    "submit",
    function (evento) {
        evento.preventDefault();

        const equipamento =
            elemento("equipamentoMovimentacao").value;

        const tipo = elemento("tipoMovimentacao").value;

        const motorAnterior = obterMotorAtual(equipamento);

        const motorNovo = elemento("motorInstalado")
            .value.trim().toUpperCase();

        const data = elemento("dataMovimentacao").value;

        const om = elemento("ordemManutencaoFormulario")
            .value.trim();

        const horimetro = elemento("horimetroMovimentacao")
            .value.trim();

        const situacao = elemento("situacaoMovimentacao").value;

        const observacao = elemento("motivoMovimentacao")
            .value.trim();

        if (!equipamento) {
            mostrarMensagem(
                "mensagemFormulario",
                "Selecione o equipamento.",
                "erro"
            );
            return;
        }

        if (tipo !== "Remoção" && !motorNovo) {
            mostrarMensagem(
                "mensagemFormulario",
                "Informe o motor instalado.",
                "erro"
            );
            return;
        }

        if (tipo === "Remoção" && !motorAnterior) {
            mostrarMensagem(
                "mensagemFormulario",
                "Não existe motor cadastrado para remover.",
                "erro"
            );
            return;
        }

        if (
            motorAnterior &&
            tipo !== "Remoção" &&
            motorAnterior.numero === motorNovo
        ) {
            mostrarMensagem(
                "mensagemFormulario",
                "Este motor já está instalado no equipamento.",
                "erro"
            );
            return;
        }

        if (
            motorNovo &&
            motores.some(function (motor) {
                return (
                    motor.numero === motorNovo &&
                    motor.equipamento !== equipamento
                );
            })
        ) {
            mostrarMensagem(
                "mensagemFormulario",
                "Este motor já está ativo em outro RTG.",
                "erro"
            );
            return;
        }

        movimentacoes.unshift({
            id: Date.now(),
            equipamento: equipamento,
            tipo: tipo,
            data: data,
            motorRetirado: motorAnterior
                ? motorAnterior.numero
                : "",
            motorInstalado: tipo === "Remoção"
                ? ""
                : motorNovo,
            om: om,
            horimetro: horimetro,
            situacao: situacao,
            observacao: observacao
        });

        motores = motores.filter(function (motor) {
            return motor.equipamento !== equipamento;
        });

        if (tipo !== "Remoção") {
            motores.push({
                equipamento: equipamento,
                numero: motorNovo,
                data: data,
                om: om,
                situacao: situacao,
                origem: "Portal"
            });
        }

        salvarDados(CHAVE_MOTORES, motores);
        salvarDados(CHAVE_MOVIMENTACOES, movimentacoes);

        atualizarTudo();
        atualizarMotorFormulario();

        mostrarMensagem(
            "mensagemFormulario",
            "Movimentação registrada com sucesso.",
            "sucesso"
        );
    }
);


/* ==================================================
   IMPORTAÇÃO CSV ENGINE LOG
================================================== */

function interpretarCSV(texto) {
    const linhas = texto
        .replace(/^\uFEFF/, "")
        .split(/\r?\n/)
        .filter(function (linha) {
            return linha.trim() !== "";
        });

    if (!linhas.length) {
        return [];
    }

    const separador =
        (linhas[0].match(/;/g) || []).length >=
        (linhas[0].match(/,/g) || []).length
            ? ";"
            : ",";

    return linhas.map(function (linha) {
        const campos = [];
        let campo = "";
        let aspas = false;

        for (let i = 0; i < linha.length; i++) {
            const caractere = linha[i];

            if (caractere === '"') {
                if (aspas && linha[i + 1] === '"') {
                    campo += '"';
                    i++;
                } else {
                    aspas = !aspas;
                }
            } else if (caractere === separador && !aspas) {
                campos.push(campo.trim());
                campo = "";
            } else {
                campo += caractere;
            }
        }

        campos.push(campo.trim());

        return campos;
    });
}


function normalizarCabecalho(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}


function normalizarData(valor) {
    const texto = String(valor || "").trim();

    if (!texto || texto === "0" || texto === "-") {
        return "";
    }

    if (/^\d{4}-\d{2}-\d{2}/.test(texto)) {
        return texto.slice(0, 10);
    }

    const partes = texto.split(/[\/.\-]/);

    if (partes.length !== 3) {
        return texto;
    }

    if (partes[0].length === 4) {
        return [
            partes[0],
            partes[1].padStart(2, "0"),
            partes[2].padStart(2, "0")
        ].join("-");
    }

    return [
        partes[2],
        partes[1].padStart(2, "0"),
        partes[0].padStart(2, "0")
    ].join("-");
}


elemento("arquivoEngineLog").addEventListener(
    "change",
    function (evento) {
        const arquivo = evento.target.files[0];

        if (!arquivo) {
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function () {
            try {
                const linhas = interpretarCSV(leitor.result);

                if (linhas.length < 2) {
                    throw new Error("Arquivo sem registros.");
                }

                const cabecalhos = linhas[0].map(normalizarCabecalho);

                function coluna(nomes) {
                    for (const nome of nomes) {
                        const indice = cabecalhos.indexOf(
                            normalizarCabecalho(nome)
                        );

                        if (indice >= 0) {
                            return indice;
                        }
                    }

                    return -1;
                }

                const c = {
                    tipo: coluna(["Type", "Tipo"]),
                    equipamento: coluna(["Equipment", "Equipamento"]),
                    motor: coluna(["Serial number", "Número de série"]),
                    om: coluna(["Entry MO", "Entry OM"]),
                    entrada: coluna(["Entry date", "Data entrada"]),
                    horasEntrada: coluna(["Entry hours"]),
                    saida: coluna(["Out date", "Data saída"]),
                    horasSaida: coluna(["Out hours"]),
                    horasUsadas: coluna(["Used Hours"]),
                    observacao: coluna(["OBS", "Observation"])
                };

                if (c.equipamento < 0 || c.motor < 0) {
                    throw new Error(
                        "Colunas Equipment e Serial number não encontradas."
                    );
                }

                const existentes = new Set(
                    historico.map(function (r) {
                        return [
                            r.equipamento,
                            r.motor,
                            r.entrada,
                            r.saida,
                            r.om
                        ].join("|");
                    })
                );

                let importados = 0;
                let duplicados = 0;
                let ignorados = 0;
                let alertas = 0;

                linhas.slice(1).forEach(function (linha) {
                    function valor(indice) {
                        return indice >= 0
                            ? String(linha[indice] || "").trim()
                            : "";
                    }

                    if (
                        c.tipo >= 0 &&
                        valor(c.tipo).toUpperCase() !== "TR"
                    ) {
                        return;
                    }

                    const original = valor(c.equipamento).toUpperCase();

                    if (!/^TR-\d{2}$/.test(original)) {
                        ignorados++;
                        return;
                    }

                    const equipamento = original.replace("TR-", "RTG-");
                    const motor = valor(c.motor).toUpperCase();

                    if (!motor || motor === "0" || motor === "-") {
                        ignorados++;
                        return;
                    }

                    const entrada = normalizarData(valor(c.entrada));
                    const saida = normalizarData(valor(c.saida));
                    const om = valor(c.om) === "0" ? "" : valor(c.om);

                    const horasEntrada = valor(c.horasEntrada);
                    const horasSaida = valor(c.horasSaida);
                    const horasUsadas = valor(c.horasUsadas);

                    const chave = [
                        equipamento,
                        motor,
                        entrada,
                        saida,
                        om
                    ].join("|");

                    if (existentes.has(chave)) {
                        duplicados++;
                        return;
                    }

                    let situacao = "A revisar";

                    const horasNegativas = [
                        horasEntrada,
                        horasSaida,
                        horasUsadas
                    ].some(function (valor) {
                        if (!valor) {
                            return false;
                        }

                        const numero = Number(
                            valor.replace(/\./g, "").replace(",", ".")
                        );

                        return Number.isFinite(numero) && numero < 0;
                    });

                    if (
                        horasNegativas ||
                        (entrada && saida && saida < entrada)
                    ) {
                        situacao = "Alerta";
                        alertas++;
                    }

                    existentes.add(chave);

                    historico.push({
                        equipamento: equipamento,
                        motor: motor,
                        entrada: entrada,
                        saida: saida,
                        om: om,
                        horas: horasUsadas || horasEntrada,
                        horasEntrada: horasEntrada,
                        horasSaida: horasSaida,
                        origem: "Engine LOG",
                        situacao: situacao,
                        observacao: valor(c.observacao)
                    });

                    importados++;
                });

                salvarDados(CHAVE_HISTORICO, historico);

                atualizarTudo();

                elemento("resumoEngineLog").textContent =
                    importados + " importados, " +
                    duplicados + " duplicados, " +
                    ignorados + " ignorados, " +
                    alertas + " alertas.";

                mostrarMensagem(
                    "mensagemDados",
                    "Engine LOG importado. Exporte um backup.",
                    "sucesso"
                );
            } catch (erro) {
                mostrarMensagem(
                    "mensagemDados",
                    "Erro na importação: " + erro.message,
                    "erro"
                );
            }

            evento.target.value = "";
        };

        leitor.readAsText(arquivo, "UTF-8");
    }
);


/* ==================================================
   CARGA INICIAL
================================================== */

elemento("botaoCargaInicial").addEventListener(
    "click",
    function () {
        if (motores.length > 0) {
            mostrarMensagem(
                "mensagemDados",
                "Já existem motores cadastrados. A carga inicial foi bloqueada para preservar suas confirmações e movimentações.",
                "erro"
            );

            return;
        }

        motores = motoresIniciais.map(function (motor) {
            return { ...motor };
        });

        salvarDados(CHAVE_MOTORES, motores);

        atualizarTudo();

        mostrarMensagem(
            "mensagemDados",
            "39 motores carregados como A revisar.",
            "sucesso"
        );
    }
);


/* ==================================================
   EXPORTAR BACKUP
================================================== */

elemento("botaoExportarBackup").addEventListener(
    "click",
    function () {
        const backup = {
            versao: 4,
            exportadoEm: new Date().toISOString(),
            motores: motores,
            historico: historico,
            movimentacoes: movimentacoes,
            revisoes: revisoes
        };

        const arquivo = new Blob(
            [JSON.stringify(backup, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(arquivo);

        const link = document.createElement("a");

        link.href = url;

        link.download =
            "backup-portal-rtg-" +
            new Date().toISOString().slice(0, 10) +
            ".json";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }
);


/* ==================================================
   IMPORTAR BACKUP
================================================== */

elemento("arquivoBackup").addEventListener(
    "change",
    function (evento) {
        const arquivo = evento.target.files[0];

        if (!arquivo) {
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function () {
            try {
                const backup = JSON.parse(leitor.result);

                if (
                    !Array.isArray(backup.motores) ||
                    !Array.isArray(backup.movimentacoes)
                ) {
                    throw new Error("Backup inválido.");
                }

                if (!window.confirm(
                    "Substituir todos os dados atuais pelo backup?"
                )) {
                    return;
                }

                motores = backup.motores;
                historico = Array.isArray(backup.historico)
                    ? backup.historico
                    : [];

                movimentacoes = backup.movimentacoes;

                revisoes = Array.isArray(backup.revisoes)
                    ? backup.revisoes
                    : [];

                salvarDados(CHAVE_MOTORES, motores);
                salvarDados(CHAVE_HISTORICO, historico);
                salvarDados(CHAVE_MOVIMENTACOES, movimentacoes);
                salvarDados(CHAVE_REVISOES, revisoes);

                atualizarTudo();

                mostrarMensagem(
                    "mensagemDados",
                    "Backup restaurado com sucesso.",
                    "sucesso"
                );
            } catch (erro) {
                mostrarMensagem(
                    "mensagemDados",
                    "Não foi possível restaurar o backup.",
                    "erro"
                );
            } finally {
                evento.target.value = "";
            }
        };

        leitor.readAsText(arquivo);
    }
);


/* ==================================================
   APAGAR DADOS
================================================== */

elemento("botaoApagarDados").addEventListener(
    "click",
    function () {
        if (!window.confirm(
            "Apagar todos os motores, históricos, movimentações e revisões deste navegador?"
        )) {
            return;
        }

        motores = [];
        historico = [];
        movimentacoes = [];
        revisoes = [];

        localStorage.removeItem(CHAVE_MOTORES);
        localStorage.removeItem(CHAVE_HISTORICO);
        localStorage.removeItem(CHAVE_MOVIMENTACOES);
        localStorage.removeItem(CHAVE_REVISOES);

        atualizarTudo();

        mostrarMensagem(
            "mensagemDados",
            "Dados locais apagados.",
            "sucesso"
        );
    }
);


/* ==================================================
   INDICADORES
================================================== */

function atualizarIndicadores() {
    elemento("totalRtg").textContent =
        equipamentos.length;

    elemento("totalMotores").textContent =
        motores.length;

    elemento("totalRevisar").textContent =
        motores.filter(function (motor) {
            return motor.situacao !== "Confirmado";
        }).length;

    elemento("totalHistorico").textContent =
        obterHistoricoUnificado().length;
}


/* ==================================================
   ATUALIZAÇÃO GERAL
================================================== */

function atualizarTudo() {
    mostrarEquipamentos(equipamentos);

    mostrarEquipamentos(
        equipamentos,
        elemento("listaCadastroEquipamentos")
    );

    mostrarHistorico();
    atualizarIndicadores();
}


/* ==================================================
   INICIALIZAÇÃO
================================================== */

preencherListaRtg();

elemento("dataMovimentacao").value =
    new Date().toISOString().slice(0, 10);

atualizarTudo();
