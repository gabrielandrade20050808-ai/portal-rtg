/* ==================================================
   PORTAL DE CONFIABILIDADE RTG
   VERSÃO 7 - REVISÃO DO HISTÓRICO
================================================== */


/* ==================================================
   EQUIPAMENTOS
================================================== */

const equipamentos = [];

for (let numero = 1; numero <= 41; numero++) {

    if (numero === 7) {
        continue;
    }

    const codigo = String(numero).padStart(2, "0");

    let fabricante = "ZPMC";

    if (numero <= 6 || (numero >= 11 && numero <= 20)) {
        fabricante = "KONECRANES";
    } else if (numero <= 30) {
        fabricante = "KALMAR";
    }

    equipamentos.push({
        nome: "RTG-" + codigo,
        fabricante: fabricante,
        tag: String(700 + numero)
    });
}


/* ==================================================
   MOTORES DA CARGA INICIAL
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


function elemento(id) {
    return document.getElementById(id);
}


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
let registroHistoricoAberto = null;


/* ==================================================
   IDENTIFICAÇÃO DOS REGISTROS HISTÓRICOS

   Cada passagem precisa de uma identificação própria.
   Isso permite revisar duas passagens do mesmo motor
   sem confundir os registros.
================================================== */

function gerarId() {

    if (window.crypto && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return (
        Date.now().toString() +
        "-" +
        Math.random().toString(36).slice(2)
    );

}


function chaveHistorica(registro) {

    return [
        registro.equipamento || "",
        registro.motor || "",
        registro.entrada || "",
        registro.saida || "",
        registro.om || ""
    ].join("|");

}


function prepararHistorico() {

    let alterado = false;

    historico.forEach(function (registro) {

        if (!registro.id) {
            registro.id = gerarId();
            alterado = true;
        }

        if (!registro.chaveOriginal) {
            registro.chaveOriginal = chaveHistorica(registro);
            alterado = true;
        }

        if (!registro.situacao) {
            registro.situacao = "A revisar";
            alterado = true;
        }

    });

    if (alterado) {
        salvarDados(CHAVE_HISTORICO, historico);
    }

}


prepararHistorico();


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

    const partes = String(data).split("-");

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

        alvo.appendChild(
            criarCartaoEquipamento(equipamento)
        );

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
   JANELA DO MOTOR ATUAL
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

        if (!motor || motor.situacao === "Confirmado") {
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
            id: gerarId(),
            tipo: "Confirmação do motor atual",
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

        const equipamento = equipamentos.find(function (item) {
            return item.nome === equipamentoAberto;
        });

        abrirDetalhes(equipamento);

        mostrarMensagem(
            "mensagemRevisao",
            "Motor atual confirmado com sucesso!",
            "sucesso"
        );

    }
);


/* ==================================================
   CORRIGIR MOTOR ATUAL
================================================== */

elemento("botaoCorrigirMotor").addEventListener(
    "click",
    function () {

        const motor = obterMotorAtual(equipamentoAberto);

        if (!motor) {
            return;
        }

        elemento("correcaoNumeroMotor").value = motor.numero;
        elemento("correcaoDataInstalacao").value = motor.data || "";
        elemento("correcaoOM").value = motor.om || "";

        elemento("correcaoSituacao").value =
            motor.situacao === "Confirmado"
                ? "Confirmado"
                : "A revisar";

        elemento("correcaoMotivo").value = "";

        elemento("formularioCorrecao").hidden = false;

    }
);


elemento("botaoCancelarCorrecao").addEventListener(
    "click",
    function () {

        elemento("formularioCorrecao").hidden = true;

    }
);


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
                "Este motor já está ativo em outro RTG.",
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

        if (!window.confirm(
            "Salvar correção cadastral sem registrar troca física?"
        )) {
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
            id: gerarId(),
            tipo: "Correção do motor atual",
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

        const equipamento = equipamentos.find(function (item) {
            return item.nome === equipamentoAberto;
        });

        abrirDetalhes(equipamento);

        mostrarMensagem(
            "mensagemRevisao",
            "Cadastro corrigido sem criar movimentação.",
            "sucesso"
        );

    }
);


/* ==================================================
   HISTÓRICO UNIFICADO
================================================== */

function obterHistoricoUnificado() {

    const registros = historico.map(function (registro) {

        return {
            ...registro,
            tipoRegistro: "importado"
        };

    });

    movimentacoes.forEach(function (movimentacao) {

        if (movimentacao.motorRetirado) {

            registros.push({
                id: movimentacao.id,
                tipoRegistro: "movimentacao",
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
                id: movimentacao.id,
                tipoRegistro: "movimentacao",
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


/* ==================================================
   ETIQUETAS DE SITUAÇÃO
================================================== */

function criarEtiqueta(situacao) {

    const etiqueta = document.createElement("span");

    etiqueta.className = "etiqueta";
    etiqueta.textContent = situacao || "A revisar";

    if (situacao === "Confirmado") {

        etiqueta.classList.add("etiqueta-confirmado");

    } else if (situacao === "Alerta") {

        etiqueta.classList.add("etiqueta-alerta");

    } else {

        etiqueta.classList.add("etiqueta-revisar");

    }

    return etiqueta;

}


/* ==================================================
   TABELA DO HISTÓRICO
================================================== */

function mostrarHistorico() {

    const termo = elemento("pesquisaHistorico")
        .value.trim().toLowerCase();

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

        celula.colSpan = 9;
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

        celulaSituacao.appendChild(
            criarEtiqueta(registro.situacao)
        );

        linha.appendChild(celulaSituacao);

        /* NOVA COLUNA DE AÇÕES */

        const celulaAcao = document.createElement("td");

        if (registro.tipoRegistro === "importado") {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "botao-acao-historico";
            botao.textContent = "Revisar";

            botao.addEventListener("click", function () {

                abrirRevisaoHistorico(registro.id);

            });

            celulaAcao.appendChild(botao);

        } else {

            celulaAcao.textContent = "Portal";

        }

        linha.appendChild(celulaAcao);

        corpo.appendChild(linha);

    });

}


[
    "pesquisaHistorico",
    "filtroOrigem",
    "filtroSituacao"
].forEach(function (id) {

    elemento(id).addEventListener(
        "input",
        mostrarHistorico
    );

});


/* ==================================================
   ABRIR REVISÃO DE REGISTRO HISTÓRICO
================================================== */

function obterRegistroHistorico(id) {

    return historico.find(function (registro) {
        return registro.id === id;
    });

}


function abrirRevisaoHistorico(id) {

    const registro = obterRegistroHistorico(id);

    if (!registro) {
        return;
    }

    registroHistoricoAberto = id;

    elemento("historicoEquipamento").textContent =
        registro.equipamento;

    elemento("historicoMotor").textContent =
        registro.motor;

    elemento("historicoEntrada").textContent =
        formatarData(registro.entrada);

    elemento("historicoSaida").textContent =
        formatarData(registro.saida);

    elemento("historicoOM").textContent =
        registro.om || "-";

    elemento("historicoHoras").textContent =
        registro.horas || "-";

    elemento("historicoSituacao").textContent =
        registro.situacao;

    elemento("historicoOrigem").textContent =
        registro.origem;

    elemento("historicoObservacao").textContent =
        registro.observacao || "Nenhuma observação informada.";

    elemento("formularioCorrecaoHistorico").hidden = true;

    elemento("mensagemHistorico").textContent = "";

    elemento("mensagemHistorico").className =
        "mensagem-formulario";

    elemento("botaoConfirmarHistorico").disabled =
        registro.situacao === "Confirmado";

    elemento("botaoReabrirHistorico").disabled =
        registro.situacao === "A revisar";

    elemento("fundoModalHistorico").classList.add("aberto");

    elemento("fundoModalHistorico").setAttribute(
        "aria-hidden",
        "false"
    );

}


function fecharRevisaoHistorico() {

    elemento("fundoModalHistorico").classList.remove("aberto");

    elemento("fundoModalHistorico").setAttribute(
        "aria-hidden",
        "true"
    );

    elemento("formularioCorrecaoHistorico").hidden = true;

    registroHistoricoAberto = null;

}


elemento("botaoFecharHistorico").addEventListener(
    "click",
    fecharRevisaoHistorico
);


elemento("fundoModalHistorico").addEventListener(
    "click",
    function (evento) {

        if (evento.target === elemento("fundoModalHistorico")) {
            fecharRevisaoHistorico();
        }

    }
);


document.addEventListener("keydown", function (evento) {

    if (evento.key === "Escape") {

        fecharDetalhes();
        fecharRevisaoHistorico();

    }

});


/* ==================================================
   CONFIRMAR REGISTRO HISTÓRICO
================================================== */

elemento("botaoConfirmarHistorico").addEventListener(
    "click",
    function () {

        const registro = obterRegistroHistorico(
            registroHistoricoAberto
        );

        if (!registro || registro.situacao === "Confirmado") {
            return;
        }

        const confirmar = window.confirm(
            "Você conferiu a passagem do motor " +
            registro.motor +
            " pelo " +
            registro.equipamento +
            " e confirma as informações deste registro?"
        );

        if (!confirmar) {
            return;
        }

        const situacaoAnterior = registro.situacao;

        registro.situacao = "Confirmado";
        registro.confirmadoEm = new Date().toISOString();

        revisoes.push({
            id: gerarId(),
            tipo: "Confirmação histórica",
            registroId: registro.id,
            equipamento: registro.equipamento,
            motor: registro.motor,
            situacaoAnterior: situacaoAnterior,
            situacaoNova: "Confirmado",
            data: registro.confirmadoEm,
            motivo: "Registro histórico conferido"
        });

        salvarDados(CHAVE_HISTORICO, historico);
        salvarDados(CHAVE_REVISOES, revisoes);

        atualizarTudo();

        abrirRevisaoHistorico(registro.id);

        mostrarMensagem(
            "mensagemHistorico",
            "Registro histórico confirmado com sucesso!",
            "sucesso"
        );

    }
);


/* ==================================================
   REABRIR REVISÃO HISTÓRICA
================================================== */

elemento("botaoReabrirHistorico").addEventListener(
    "click",
    function () {

        const registro = obterRegistroHistorico(
            registroHistoricoAberto
        );

        if (!registro || registro.situacao === "A revisar") {
            return;
        }

        if (!window.confirm(
            "Reabrir a revisão deste registro histórico?"
        )) {
            return;
        }

        const situacaoAnterior = registro.situacao;

        registro.situacao = "A revisar";

        delete registro.confirmadoEm;

        revisoes.push({
            id: gerarId(),
            tipo: "Reabertura histórica",
            registroId: registro.id,
            equipamento: registro.equipamento,
            motor: registro.motor,
            situacaoAnterior: situacaoAnterior,
            situacaoNova: "A revisar",
            data: new Date().toISOString(),
            motivo: "Revisão reaberta"
        });

        salvarDados(CHAVE_HISTORICO, historico);
        salvarDados(CHAVE_REVISOES, revisoes);

        atualizarTudo();

        abrirRevisaoHistorico(registro.id);

        mostrarMensagem(
            "mensagemHistorico",
            "Registro retornou para A revisar.",
            "sucesso"
        );

    }
);


/* ==================================================
   ABRIR CORREÇÃO HISTÓRICA
================================================== */

elemento("botaoCorrigirHistorico").addEventListener(
    "click",
    function () {

        const registro = obterRegistroHistorico(
            registroHistoricoAberto
        );

        if (!registro) {
            return;
        }

        elemento("correcaoHistoricoMotor").value =
            registro.motor;

        elemento("correcaoHistoricoEntrada").value =
            registro.entrada || "";

        elemento("correcaoHistoricoSaida").value =
            registro.saida || "";

        elemento("correcaoHistoricoOM").value =
            registro.om || "";

        elemento("correcaoHistoricoHoras").value =
            registro.horas || "";

        elemento("correcaoHistoricoSituacao").value =
            registro.situacao;

        elemento("correcaoHistoricoMotivo").value = "";

        elemento("formularioCorrecaoHistorico").hidden = false;

    }
);


elemento("botaoCancelarCorrecaoHistorico").addEventListener(
    "click",
    function () {

        elemento("formularioCorrecaoHistorico").hidden = true;

    }
);


/* ==================================================
   SALVAR CORREÇÃO HISTÓRICA
================================================== */

elemento("formularioCorrecaoHistorico").addEventListener(
    "submit",
    function (evento) {

        evento.preventDefault();

        const registro = obterRegistroHistorico(
            registroHistoricoAberto
        );

        if (!registro) {
            return;
        }

        const motorNovo = elemento("correcaoHistoricoMotor")
            .value.trim().toUpperCase();

        const entradaNova =
            elemento("correcaoHistoricoEntrada").value;

        const saidaNova =
            elemento("correcaoHistoricoSaida").value;

        const omNova =
            elemento("correcaoHistoricoOM").value.trim();

        const horasNovas =
            elemento("correcaoHistoricoHoras").value.trim();

        const situacaoNova =
            elemento("correcaoHistoricoSituacao").value;

        const motivo =
            elemento("correcaoHistoricoMotivo").value.trim();

        if (!motorNovo || !motivo) {

            mostrarMensagem(
                "mensagemHistorico",
                "Informe o motor e o motivo da correção.",
                "erro"
            );

            return;

        }

        if (
            entradaNova &&
            saidaNova &&
            saidaNova < entradaNova
        ) {

            mostrarMensagem(
                "mensagemHistorico",
                "A data de saída não pode ser anterior à entrada.",
                "erro"
            );

            return;

        }

        const anterior = {
            motor: registro.motor,
            entrada: registro.entrada,
            saida: registro.saida,
            om: registro.om,
            horas: registro.horas,
            situacao: registro.situacao
        };

        const novo = {
            motor: motorNovo,
            entrada: entradaNova,
            saida: saidaNova,
            om: omNova,
            horas: horasNovas,
            situacao: situacaoNova
        };

        const mudou = Object.keys(novo).some(function (campo) {

            return String(anterior[campo] || "") !==
                String(novo[campo] || "");

        });

        if (!mudou) {

            mostrarMensagem(
                "mensagemHistorico",
                "Nenhuma informação foi alterada.",
                "erro"
            );

            return;

        }

        if (!window.confirm(
            "Salvar a correção deste registro histórico? " +
            "O motor atual do RTG não será alterado."
        )) {
            return;
        }

        registro.motor = motorNovo;
        registro.entrada = entradaNova;
        registro.saida = saidaNova;
        registro.om = omNova;
        registro.horas = horasNovas;
        registro.situacao = situacaoNova;

        if (situacaoNova === "Confirmado") {
            registro.confirmadoEm = new Date().toISOString();
        } else {
            delete registro.confirmadoEm;
        }

        revisoes.push({
            id: gerarId(),
            tipo: "Correção histórica",
            registroId: registro.id,
            equipamento: registro.equipamento,
            anterior: anterior,
            novo: novo,
            motivo: motivo,
            data: new Date().toISOString()
        });

        salvarDados(CHAVE_HISTORICO, historico);
        salvarDados(CHAVE_REVISOES, revisoes);

        atualizarTudo();

        abrirRevisaoHistorico(registro.id);

        mostrarMensagem(
            "mensagemHistorico",
            "Registro corrigido sem alterar o motor atual.",
            "sucesso"
        );

    }
);


/* ==================================================
   MOVIMENTAÇÕES DE MOTORES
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

    const equipamento =
        elemento("equipamentoMovimentacao").value;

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

        const tipo =
            elemento("tipoMovimentacao").value;

        const motorAnterior =
            obterMotorAtual(equipamento);

        const motorNovo =
            elemento("motorInstalado").value.trim().toUpperCase();

        const data =
            elemento("dataMovimentacao").value;

        const om =
            elemento("ordemManutencaoFormulario").value.trim();

        const horimetro =
            elemento("horimetroMovimentacao").value.trim();

        const situacao =
            elemento("situacaoMovimentacao").value;

        const observacao =
            elemento("motivoMovimentacao").value.trim();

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
                "Este motor já está instalado neste equipamento.",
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
            id: gerarId(),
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

                const cabecalhos =
                    linhas[0].map(normalizarCabecalho);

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
                    historico.map(function (registro) {
                        return registro.chaveOriginal ||
                            chaveHistorica(registro);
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

                    const original =
                        valor(c.equipamento).toUpperCase();

                    if (!/^TR-\d{2}$/.test(original)) {

                        ignorados++;
                        return;

                    }

                    const equipamento =
                        original.replace("TR-", "RTG-");

                    if (!equipamentos.some(function (item) {
                        return item.nome === equipamento;
                    })) {

                        ignorados++;
                        return;

                    }

                    const motor =
                        valor(c.motor).toUpperCase();

                    if (
                        !motor ||
                        motor === "0" ||
                        motor === "-" ||
                        motor === "SEM MOTOR"
                    ) {

                        ignorados++;
                        return;

                    }

                    const entrada =
                        normalizarData(valor(c.entrada));

                    const saida =
                        normalizarData(valor(c.saida));

                    const om =
                        valor(c.om) === "0" ? "" : valor(c.om);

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
                    ].some(function (texto) {

                        if (!texto) {
                            return false;
                        }

                        const numero = Number(
                            texto.replace(/\./g, "").replace(",", ".")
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
                        id: gerarId(),
                        chaveOriginal: chave,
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
                "Já existem motores cadastrados. A carga inicial foi bloqueada.",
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
   BACKUP COMPLETO
================================================== */

elemento("botaoExportarBackup").addEventListener(
    "click",
    function () {

        const backup = {
            versao: 5,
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

                prepararHistorico();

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
            "Apagar todos os dados deste navegador?"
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
