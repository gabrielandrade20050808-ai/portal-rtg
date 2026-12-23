/* ==========================================================
   PORTAL DE CONFIABILIDADE RTG
   ARQUIVO: script.js
   VERSÃO: 10.0


   FUNCIONALIDADES:
   01. Equipamentos
   02. Carga inicial
   03. Armazenamento
   04. Navegação
   05. Equipamentos e pesquisa
   06. Motor atual
   07. Revisões cadastrais
   08. Histórico de motores
   09. Revisão histórica
   10. Movimentações
   11. Importação Engine LOG
   12. Backup
   13. Indicadores
   14. Inicialização


   REGRA PRINCIPAL:


   Uma passagem representa um período de instalação.


   Na troca:
   - Encerra a passagem do motor antigo.
   - Preserva sua OM de entrada.
   - Registra a OM de saída.
   - Cria uma passagem para o novo motor.
   - Usa a mesma OM na saída do antigo
     e na entrada do novo.
========================================================== */




/* ==========================================================
   01. EQUIPAMENTOS
========================================================== */


const equipamentos = [];


for (let numero = 1; numero <= 41; numero++) {


    if (numero === 7) {
        continue;
    }


    const codigo = String(numero).padStart(2, "0");


    let fabricante = "ZPMC";


    if (
        numero <= 6 ||
        (numero >= 11 && numero <= 20)
    ) {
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




/* ==========================================================
   02. CARGA INICIAL
========================================================== */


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




/* ==========================================================
   03. ARMAZENAMENTO LOCAL
========================================================== */


const CHAVE_MOTORES = "portalRtg_motores";


const CHAVE_HISTORICO = "portalRtg_historico";


const CHAVE_MOVIMENTACOES = "portalRtg_movimentacoes";


const CHAVE_REVISOES = "portalRtg_revisoes";




function elemento(id) {
    return document.getElementById(id);
}




function gerarId() {


    if (
        window.crypto &&
        window.crypto.randomUUID
    ) {
        return window.crypto.randomUUID();
    }


    return (
        Date.now().toString() +
        "-" +
        Math.random().toString(36).slice(2)
    );
}




function lerDados(chave) {


    try {


        const conteudo = localStorage.getItem(chave);


        if (!conteudo) {
            return [];
        }


        const dados = JSON.parse(conteudo);


        return Array.isArray(dados) ? dados : [];


    } catch (erro) {


        console.error(
            "Erro ao ler armazenamento:",
            erro
        );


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




/* ==========================================================
   04. FUNÇÕES AUXILIARES
========================================================== */


function texto(valor) {
    return String(valor ?? "").trim();
}




function numeroMotor(valor) {
    return texto(valor).toUpperCase();
}




function omValida(valor) {


    const om = texto(valor);


    return om === "0" || om === "-"
        ? ""
        : om;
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




function dataAtual() {


    const agora = new Date();


    const ano = agora.getFullYear();


    const mes = String(
        agora.getMonth() + 1
    ).padStart(2, "0");


    const dia = String(
        agora.getDate()
    ).padStart(2, "0");


    return ano + "-" + mes + "-" + dia;
}




function mostrarMensagem(id, mensagem, tipo) {


    const campo = elemento(id);


    campo.textContent = mensagem;


    campo.className =
        "mensagem-formulario " + tipo;
}




function obterMotorAtual(equipamento) {


    return motores.find(function (motor) {


        return motor.equipamento === equipamento;


    });
}




/* ==========================================================
   05. ESTRUTURA DO HISTÓRICO
========================================================== */


/*
   Modelo novo de passagem:


   {
       id,
       equipamento,
       motor,
       entrada,
       saida,
       omEntrada,
       omSaida,
       horasEntrada,
       horasSaida,
       horas,
       origem,
       situacao
   }


   O campo "om" continua existindo por
   compatibilidade com backups anteriores.


   Ele representa a OM de entrada.
*/




function obterOMEntrada(registro) {


    return omValida(
        registro.omEntrada ?? registro.om
    );
}




function obterOMSaida(registro) {


    return omValida(registro.omSaida);
}




function chaveHistorica(registro) {


    return [
        registro.equipamento || "",
        registro.motor || "",
        registro.entrada || "",
        registro.saida || "",
        obterOMEntrada(registro)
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


            registro.chaveOriginal =
                chaveHistorica(registro);


            alterado = true;
        }


        if (!registro.situacao) {


            registro.situacao = "A revisar";
            alterado = true;
        }


        if (
            registro.omEntrada === undefined
        ) {


            registro.omEntrada =
                omValida(registro.om);


            alterado = true;
        }


        if (
            registro.omSaida === undefined
        ) {


            registro.omSaida = "";
            alterado = true;
        }


    });


    if (alterado) {


        salvarDados(
            CHAVE_HISTORICO,
            historico
        );
    }
}




prepararHistorico();




/* ==========================================================
   06. NAVEGAÇÃO
========================================================== */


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




/* ==========================================================
   07. PASSAGENS E EQUIPAMENTOS
========================================================== */


function contarPassagens(equipamento) {


    return historico.filter(function (registro) {


        return registro.equipamento === equipamento;


    }).length;
}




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
        " passagem(ns) histórica(s)";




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


        if (
            evento.key === "Enter" ||
            evento.key === " "
        ) {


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


        alvo.textContent =
            "Nenhum equipamento encontrado.";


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


        const termo =
            evento.target.value.toLowerCase();


        const filtrados = equipamentos.filter(
            function (equipamento) {


                const motor =
                    obterMotorAtual(equipamento.nome);


                const pesquisa = [
                    equipamento.nome,
                    equipamento.fabricante,
                    equipamento.tag,
                    motor ? motor.numero : ""
                ].join(" ").toLowerCase();


                return pesquisa.includes(termo);
            }
        );


        mostrarEquipamentos(filtrados);
    }
);




/* ==========================================================
   08. MODAL DO MOTOR ATUAL
========================================================== */


function abrirDetalhes(equipamento) {


    if (!equipamento) {
        return;
    }


    equipamentoAberto = equipamento.nome;


    const motor = obterMotorAtual(equipamento.nome);


    elemento("tituloModal").textContent =
        equipamento.nome;


    elemento("subtituloModal").textContent =
        equipamento.fabricante +
        " | TAG " +
        equipamento.tag;


    elemento("motorAtual").textContent =
        motor ? motor.numero : "Não cadastrado";


    elemento("situacaoMotor").textContent =
        motor ? motor.situacao : "Sem dados";


    elemento("ultimaMovimentacao").textContent =
        motor
            ? formatarData(motor.data)
            : "Sem dados";


    elemento("ordemManutencao").textContent =
        motor
            ? obterOMEntrada(motor) || "Sem dados"
            : "Sem dados";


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


    elemento("mensagemRevisao").textContent = "";


    elemento("mensagemRevisao").className =
        "mensagem-formulario";


    elemento("botaoConfirmarMotor").disabled =
        !motor || motor.situacao === "Confirmado";


    elemento("botaoCorrigirMotor").disabled =
        !motor;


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




/* ==========================================================
   09. REVISÃO DO MOTOR ATUAL
========================================================== */


elemento("botaoConfirmarMotor").addEventListener(
    "click",
    function () {


        const motor = obterMotorAtual(equipamentoAberto);


        if (
            !motor ||
            motor.situacao === "Confirmado"
        ) {
            return;
        }


        if (!window.confirm(
            "Confirmar que o motor " +
            motor.numero +
            " está instalado no " +
            equipamentoAberto +
            "?"
        )) {
            return;
        }


        const data = new Date().toISOString();


        revisoes.push({
            id: gerarId(),
            tipo: "Confirmação do motor atual",
            equipamento: equipamentoAberto,
            motorAnterior: motor.numero,
            motorNovo: motor.numero,
            data: data,
            motivo: "Motor atual conferido"
        });


        motor.situacao = "Confirmado";


        motor.confirmadoEm = data;


        salvarDados(CHAVE_MOTORES, motores);


        salvarDados(CHAVE_REVISOES, revisoes);


        atualizarTudo();


        abrirDetalhes(
            equipamentos.find(function (item) {


                return item.nome === equipamentoAberto;
            })
        );


        mostrarMensagem(
            "mensagemRevisao",
            "Motor atual confirmado!",
            "sucesso"
        );
    }
);




/* ==========================================================
   10. CORREÇÃO DO MOTOR ATUAL
========================================================== */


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
            obterOMEntrada(motor);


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


        const numeroNovo =
            numeroMotor(
                elemento("correcaoNumeroMotor").value
            );


        const dataNova =
            elemento("correcaoDataInstalacao").value;


        const omNova =
            omValida(elemento("correcaoOM").value);


        const situacaoNova =
            elemento("correcaoSituacao").value;


        const motivo =
            texto(elemento("correcaoMotivo").value);


        if (!numeroNovo || !motivo) {


            mostrarMensagem(
                "mensagemRevisao",
                "Informe o motor e o motivo.",
                "erro"
            );


            return;
        }


        const duplicado = motores.some(function (outro) {


            return (
                outro !== motor &&
                numeroMotor(outro.numero) === numeroNovo
            );
        });


        if (duplicado) {


            mostrarMensagem(
                "mensagemRevisao",
                "Motor já cadastrado em outro RTG.",
                "erro"
            );


            return;
        }


        const anterior = {
            numero: motor.numero,
            data: motor.data,
            om: obterOMEntrada(motor),
            situacao: motor.situacao
        };


        const novo = {
            numero: numeroNovo,
            data: dataNova,
            om: omNova,
            situacao: situacaoNova
        };


        const mudou = Object.keys(novo).some(function (campo) {


            return (
                texto(anterior[campo]) !==
                texto(novo[campo])
            );
        });


        if (!mudou) {


            mostrarMensagem(
                "mensagemRevisao",
                "Nenhuma alteração encontrada.",
                "erro"
            );


            return;
        }


        if (!window.confirm(
            "Salvar correção cadastral?"
        )) {
            return;
        }


        motor.numero = numeroNovo;


        motor.data = dataNova;


        motor.om = omNova;
        motor.omEntrada = omNova;


        motor.situacao = situacaoNova;


        if (situacaoNova === "Confirmado") {


            motor.confirmadoEm =
                new Date().toISOString();


        } else {


            delete motor.confirmadoEm;
        }


        revisoes.push({
            id: gerarId(),
            tipo: "Correção do motor atual",
            equipamento: equipamentoAberto,
            anterior: anterior,
            novo: novo,
            motivo: motivo,
            data: new Date().toISOString()
        });


        salvarDados(CHAVE_MOTORES, motores);


        salvarDados(CHAVE_REVISOES, revisoes);


        atualizarTudo();


        abrirDetalhes(
            equipamentos.find(function (item) {


                return item.nome === equipamentoAberto;
            })
        );


        mostrarMensagem(
            "mensagemRevisao",
            "Cadastro corrigido com sucesso.",
            "sucesso"
        );
    }
);




/* ==========================================================
   11. HISTÓRICO UNIFICADO


   Os registros de movimentação não são mais
   convertidos em duas linhas.


   Cada passagem aparece uma única vez.
========================================================== */


// Ordenação cronológica por entrada, sem alterar os dados armazenados.
// Datas ausentes ou inválidas ficam no fim; empates preservam a ordem original.
function chaveDataEntradaHistorico(valor) {
    try {
        return normalizarData(valor) || "";
    } catch (erro) {
        return "";
    }
}


function obterHistoricoUnificado() {
    return historico.map(function (registro, indice) {
        return {
            registro: { ...registro, tipoRegistro: "importado" },
            indice: indice,
            dataEntrada: chaveDataEntradaHistorico(registro.entrada)
        };
    }).sort(function (a, b) {
        return b.dataEntrada.localeCompare(a.dataEntrada) || a.indice - b.indice;
    }).map(function (item) {
        return item.registro;
    });
}




/* ==========================================================
   12. ETIQUETAS
========================================================== */


function criarEtiqueta(situacao) {


    const etiqueta = document.createElement("span");


    etiqueta.className = "etiqueta";


    etiqueta.textContent =
        situacao || "A revisar";


    if (situacao === "Confirmado") {


        etiqueta.classList.add(
            "etiqueta-confirmado"
        );


    } else if (situacao === "Alerta") {


        etiqueta.classList.add(
            "etiqueta-alerta"
        );


    } else {


        etiqueta.classList.add(
            "etiqueta-revisar"
        );
    }


    return etiqueta;
}




/* ==========================================================
   13. TABELA DO HISTÓRICO
========================================================== */


function mostrarHistorico() {


    const termo =
        elemento("pesquisaHistorico")
            .value.trim().toLowerCase();


    const origem =
        elemento("filtroOrigem").value;


    const situacao =
        elemento("filtroSituacao").value;


    const registros =
        obterHistoricoUnificado().filter(
            function (registro) {


                const pesquisa = [
                    registro.equipamento,
                    registro.motor,
                    obterOMEntrada(registro),
                    obterOMSaida(registro),
                    registro.observacao
                ].join(" ").toLowerCase();


                return (
                    pesquisa.includes(termo) &&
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


        celula.colSpan = 10;


        celula.textContent =
            "Nenhum registro encontrado.";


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
            obterOMEntrada(registro) || "-",
            obterOMSaida(registro) || "-",
            registro.horas || "-",
            registro.origem
        ];


        valores.forEach(function (valor) {


            const celula = document.createElement("td");


            celula.textContent = valor;


            linha.appendChild(celula);
        });


        const celulaSituacao =
            document.createElement("td");


        celulaSituacao.appendChild(
            criarEtiqueta(registro.situacao)
        );


        linha.appendChild(celulaSituacao);




        const celulaAcao =
            document.createElement("td");


        const botao =
            document.createElement("button");


        botao.type = "button";


        botao.className =
            "botao-acao-historico";


        botao.textContent = "Revisar";


        botao.addEventListener("click", function () {


            abrirRevisaoHistorico(registro.id);
        });


        celulaAcao.appendChild(botao);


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




/* ==========================================================
   14. REVISÃO DO HISTÓRICO
========================================================== */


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


    const campos = {
        historicoEquipamento: registro.equipamento,
        historicoMotor: registro.motor,
        historicoEntrada: formatarData(registro.entrada),
        historicoSaida: formatarData(registro.saida),
        historicoOM: obterOMEntrada(registro) || "-",
        historicoOMSaida: obterOMSaida(registro) || "-",
        historicoHoras: registro.horas || "-",
        historicoSituacao: registro.situacao,
        historicoOrigem: registro.origem,
        historicoObservacao:
            registro.observacao ||
            "Nenhuma observação informada."
    };


    Object.keys(campos).forEach(function (idCampo) {


        elemento(idCampo).textContent =
            campos[idCampo];
    });


    elemento("formularioCorrecaoHistorico").hidden = true;


    elemento("mensagemHistorico").textContent = "";


    elemento("mensagemHistorico").className =
        "mensagem-formulario";


    elemento("botaoConfirmarHistorico").disabled =
        registro.situacao === "Confirmado";


    elemento("botaoReabrirHistorico").disabled =
        registro.situacao === "A revisar";


    let botaoExcluir = document.getElementById('botaoExcluirPassagemHistorico');
    if (!botaoExcluir) {
        botaoExcluir = document.createElement('button');
        botaoExcluir.id = 'botaoExcluirPassagemHistorico';
        botaoExcluir.type = 'button';
        botaoExcluir.className = 'botao-acao-historico';
        botaoExcluir.textContent = 'Excluir passagem';
        botaoExcluir.style.margin = '8px';
        botaoExcluir.addEventListener('click', excluirPassagemHistorico);
        elemento('botaoFecharHistorico').parentElement.appendChild(botaoExcluir);
    }
    botaoExcluir.disabled = !registro.saida;
    botaoExcluir.title = registro.saida ? 'Excluir esta passagem encerrada' : 'Registre a retirada antes de excluir';


    elemento("fundoModalHistorico").classList.add(
        "aberto"
    );


    elemento("fundoModalHistorico").setAttribute(
        "aria-hidden",
        "false"
    );
}




// Exclusão individual: somente passagens encerradas, com registro de auditoria.
function excluirPassagemHistorico() {
    const registro = obterRegistroHistorico(registroHistoricoAberto);
    if (!registro) return;
    if (!registro.saida) {
        mostrarMensagem('mensagemHistorico', 'Esta passagem está aberta. Registre a retirada na movimentação antes de excluir.', 'erro');
        return;
    }
    if (!window.confirm('Excluir definitivamente esta passagem do motor ' + registro.motor + ' no ' + registro.equipamento + '?')) return;
    const novoHistorico = historico.filter(r => r.id !== registro.id);
    const novasRevisoes = [...revisoes, {id:gerarId(), tipo:'Exclusão histórica', registroId:registro.id, equipamento:registro.equipamento, motor:registro.motor, anterior:{...registro}, data:new Date().toISOString()}];
    try {
        gravarConjunto([...motores], novoHistorico, [...movimentacoes], novasRevisoes);
        fecharRevisaoHistorico();
    } catch (e) {
        mostrarMensagem('mensagemHistorico', 'Falha ao excluir: ' + e.message, 'erro');
    }
}


function fecharRevisaoHistorico() {


    elemento("fundoModalHistorico").classList.remove(
        "aberto"
    );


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


        if (
            evento.target ===
            elemento("fundoModalHistorico")
        ) {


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




/* ==========================================================
   15. CONFIRMAR REGISTRO HISTÓRICO
========================================================== */


elemento("botaoConfirmarHistorico").addEventListener(
    "click",
    function () {


        const registro =
            obterRegistroHistorico(
                registroHistoricoAberto
            );


        if (
            !registro ||
            registro.situacao === "Confirmado"
        ) {
            return;
        }


        if (!window.confirm(
            "Confirmar a passagem do motor " +
            registro.motor +
            " pelo " +
            registro.equipamento +
            "?"
        )) {
            return;
        }


        const situacaoAnterior =
            registro.situacao;


        registro.situacao = "Confirmado";


        registro.confirmadoEm =
            new Date().toISOString();


        revisoes.push({
            id: gerarId(),
            tipo: "Confirmação histórica",
            registroId: registro.id,
            equipamento: registro.equipamento,
            motor: registro.motor,
            situacaoAnterior: situacaoAnterior,
            situacaoNova: "Confirmado",
            data: registro.confirmadoEm
        });


        salvarDados(CHAVE_HISTORICO, historico);


        salvarDados(CHAVE_REVISOES, revisoes);


        atualizarTudo();


        abrirRevisaoHistorico(registro.id);


        mostrarMensagem(
            "mensagemHistorico",
            "Registro confirmado!",
            "sucesso"
        );
    }
);




/* ==========================================================
   16. REABRIR REVISÃO
========================================================== */


elemento("botaoReabrirHistorico").addEventListener(
    "click",
    function () {


        const registro =
            obterRegistroHistorico(
                registroHistoricoAberto
            );


        if (!registro) {
            return;
        }


        if (!window.confirm(
            "Reabrir revisão deste registro?"
        )) {
            return;
        }


        const anterior = registro.situacao;


        registro.situacao = "A revisar";


        delete registro.confirmadoEm;


        revisoes.push({
            id: gerarId(),
            tipo: "Reabertura histórica",
            registroId: registro.id,
            equipamento: registro.equipamento,
            situacaoAnterior: anterior,
            situacaoNova: "A revisar",
            data: new Date().toISOString()
        });


        salvarDados(CHAVE_HISTORICO, historico);


        salvarDados(CHAVE_REVISOES, revisoes);


        atualizarTudo();


        abrirRevisaoHistorico(registro.id);


        mostrarMensagem(
            "mensagemHistorico",
            "Registro voltou para A revisar.",
            "sucesso"
        );
    }
);




/* ==========================================================
   17. CORRIGIR HISTÓRICO
========================================================== */


elemento("botaoCorrigirHistorico").addEventListener(
    "click",
    function () {


        const registro =
            obterRegistroHistorico(
                registroHistoricoAberto
            );


        if (!registro) {
            return;
        }


        const campos = {
            correcaoHistoricoMotor: registro.motor,
            correcaoHistoricoEntrada: registro.entrada || "",
            correcaoHistoricoSaida: registro.saida || "",
            correcaoHistoricoOM: obterOMEntrada(registro),
            correcaoHistoricoOMSaida: obterOMSaida(registro),
            correcaoHistoricoHoras: registro.horas || "",
            correcaoHistoricoSituacao: registro.situacao
        };


        Object.keys(campos).forEach(function (id)
 { elemento(id).value = campos[id]; });
        elemento('formularioCorrecaoHistorico').hidden = false;
    }
);
elemento('botaoCancelarCorrecaoHistorico').addEventListener('click', function () {
    elemento('formularioCorrecaoHistorico').hidden = true;
});
elemento('formularioCorrecaoHistorico').addEventListener('submit', function (evento) {
    evento.preventDefault();
    const registro = obterRegistroHistorico(registroHistoricoAberto);
    if (!registro) return;
    const novo = {
        motor: numeroMotor(elemento('correcaoHistoricoMotor').value),
        entrada: elemento('correcaoHistoricoEntrada').value,
        saida: elemento('correcaoHistoricoSaida').value,
        omEntrada: omValida(elemento('correcaoHistoricoOM').value),
        omSaida: omValida(elemento('correcaoHistoricoOMSaida').value),
        horas: texto(elemento('correcaoHistoricoHoras').value),
        situacao: elemento('correcaoHistoricoSituacao').value
    };
    const motivo = texto(elemento('correcaoHistoricoMotivo').value);
    if (!novo.motor || !motivo || (novo.entrada && novo.saida && novo.saida < novo.entrada)) {
        mostrarMensagem('mensagemHistorico', 'Verifique motor, datas e motivo.', 'erro'); return;
    }
    const anterior = {...registro};
    if (!window.confirm('Salvar correção histórica?')) return;
    Object.assign(registro, novo, {om: novo.omEntrada});
    revisoes.push({id:gerarId(), tipo:'Correção histórica', registroId:registro.id,
        equipamento:registro.equipamento, anterior, novo, motivo, data:new Date().toISOString()});
    salvarDados(CHAVE_HISTORICO,historico);
    salvarDados(CHAVE_REVISOES,revisoes);
    atualizarTudo(); abrirRevisaoHistorico(registro.id);
    mostrarMensagem('mensagemHistorico','Registro corrigido!','sucesso');
});


function preencherListaRtg() {
    const campo=elemento('equipamentoMovimentacao');
    campo.innerHTML='<option value="">Selecione</option>';
    equipamentos.forEach(function(e) {
        const o=document.createElement('option'); o.value=e.nome;
        o.textContent=e.nome+' | TAG '+e.tag; campo.appendChild(o);
    });
}
function atualizarMotorFormulario() {
    const m=obterMotorAtual(elemento('equipamentoMovimentacao').value);
    elemento('motorAtualFormulario').value=m?m.numero:'Nenhum motor cadastrado';
}
elemento('equipamentoMovimentacao').addEventListener('change',atualizarMotorFormulario);
elemento('botaoLimparFormulario').addEventListener('click',function(){
    elemento('formularioMovimentacao').reset();
    elemento('dataMovimentacao').value=dataAtual(); atualizarMotorFormulario();
});
function localizarPassagemAtiva(equipamento,numero) {
    const lista=historico.filter(r=>r.equipamento===equipamento && numeroMotor(r.motor)===numero && !r.saida);
    return lista.length===1?lista[0]:null;
}
elemento('formularioMovimentacao').addEventListener('submit',function(evento){
    evento.preventDefault();
    const equipamento=elemento('equipamentoMovimentacao').value;
    const tipo=elemento('tipoMovimentacao').value;
    const anterior=obterMotorAtual(equipamento);
    const novo=numeroMotor(elemento('motorInstalado').value);
    const data=elemento('dataMovimentacao').value;
    const om=omValida(elemento('ordemManutencaoFormulario').value);
    const horas=texto(elemento('horimetroMovimentacao').value);
    const situacao=elemento('situacaoMovimentacao').value;
    const observacao=texto(elemento('motivoMovimentacao').value);
    function erro(m){mostrarMensagem('mensagemFormulario',m,'erro');}
    if(!equipamento||!data||!om){erro('Informe RTG, data e OM.');return;}
    if(tipo==='Troca'&&!anterior){erro('Não existe motor atual para trocar.');return;}
    if(tipo==='Instalação'&&anterior){erro('Já existe motor. Use Troca.');return;}
    if(tipo==='Remoção'&&!anterior){erro('Não existe motor para remover.');return;}
    if(tipo!=='Remoção'&&!novo){erro('Informe o novo motor.');return;}
    if(anterior&&anterior.data&&data<anterior.data){erro('Data anterior à instalação atual.');return;}
    if(anterior&&tipo!=='Remoção'&&numeroMotor(anterior.numero)===novo){erro('Novo motor igual ao atual.');return;}
    if(tipo!=='Remoção'&&novo&&motores.some(m=>numeroMotor(m.numero)===novo&&m.equipamento!==equipamento)){
        erro('Motor instalado em outro RTG.');return;
    }
    const abertas=anterior?historico.filter(r=>r.equipamento===equipamento&&numeroMotor(r.motor)===numeroMotor(anterior.numero)&&!r.saida):[];
    if(anterior&&abertas.length!==1){erro('Passagem histórica aberta ausente ou duplicada. Revise o histórico.');return;}
    const passagem=abertas[0];
    if(passagem&&passagem.entrada&&data<passagem.entrada){erro('Data anterior à entrada histórica.');return;}
    if(tipo!=='Remoção'&&historico.some(r=>r.equipamento===equipamento&&numeroMotor(r.motor)===novo&&!r.saida)){
        erro('Já existe passagem aberta para o novo motor.');return;
    }
    if(!window.confirm(tipo+' no '+equipamento+'\nData: '+formatarData(data)+'\nOM: '+om+'\nConfirmar?'))return;
    const id=gerarId();
    const novoHistorico=historico.map(r=>({...r}));
    const novosMotores=motores.filter(m=>m.equipamento!==equipamento).map(m=>({...m}));
    const novasMovimentacoes=[...movimentacoes]; const novasRevisoes=[...revisoes];
    if(passagem){
        const p=novoHistorico.find(r=>r.id===passagem.id); const antes={...p};
        Object.assign(p,{saida:data,omSaida:om,horasSaida:horas,situacao,movimentacaoSaidaId:id});
        novasRevisoes.push({id:gerarId(),tipo:'Encerramento de passagem',registroId:p.id,equipamento,
            anterior:antes,novo:{...p},data:new Date().toISOString(),motivo:'Movimentação '+id});
    }
    if(tipo!=='Remoção'){
        novoHistorico.push({id:gerarId(),equipamento,motor:novo,entrada:data,saida:'',om,
            omEntrada:om,omSaida:'',horasEntrada:horas,horasSaida:'',horas:'',origem:'Portal',
            situacao,observacao,movimentacaoEntradaId:id});
        novosMotores.push({equipamento,numero:novo,data,om,situacao,origem:'Portal',horimetroEntrada:horas});
    }
    novasMovimentacoes.unshift({id,equipamento,tipo,data,motorRetirado:anterior?anterior.numero:'',
        motorInstalado:tipo==='Remoção'?'':novo,om,horimetro:horas,situacao,observacao,modeloHistorico:'passagem-unica'});
    try {
        salvarDados(CHAVE_HISTORICO,novoHistorico);salvarDados(CHAVE_MOTORES,novosMotores);
        salvarDados(CHAVE_MOVIMENTACOES,novasMovimentacoes);salvarDados(CHAVE_REVISOES,novasRevisoes);
    } catch(e){console.error(e);erro('Falha ao salvar. Não repita a operação antes de conferir os dados.');return;}
    historico=novoHistorico;motores=novosMotores;movimentacoes=novasMovimentacoes;revisoes=novasRevisoes;
    atualizarTudo();atualizarMotorFormulario();
    mostrarMensagem('mensagemFormulario','Movimentação registrada!','sucesso');
    elemento('motorInstalado').value='';elemento('motivoMovimentacao').value='';
});


// CSV UTF-8: separador ; ou , e campos entre aspas, inclusive multilinha.
function interpretarCSV(csv) {
    csv=csv.replace(/^\uFEFF/,'');
    const primeira=csv.split(/\r?\n/)[0]||'';
    const sep=(primeira.match(/;/g)||[]).length>=(primeira.match(/,/g)||[]).length?';':',';
    const linhas=[]; let linha=[], campo='', aspas=false;
    for(let i=0;i<csv.length;i++) {
        const c=csv[i];
        if(c==='"') {if(aspas&&csv[i+1]==='"'){campo+='"';i++;}else aspas=!aspas;}
        else if(!aspas&&c===sep){linha.push(campo.trim());campo='';}
        else if(!aspas&&(c==='\n'||c==='\r')){
            if(c==='\r'&&csv[i+1]==='\n')i++;
            linha.push(campo.trim()); if(linha.some(Boolean))linhas.push(linha); linha=[];campo='';
        } else campo+=c;
    }
    if(aspas)throw new Error('CSV com aspas não fechadas.');
    linha.push(campo.trim());if(linha.some(Boolean))linhas.push(linha);return linhas;
}
function normalizarCabecalho(v){return texto(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');}
function normalizarData(v){
    const s=texto(v); if(!s||s==='0'||s==='-')return '';
    let iso=s;const m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
    if(m)iso=m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))throw new Error('Data inválida: '+s);
    const d=new Date(iso+'T00:00:00Z');
    if(isNaN(d.getTime())||d.toISOString().slice(0,10)!==iso)throw new Error('Data inválida: '+s);
    return iso;
}
function normalizarRtg(v){
    const m=texto(v).toUpperCase().match(/^(?:RTG[\s-]*)?(\d{1,2})$/);
    if(!m)return '';const nome='RTG-'+m[1].padStart(2,'0');
    return equipamentos.some(e=>e.nome===nome)?nome:'';
}
function mensagemDados(msg,tipo='sucesso'){mostrarMensagem('mensagemDados',msg,tipo);}
function gravarConjunto(nm,nh,nv,nr){
    // Mantém cópia anterior para tentar reverter falhas de quota.
    const pares=[[CHAVE_MOTORES,nm],[CHAVE_HISTORICO,nh],[CHAVE_MOVIMENTACOES,nv],[CHAVE_REVISOES,nr]];
    const antes=pares.map(([k])=>localStorage.getItem(k));
    try{pares.forEach(([k,v])=>salvarDados(k,v));}
    catch(e){pares.forEach(([k],i)=>{try{if(antes[i]===null)localStorage.removeItem(k);else localStorage.setItem(k,antes[i]);}catch(_){} });throw e;}
    motores=nm;historico=nh;movimentacoes=nv;revisoes=nr;atualizarTudo();
}
// Cria a passagem inicial apenas quando ainda não há passagem aberta correspondente.
elemento('botaoCargaInicial').addEventListener('click',function(){
    const faltantes=motoresIniciais.filter(m=>!obterMotorAtual(m.equipamento));
    if(!faltantes.length){mensagemDados('Todos os motores da carga inicial já estão cadastrados.');return;}
    if(!window.confirm('Carregar '+faltantes.length+' motores ausentes? Cadastros existentes serão preservados.'))return;
    try{
        const nm=motores.map(m=>({...m})), nh=historico.map(r=>({...r}));
        faltantes.forEach(m=>{
            if(nm.some(x=>numeroMotor(x.numero)===numeroMotor(m.numero)))throw new Error('Motor duplicado: '+m.numero);
            nm.push({...m,omEntrada:m.om});
            if(!nh.some(r=>r.equipamento===m.equipamento&&numeroMotor(r.motor)===numeroMotor(m.numero)&&!r.saida))
                nh.push({id:gerarId(),equipamento:m.equipamento,motor:m.numero,entrada:m.data,saida:'',om:m.om,omEntrada:m.om,omSaida:'',horas:'',origem:'Portal',situacao:'A revisar',observacao:'Carga inicial'});
        });
        gravarConjunto(nm,nh,[...movimentacoes],[...revisoes]);
        mensagemDados('Carga concluída: '+faltantes.length+' motores. RTG-02 permanece sem cadastro inicial.');
    }catch(e){mensagemDados(e.message,'erro');}
});
// Cabeçalhos aceitos: equipamento/RTG, motor/número do motor, entrada, saída,
// OM de entrada, OM de saída, horas, observação. Conferir o mapeamento com o CSV real.
elemento('arquivoEngineLog').addEventListener('change',async function(ev){
    const arquivo=ev.target.files[0];if(!arquivo)return;
    try{
        const linhas=interpretarCSV(await arquivo.text());
        if(linhas.length<2)throw new Error('CSV sem registros.');
        const cab=linhas[0].map(normalizarCabecalho);
        const idx=(...nomes)=>cab.findIndex(c=>nomes.includes(c));
        const ie=idx('equipamento','rtg','equipamentortg','tag'), im=idx('motor','numerodomotor','numeromotor','serial','serialmotor','nserie','numerodeserie');
        const it=idx('entrada','dataentrada','datadeentrada','datainstalacao','datadeinstalacao');
        const is=idx('saida','datasaida','datadesaida'), io=idx('omentrada','omdeentrada','om','ordemdemanutencao');
        const ios=idx('omsaida','omdesaida'), ih=idx('horas','horimetro','horasutilizadas'), ib=idx('observacao','observacoes','obs');
        if(ie<0||im<0)throw new Error('Cabeçalhos não reconhecidos. São necessários equipamento/RTG e motor/número do motor.');
        const novos=[];let ignorados=0, invalidos=0;
        const valor=(l,i)=>i<0?'':texto(l[i]);
        const assinatura=r=>[r.equipamento,numeroMotor(r.motor),r.entrada||'',r.saida||'',obterOMEntrada(r),obterOMSaida(r)].join('|');
        const existentes=new Set(historico.map(assinatura));
        for(const l of linhas.slice(1)){
            const equipamento=normalizarRtg(valor(l,ie)),motor=numeroMotor(valor(l,im));
            if(!equipamento||!motor){invalidos++;continue;}
            try{
                const entrada=normalizarData(valor(l,it)),saida=normalizarData(valor(l,is));
                if(entrada&&saida&&saida<entrada)throw new Error('Datas invertidas');
                const omEntrada=omValida(valor(l,io)),omSaida=omValida(valor(l,ios));
                const r={id:gerarId(),equipamento,motor,entrada,saida,om:omEntrada,omEntrada,omSaida,horas:valor(l,ih),observacao:valor(l,ib),origem:'Engine LOG',situacao:'A revisar'};
                const k=assinatura(r);if(existentes.has(k)){ignorados++;continue;}existentes.add(k);novos.push(r);
            }catch(e){invalidos++;}
        }
        if(!novos.length){mensagemDados('Nenhum novo registro. Duplicados: '+ignorados+'; inválidos: '+invalidos+'.','erro');return;}
        if(!window.confirm('Importar '+novos.length+' passagens? Duplicados: '+ignorados+'; inválidos: '+invalidos+'. O motor atual não será alterado.'))return;
        gravarConjunto([...motores],[...historico,...novos],[...movimentacoes],[...revisoes]);
        elemento('resumoEngineLog').textContent='Importados: '+novos.length+' | Duplicados: '+ignorados+' | Inválidos: '+invalidos;
        mensagemDados('Importação concluída. Revise as passagens no histórico.');
    }catch(e){mensagemDados('Falha na importação: '+e.message,'erro');}
    finally{ev.target.value='';}
});
function exportarBackup(){
    const backup={versao:8,exportadoEm:new Date().toISOString(),motores,historico,movimentacoes,revisoes};
    const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;
    a.download='backup-portal-rtg-'+dataAtual()+'.json';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
}
const exportar=elemento('botaoExportarBackup');if(exportar)exportar.addEventListener('click',exportarBackup);


function atualizarIndicadores(){
    elemento('totalRtg').textContent=equipamentos.length;
    elemento('totalMotores').textContent=motores.length;
    elemento('totalRevisar').textContent=motores.filter(m=>m.situacao!=='Confirmado').length;
    elemento('totalHistorico').textContent=historico.length;
}
function atualizarTudo(){
    mostrarEquipamentos(equipamentos);
    mostrarEquipamentos(equipamentos,elemento('listaCadastroEquipamentos'));
    mostrarHistorico();atualizarIndicadores();
}
// Restauração substitui os quatro conjuntos somente após validação e confirmação.
elemento('arquivoBackup').addEventListener('change',async function(ev){
    const arquivo=ev.target.files[0];if(!arquivo)return;
    try{
        const b=JSON.parse(await arquivo.text());
        if(!b||!['motores','historico','movimentacoes','revisoes'].every(k=>Array.isArray(b[k])))throw new Error('Estrutura de backup inválida.');
        if(b.motores.some(m=>!m||!equipamentos.some(e=>e.nome===m.equipamento)||!texto(m.numero))||b.historico.some(r=>!r||!equipamentos.some(e=>e.nome===r.equipamento)||!texto(r.motor)))throw new Error('Backup contém registros inválidos.');
        if(new Set(b.motores.map(m=>m.equipamento)).size!==b.motores.length||new Set(b.motores.map(m=>numeroMotor(m.numero))).size!==b.motores.length)throw new Error('Motores atuais duplicados no backup.');
        if(!window.confirm('Restaurar este backup? Os dados atuais deste navegador serão substituídos. Exporte um backup antes se precisar.'))return;
        const h=b.historico.map(r=>({...r,id:r.id||gerarId()}));
        gravarConjunto(b.motores,h,b.movimentacoes,b.revisoes);prepararHistorico();
        mensagemDados('Backup restaurado.');
    }catch(e){mensagemDados('Falha na restauração: '+e.message,'erro');}
    finally{ev.target.value='';}
});
elemento('botaoApagarDados').addEventListener('click',function(){
    if(!window.confirm('Apagar TODOS os dados locais do Portal neste navegador? Exporte um backup antes.'))return;
    if(!window.confirm('Confirma a exclusão definitiva dos dados locais?'))return;
    try{gravarConjunto([],[],[],[]);elemento('resumoEngineLog').textContent='';mensagemDados('Dados locais apagados.');}
    catch(e){mensagemDados('Falha ao apagar: '+e.message,'erro');}
});
preencherListaRtg();
elemento('dataMovimentacao').value=dataAtual();
atualizarTudo();
