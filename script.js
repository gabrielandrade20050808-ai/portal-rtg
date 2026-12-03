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
   MOTORES ATUAIS DA CARGA INICIAL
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
   CHAVES DO ARMAZENAMENTO
================================================== */

const CHAVE_MOTORES = "portalRtg_motores";
const CHAVE_HISTORICO = "portalRtg_historico";
const CHAVE_MOVIMENTACOES = "portalRtg_movimentacoes";


/* ==================================================
   LEITURA E GRAVAÇÃO
================================================== */

function lerDados(chave) {
    try {
        const conteudo = localStorage.getItem(chave);

        if (!conteudo) {
            return [];
        }

        const dados = JSON.parse(conteudo);

        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        console.error("Erro ao consultar os dados:", erro);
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

let equipamentoAberto = "";


/* ==================================================
   ATALHO PARA ELEMENTOS
================================================== */

function elemento(id) {
    return document.getElementById(id);
}


/* ==================================================
   MAPA DAS TELAS E BOTÕES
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
        mostrarEquipamentos(
            equipamentos,
            elemento("listaCadastroEquipamentos")
        );
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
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

function obterMotorAtual(nomeEquipamento) {
    return motores.find(function (motor) {
        return motor.equipamento === nomeEquipamento;
    });
}


function formatarData(data) {
    if (!data || data === "-" || data === "0") {
        return "-";
    }

    const partes = data.split("-");

    if (partes.length === 3) {
        return (
            partes[2] +
            "/" +
            partes[1] +
            "/" +
            partes[0]
        );
    }

    return data;
}


function contarPassagens(nomeEquipamento) {
    const importadas = historico.filter(
        function (registro) {
            return (
                registro.equipamento === nomeEquipamento
            );
        }
    ).length;

    const novas = movimentacoes.filter(
        function (registro) {
            return (
                registro.equipamento === nomeEquipamento
            );
        }
    ).length;

    return importadas + novas;
}


/* ==================================================
   CARTÕES DOS EQUIPAMENTOS
================================================== */

function criarCartaoEquipamento(equipamento) {
    const motor =
        obterMotorAtual(equipamento.nome);

    const cartao =
        document.createElement("article");

    cartao.className = "equipamento";
    cartao.tabIndex = 0;


    const titulo =
        document.createElement("h3");

    titulo.textContent = equipamento.nome;


    const fabricante =
        document.createElement("p");

    fabricante.textContent =
        "Fabricante: " +
        equipamento.fabricante;


    const tag =
        document.createElement("p");

    tag.textContent =
        "TAG: " +
        equipamento.tag;


    const motorTexto =
        document.createElement("strong");

    motorTexto.className = "motor-cartao";

    motorTexto.textContent = motor
        ? "Motor atual: " + motor.numero
        : "Motor atual: Não cadastrado";


    const status =
        document.createElement("span");

    status.className = "status";

    if (!motor) {
        status.classList.add(
            "status-sem-motor"
        );

        status.textContent =
            "Sem motor cadastrado";
    } else if (
        motor.situacao === "Confirmado"
    ) {
        status.classList.add(
            "status-confirmado"
        );

        status.textContent =
            "Confirmado";
    } else {
        status.classList.add(
            "status-revisar"
        );

        status.textContent =
            "A revisar";
    }


    const quantidade =
        document.createElement("p");

    quantidade.textContent =
        contarPassagens(equipamento.nome) +
        " registro(s) histórico(s)";


    cartao.appendChild(titulo);
    cartao.appendChild(fabricante);
    cartao.appendChild(tag);
    cartao.appendChild(motorTexto);
    cartao.appendChild(status);
    cartao.appendChild(quantidade);


    cartao.addEventListener(
        "click",
        function () {
            abrirDetalhes(equipamento);
        }
    );


    cartao.addEventListener(
        "keydown",
        function (evento) {
            if (
                evento.key === "Enter" ||
                evento.key === " "
            ) {
                evento.preventDefault();
                abrirDetalhes(equipamento);
            }
        }
    );


    return cartao;
}


function mostrarEquipamentos(
    lista,
    destino
) {
    const alvo =
        destino ||
        elemento("listaEquipamentos");

    alvo.innerHTML = "";


    if (lista.length === 0) {
        const mensagem =
            document.createElement("p");

        mensagem.textContent =
            "Nenhum equipamento encontrado.";

        alvo.appendChild(mensagem);
        return;
    }


    lista.forEach(function (equipamento) {
        alvo.appendChild(
            criarCartaoEquipamento(
                equipamento
            )
        );
    });
}


/* ==================================================
   PESQUISA DE EQUIPAMENTOS
================================================== */

elemento("campoPesquisa").addEventListener(
    "input",
    function (evento) {
        const termo =
            evento.target.value
                .trim()
                .toLowerCase();

        const resultado =
            equipamentos.filter(
                function (equipamento) {
                    const motor =
                        obterMotorAtual(
                            equipamento.nome
                        );

                    const texto = [
                        equipamento.nome,
                        equipamento.fabricante,
                        equipamento.tag,
                        motor
                            ? motor.numero
                            : ""
                    ]
                        .join(" ")
                        .toLowerCase();

                    return texto.includes(termo);
                }
            );

        mostrarEquipamentos(resultado);
    }
);


/* ==================================================
   MODAL DE DETALHES
================================================== */

function abrirDetalhes(equipamento) {
    equipamentoAberto = equipamento.nome;

    const motor =
        obterMotorAtual(equipamento.nome);

    const registros =
        historico.filter(
            function (registro) {
                return (
                    registro.equipamento ===
                    equipamento.nome
                );
            }
        );

    const movimentos =
        movimentacoes.filter(
            function (registro) {
                return (
                    registro.equipamento ===
                    equipamento.nome
                );
            }
        );


    elemento("tituloModal").textContent =
        equipamento.nome;

    elemento("subtituloModal").textContent =
        equipamento.fabricante +
        " | TAG " +
        equipamento.tag;


    elemento("motorAtual").textContent =
        motor
            ? motor.numero
            : "Não cadastrado";


    elemento("situacaoMotor").textContent =
        motor
            ? motor.situacao
            : "Sem dados";


    elemento(
        "ultimaMovimentacao"
    ).textContent =
        motor
            ? formatarData(motor.data)
            : "Sem dados";


    elemento(
        "ordemManutencao"
    ).textContent =
        motor && motor.om
            ? motor.om
            : "Sem dados";


    elemento(
        "quantidadePassagens"
    ).textContent =
        registros.length +
        movimentos.length;


    elemento(
        "quantidadeAlertas"
    ).textContent =
        registros.filter(
            function (registro) {
                return (
                    registro.situacao ===
                    "Alerta"
                );
            }
        ).length;


    elemento("fundoModal")
        .classList.add("aberto");

    elemento("fundoModal")
        .setAttribute(
            "aria-hidden",
            "false"
        );
}


function fecharDetalhes() {
    elemento("fundoModal")
        .classList.remove("aberto");

    elemento("fundoModal")
        .setAttribute(
            "aria-hidden",
            "true"
        );
}


elemento("botaoFecharModal")
    .addEventListener(
        "click",
        fecharDetalhes
    );


elemento("fundoModal")
    .addEventListener(
        "click",
        function (evento) {
            if (
                evento.target ===
                elemento("fundoModal")
            ) {
                fecharDetalhes();
            }
        }
    );


elemento("botaoVerHistoricoModal")
    .addEventListener(
        "click",
        function () {
            fecharDetalhes();

            elemento(
                "pesquisaHistorico"
            ).value = equipamentoAberto;

            abrirTela("historico");
        }
    );


elemento("botaoMovimentarModal")
    .addEventListener(
        "click",
        function () {
            fecharDetalhes();
            abrirTela("movimentar");

            elemento(
                "equipamentoMovimentacao"
            ).value = equipamentoAberto;

            atualizarMotorFormulario();
        }
    );


/* ==================================================
   HISTÓRICO UNIFICADO
================================================== */

function criarRegistrosDoPortal() {
    const resultado = [];

    movimentacoes.forEach(
        function (movimentacao) {

            if (
                movimentacao.motorRetirado
            ) {
                resultado.push({
                    equipamento:
                        movimentacao.equipamento,

                    motor:
                        movimentacao.motorRetirado,

                    entrada: "",

                    saida:
                        movimentacao.data,

                    om:
                        movimentacao.om,

                    horas:
                        movimentacao.horimetro,

                    origem: "Portal",

                    situacao:
                        movimentacao.situacao,

                    observacao:
                        movimentacao.observacao
                });
            }


            if (
                movimentacao.motorInstalado
            ) {
                resultado.push({
                    equipamento:
                        movimentacao.equipamento,

                    motor:
                        movimentacao.motorInstalado,

                    entrada:
                        movimentacao.data,

                    saida: "",

                    om:
                        movimentacao.om,

                    horas:
                        movimentacao.horimetro,

                    origem: "Portal",

                    situacao:
                        movimentacao.situacao,

                    observacao:
                        movimentacao.observacao
                });
            }
        }
    );

    return resultado;
}


function obterHistoricoUnificado() {
    return historico.concat(
        criarRegistrosDoPortal()
    );
}


/* ==================================================
   TABELA DO HISTÓRICO
================================================== */

function criarEtiqueta(situacao) {
    const etiqueta =
        document.createElement("span");

    etiqueta.className = "etiqueta";
    etiqueta.textContent = situacao;


    if (situacao === "Confirmado") {
        etiqueta.classList.add(
            "etiqueta-confirmado"
        );
    } else if (
        situacao === "Alerta"
    ) {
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


function mostrarHistorico() {
    const termo =
        elemento("pesquisaHistorico")
            .value
            .trim()
            .toLowerCase();


    const origem =
        elemento("filtroOrigem").value;


    const situacao =
        elemento("filtroSituacao").value;


    const registros =
        obterHistoricoUnificado()
            .filter(
                function (registro) {
                    const texto = [
                        registro.equipamento,
                        registro.motor,
                        registro.om,
                        registro.observacao
                    ]
                        .join(" ")
                        .toLowerCase();


                    const correspondeTexto =
                        texto.includes(termo);


                    const correspondeOrigem =
                        origem === "" ||
                        registro.origem === origem;


                    const correspondeSituacao =
                        situacao === "" ||
                        registro.situacao ===
                            situacao;


                    return (
                        correspondeTexto &&
                        correspondeOrigem &&
                        correspondeSituacao
                    );
                }
            );


    const corpo =
        elemento("corpoHistorico");

    corpo.innerHTML = "";


    if (registros.length === 0) {
        const linha =
            document.createElement("tr");

        const celula =
            document.createElement("td");

        celula.colSpan = 8;

        celula.textContent =
            "Nenhum registro encontrado.";

        linha.appendChild(celula);
        corpo.appendChild(linha);

        return;
    }


    registros.forEach(
        function (registro) {
            const linha =
                document.createElement("tr");


            const valores = [
                registro.equipamento,
                registro.motor,
                formatarData(
                    registro.entrada
                ),
                formatarData(
                    registro.saida
                ),
                registro.om || "-",
                registro.horas || "-",
                registro.origem
            ];


            valores.forEach(
                function (valor) {
                    const celula =
                        document.createElement(
                            "td"
                        );

                    celula.textContent =
                        valor;

                    linha.appendChild(
                        celula
                    );
                }
            );


            const celulaSituacao =
                document.createElement("td");


            celulaSituacao.appendChild(
                criarEtiqueta(
                    registro.situacao
                )
            );


            linha.appendChild(
                celulaSituacao
            );


            corpo.appendChild(linha);
        }
    );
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
   FORMULÁRIO DE MOVIMENTAÇÃO
================================================== */

function preencherListaRtg() {
    const campo =
        elemento(
            "equipamentoMovimentacao"
        );

    campo.innerHTML =
        '<option value="">Selecione</option>';


    equipamentos.forEach(
        function (equipamento) {
            const opcao =
                document.createElement(
                    "option"
                );

            opcao.value =
                equipamento.nome;


            opcao.textContent =
                equipamento.nome +
                " | TAG " +
                equipamento.tag;


            campo.appendChild(opcao);
        }
    );
}


function atualizarMotorFormulario() {
    const nomeEquipamento =
        elemento(
            "equipamentoMovimentacao"
        ).value;


    const motor =
        obterMotorAtual(nomeEquipamento);


    elemento(
        "motorAtualFormulario"
    ).value =
        motor
            ? motor.numero
            : "Nenhum motor cadastrado";
}


elemento(
    "equipamentoMovimentacao"
).addEventListener(
    "change",
    atualizarMotorFormulario
);


function mostrarMensagem(
    id,
    texto,
    tipo
) {
    const campo = elemento(id);

    campo.textContent = texto;

    campo.className =
        "mensagem-formulario " +
        tipo;
}


elemento(
    "botaoLimparFormulario"
).addEventListener(
    "click",
    function () {
        elemento(
            "formularioMovimentacao"
        ).reset();

        elemento(
            "dataMovimentacao"
        ).value =
            new Date()
                .toISOString()
                .slice(0, 10);

        atualizarMotorFormulario();
    }
);


elemento(
    "formularioMovimentacao"
).addEventListener(
    "submit",
    function (evento) {
        evento.preventDefault();


        const equipamento =
            elemento(
                "equipamentoMovimentacao"
            ).value;


        const tipo =
            elemento(
                "tipoMovimentacao"
            ).value;


        const motorAnterior =
            obterMotorAtual(equipamento);


        const motorNovo =
            elemento("motorInstalado")
                .value
                .trim()
                .toUpperCase();


        const data =
            elemento(
                "dataMovimentacao"
            ).value;


        const om =
            elemento(
                "ordemManutencaoFormulario"
            ).value.trim();


        const horimetro =
            elemento(
                "horimetroMovimentacao"
            ).value.trim();


        const situacao =
            elemento(
                "situacaoMovimentacao"
            ).value;


        const observacao =
            elemento(
                "motivoMovimentacao"
            ).value.trim();


        if (!equipamento) {
            mostrarMensagem(
                "mensagemFormulario",
                "Selecione o equipamento.",
                "erro"
            );

            return;
        }


        if (
            tipo !== "Remoção" &&
            motorNovo === ""
        ) {
            mostrarMensagem(
                "mensagemFormulario",
                "Informe o motor instalado.",
                "erro"
            );

            return;
        }


        if (
            motorNovo &&
            motores.some(
                function (motor) {
                    return (
                        motor.numero ===
                            motorNovo &&
                        motor.equipamento !==
                            equipamento
                    );
                }
            )
        ) {
            mostrarMensagem(
                "mensagemFormulario",
                "Este motor já está ativo em outro RTG.",
                "erro"
            );

            return;
        }


        const movimentacao = {
            id: Date.now(),

            equipamento:
                equipamento,

            tipo:
                tipo,

            data:
                data,

            motorRetirado:
                motorAnterior
                    ? motorAnterior.numero
                    : "",

            motorInstalado:
                tipo === "Remoção"
                    ? ""
                    : motorNovo,

            om:
                om,

            horimetro:
                horimetro,

            situacao:
                situacao,

            observacao:
                observacao
        };


        movimentacoes.unshift(
            movimentacao
        );


        motores =
            motores.filter(
                function (motor) {
                    return (
                        motor.equipamento !==
                        equipamento
                    );
                }
            );


        if (tipo !== "Remoção") {
            motores.push({
                equipamento:
                    equipamento,

                numero:
                    motorNovo,

                data:
                    data,

                om:
                    om,

                situacao:
                    situacao,

                origem:
                    "Portal"
            });
        }


        salvarDados(
            CHAVE_MOTORES,
            motores
        );


        salvarDados(
            CHAVE_MOVIMENTACOES,
            movimentacoes
        );


        mostrarMensagem(
            "mensagemFormulario",
            "Movimentação registrada com sucesso.",
            "sucesso"
        );


        elemento(
            "motorInstalado"
        ).value = "";


        elemento(
            "ordemManutencaoFormulario"
        ).value = "";


        elemento(
            "horimetroMovimentacao"
        ).value = "";


        elemento(
            "motivoMovimentacao"
        ).value = "";


        atualizarMotorFormulario();
        atualizarTudo();
    }
);


/* ==================================================
   INTERPRETAÇÃO DO CSV
================================================== */

function detectarSeparador(linha) {
    const quantidadePontoVirgula =
        (linha.match(/;/g) || []).length;

    const quantidadeVirgula =
        (linha.match(/,/g) || []).length;


    return quantidadePontoVirgula >=
        quantidadeVirgula
        ? ";"
        : ",";
}


function interpretarLinhaCSV(
    linha,
    separador
) {
    const resultado = [];

    let campo = "";
    let dentroDeAspas = false;


    for (
        let indice = 0;
        indice < linha.length;
        indice++
    ) {
        const caractere =
            linha[indice];


        if (caractere === '"') {
            if (
                dentroDeAspas &&
                linha[indice + 1] === '"'
            ) {
                campo += '"';
                indice++;
            } else {
                dentroDeAspas =
                    !dentroDeAspas;
            }
        } else if (
            caractere === separador &&
            !dentroDeAspas
        ) {
            resultado.push(
                campo.trim()
            );

            campo = "";
        } else {
            campo += caractere;
        }
    }


    resultado.push(
        campo.trim()
    );


    return resultado;
}


function interpretarCSV(texto) {
    const linhas =
        texto
            .replace(/^\uFEFF/, "")
            .split(/\r?\n/)
            .filter(
                function (linha) {
                    return (
                        linha.trim() !== ""
                    );
                }
            );


    if (linhas.length === 0) {
        return [];
    }


    const separador =
        detectarSeparador(
            linhas[0]
        );


    return linhas.map(
        function (linha) {
            return interpretarLinhaCSV(
                linha,
                separador
            );
        }
    );
}


/* ==================================================
   NORMALIZAÇÃO DOS CABEÇALHOS E DATAS
================================================== */

function normalizarCabecalho(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(
            /[\u0300-\u036f]/g,
            ""
        )
        .toLowerCase()
        .replace(
            /[^a-z0-9]/g,
            ""
        );
}


function normalizarData(valor) {
    if (
        !valor ||
        valor === "-" ||
        valor === "0"
    ) {
        return "";
    }


    const texto =
        String(valor).trim();


    if (
        /^\d{4}-\d{2}-\d{2}/
            .test(texto)
    ) {
        return texto.slice(0, 10);
    }


    const partes =
        texto.split(/[\/.\-]/);


    if (partes.length === 3) {
        if (
            partes[0].length === 4
        ) {
            return (
                partes[0] +
                "-" +
                partes[1].padStart(
                    2,
                    "0"
                ) +
                "-" +
                partes[2].padStart(
                    2,
                    "0"
                )
            );
        }


        return (
            partes[2] +
            "-" +
            partes[1].padStart(
                2,
                "0"
            ) +
            "-" +
            partes[0].padStart(
                2,
                "0"
            )
        );
    }


    return texto;
}


/* ==================================================
   IMPORTAÇÃO DA ABA ENGINE LOG
================================================== */

elemento(
    "arquivoEngineLog"
).addEventListener(
    "change",
    function (evento) {
        const arquivo =
            evento.target.files[0];


        if (!arquivo) {
            return;
        }


        const leitor =
            new FileReader();


        leitor.onload =
            function () {
                try {
                    const linhas =
                        interpretarCSV(
                            leitor.result
                        );


                    if (
                        linhas.length < 2
                    ) {
                        throw new Error(
                            "O arquivo não possui registros."
                        );
                    }


                    const cabecalhos =
                        linhas[0].map(
                            normalizarCabecalho
                        );


                    function indiceColuna(
                        nomes
                    ) {
                        for (
                            const nome
                            of nomes
                        ) {
                            const indice =
                                cabecalhos.indexOf(
                                    normalizarCabecalho(
                                        nome
                                    )
                                );


                            if (
                                indice >= 0
                            ) {
                                return indice;
                            }
                        }


                        return -1;
                    }


                    const colunas = {
                        tipo: indiceColuna([
                            "Type",
                            "Tipo"
                        ]),

                        equipamento:
                            indiceColuna([
                                "Equipment",
                                "Equipamento"
                            ]),

                        motor:
                            indiceColuna([
                                "Serial number",
                                "Serial Number",
                                "Numero de serie",
                                "Número de série"
                            ]),

                        omEntrada:
                            indiceColuna([
                                "Entry MO",
                                "Entry OM",
                                "OM entrada"
                            ]),

                        dataEntrada:
                            indiceColuna([
                                "Entry date",
                                "Data entrada"
                            ]),

                        horasEntrada:
                            indiceColuna([
                                "Entry hours",
                                "Horas entrada"
                            ]),

                        dataSaida:
                            indiceColuna([
                                "Out date",
                                "Exit date",
                                "Data saida",
                                "Data saída"
                            ]),

                        horasSaida:
                            indiceColuna([
                                "Out hours",
                                "Exit hours",
                                "Horas saida",
                                "Horas saída"
                            ]),

                        horasUsadas:
                            indiceColuna([
                                "Used Hours",
                                "Horas utilizadas"
                            ]),

                        observacao:
                            indiceColuna([
                                "OBS",
                                "Observation",
                                "Observacao",
                                "Observação"
                            ])
                    };


                    if (
                        colunas.equipamento < 0 ||
                        colunas.motor < 0
                    ) {
                        throw new Error(
                            "Não encontrei as colunas Equipment e Serial number."
                        );
                    }


                    const chavesExistentes =
                        new Set();


                    historico.forEach(
                        function (registro) {
                            const chave = [
                                registro.equipamento,
                                registro.motor,
                                registro.entrada,
                                registro.saida,
                                registro.om
                            ].join("|");


                            chavesExistentes.add(
                                chave
                            );
                        }
                    );


                    let importados = 0;
                    let duplicados = 0;
                    let ignorados = 0;
                    let alertas = 0;


                    linhas
                        .slice(1)
                        .forEach(
                            function (linha) {

                                if (
                                    colunas.tipo >= 0
                                ) {
                                    const tipo =
                                        String(
                                            linha[
                                                colunas.tipo
                                            ] || ""
                                        )
                                            .trim()
                                            .toUpperCase();


                                    if (
                                        tipo !== "TR"
                                    ) {
                                        return;
                                    }
                                }


                                const equipamentoOriginal =
                                    String(
                                        linha[
                                            colunas.equipamento
                                        ] || ""
                                    )
                                        .trim()
                                        .toUpperCase();


                                if (
                                    !/^TR-\d{2}$/
                                        .test(
                                            equipamentoOriginal
                                        )
                                ) {
                                    ignorados++;
                                    return;
                                }


                                const equipamento =
                                    equipamentoOriginal
                                        .replace(
                                            "TR-",
                                            "RTG-"
                                        );


                                const motor =
                                    String(
                                        linha[
                                            colunas.motor
                                        ] || ""
                                    )
                                        .trim()
                                        .toUpperCase();


                                if (
                                    !motor ||
                                    motor === "0" ||
                                    motor === "-" ||
                                    motor ===
                                        "SEM MOTOR"
                                ) {
                                    ignorados++;
                                    return;
                                }


                                const entrada =
                                    normalizarData(
                                        linha[
                                            colunas.dataEntrada
                                        ] || ""
                                    );


                                const saida =
                                    normalizarData(
                                        linha[
                                            colunas.dataSaida
                                        ] || ""
                                    );


                                const om =
                                    colunas.omEntrada >= 0
                                        ? String(
                                            linha[
                                                colunas.omEntrada
                                            ] || ""
                                        ).trim()
                                        : "";


                                const horasEntrada =
                                    colunas.horasEntrada >= 0
                                        ? String(
                                            linha[
                                                colunas.horasEntrada
                                            ] || ""
                                        ).trim()
                                        : "";


                                const horasSaida =
                                    colunas.horasSaida >= 0
                                        ? String(
                                            linha[
                                                colunas.horasSaida
                                            ] || ""
                                        ).trim()
                                        : "";


                                const horasUsadas =
                                    colunas.horasUsadas >= 0
                                        ? String(
                                            linha[
                                                colunas.horasUsadas
                                            ] || ""
                                        ).trim()
                                        : "";


                                const observacao =
                                    colunas.observacao >= 0
                                        ? String(
                                            linha[
                                                colunas.observacao
                                            ] || ""
                                        ).trim()
                                        : "";


                                let situacao =
                                    "A revisar";


                                const numerosHoras = [
                                    horasEntrada,
                                    horasSaida,
                                    horasUsadas
                                ]
                                    .map(
                                        function (valor) {
                                            return Number(
                                                String(
                                                    valor ||
                                                        ""
                                                )
                                                    .replace(
                                                        /\./g,
                                                        ""
                                                    )
                                                    .replace(
                                                        ",",
                                                        "."
                                                    )
                                            );
                                        }
                                    )
                                    .filter(
                                        function (valor) {
                                            return Number.isFinite(
                                                valor
                                            );
                                        }
                                    );


                                const possuiHoraNegativa =
                                    numerosHoras.some(
                                        function (valor) {
                                            return valor < 0;
                                        }
                                    );


                                const dataInconsistente =
                                    entrada &&
                                    saida &&
                                    saida < entrada;


                                if (
                                    possuiHoraNegativa ||
                                    dataInconsistente
                                ) {
                                    situacao =
                                        "Alerta";

                                    alertas++;
                                }


                                const chave = [
                                    equipamento,
                                    motor,
                                    entrada,
                                    saida,
                                    om
                                ].join("|");


                                if (
                                    chavesExistentes
                                        .has(chave)
                                ) {
                                    duplicados++;
                                    return;
                                }


                                chavesExistentes.add(
                                    chave
                                );


                                historico.push({
                                    equipamento:
                                        equipamento,

                                    motor:
                                        motor,

                                    entrada:
                                        entrada,

                                    saida:
                                        saida,

                                    om:
                                        om === "0"
                                            ? ""
                                            : om,

                                    horas:
                                        horasUsadas ||
                                        horasEntrada,

                                    horasEntrada:
                                        horasEntrada,

                                    horasSaida:
                                        horasSaida,

                                    origem:
                                        "Engine LOG",

                                    situacao:
                                        situacao,

                                    observacao:
                                        observacao
                                });


                                importados++;
                            }
                        );


                    salvarDados(
                        CHAVE_HISTORICO,
                        historico
                    );


                    atualizarTudo();


                    elemento(
                        "resumoEngineLog"
                    ).textContent =
                        importados +
                        " importados, " +
                        duplicados +
                        " duplicados ignorados, " +
                        ignorados +
                        " inválidos ou fora dos RTGs e " +
                        alertas +
                        " alertas.";


                    mostrarMensagem(
                        "mensagemDados",
                        "Engine LOG importado com sucesso. Exporte um backup agora.",
                        "sucesso"
                    );
                } catch (erro) {
                    mostrarMensagem(
                        "mensagemDados",
                        "Não foi possível importar: " +
                            erro.message +
                            " Salve somente a aba Engine LOG como CSV UTF-8.",
                        "erro"
                    );
                }


                evento.target.value = "";
            };


        leitor.readAsText(
            arquivo,
            "UTF-8"
        );
    }
);


/* ==================================================
   CARGA DOS MOTORES ATUAIS
================================================== */

elemento(
    "botaoCargaInicial"
).addEventListener(
    "click",
    function () {
        if (
            motores.length > 0
        ) {
            const confirmar =
                window.confirm(
                    "Já existem motores atuais. Deseja substituir pela carga inicial da planilha?"
                );


            if (!confirmar) {
                return;
            }
        }


        motores =
            motoresIniciais.map(
                function (motor) {
                    return {
                        equipamento:
                            motor.equipamento,

                        numero:
                            motor.numero,

                        data:
                            motor.data,

                        om:
                            motor.om,

                        situacao:
                            motor.situacao,

                        origem:
                            motor.origem
                    };
                }
            );


        salvarDados(
            CHAVE_MOTORES,
            motores
        );


        atualizarTudo();


        mostrarMensagem(
            "mensagemDados",
            motores.length +
                " motores atuais foram carregados como A revisar. O RTG-02 permaneceu sem motor.",
            "sucesso"
        );
    }
);


/* ==================================================
   BACKUP
================================================== */

elemento(
    "botaoExportarBackup"
).addEventListener(
    "click",
    function () {
        const backup = {
            versao: 3,

            exportadoEm:
                new Date()
                    .toISOString(),

            motores:
                motores,

            historico:
                historico,

            movimentacoes:
                movimentacoes
        };


        const texto =
            JSON.stringify(
                backup,
                null,
                2
            );


        const arquivo =
            new Blob(
                [texto],
                {
                    type:
                        "application/json"
                }
            );


        const endereco =
            URL.createObjectURL(
                arquivo
            );


        const link =
            document.createElement("a");


        link.href = endereco;


        link.download =
            "backup-portal-rtg-" +
            new Date()
                .toISOString()
                .slice(0, 10) +
            ".json";


        document.body.appendChild(
            link
        );


        link.click();
        link.remove();


        URL.revokeObjectURL(
            endereco
        );
    }
);


/* ==================================================
   RESTAURAÇÃO DO BACKUP
================================================== */

elemento(
    "arquivoBackup"
).addEventListener(
    "change",
    function (evento) {
        const arquivo =
            evento.target.files[0];


        if (!arquivo) {
            return;
        }


        const leitor =
            new FileReader();


        leitor.onload =
            function () {
                try {
                    const backup =
                        JSON.parse(
                            leitor.result
                        );


                    if (
                        !Array.isArray(
                            backup.motores
                        ) ||
                        !Array.isArray(
                            backup.movimentacoes
                        )
                    ) {
                        throw new Error(
                            "Estrutura inválida"
                        );
                    }


                    const confirmar =
                        window.confirm(
                            "A importação substituirá todos os dados atuais. Deseja continuar?"
                        );


                    if (!confirmar) {
                        evento.target.value = "";
                        return;
                    }


                    motores =
                        backup.motores;


                    historico =
                        Array.isArray(
                            backup.historico
                        )
                            ? backup.historico
                            : [];


                    movimentacoes =
                        backup.movimentacoes;


                    salvarDados(
                        CHAVE_MOTORES,
                        motores
                    );


                    salvarDados(
                        CHAVE_HISTORICO,
                        historico
                    );


                    salvarDados(
                        CHAVE_MOVIMENTACOES,
                        movimentacoes
                    );


                    atualizarTudo();


                    mostrarMensagem(
                        "mensagemDados",
                        "Backup restaurado com sucesso.",
                        "sucesso"
                    );
                } catch (erro) {
                    mostrarMensagem(
                        "mensagemDados",
                        "O arquivo não é um backup válido do Portal RTG.",
                        "erro"
                    );
                }


                evento.target.value = "";
            };


        leitor.readAsText(
            arquivo
        );
    }
);


/* ==================================================
   APAGAR DADOS
================================================== */

elemento(
    "botaoApagarDados"
).addEventListener(
    "click",
    function () {
        const confirmar =
            window.confirm(
                "Esta ação apagará motores atuais, histórico e movimentações deste navegador. Deseja continuar?"
            );


        if (!confirmar) {
            return;
        }


        motores = [];
        historico = [];
        movimentacoes = [];


        localStorage.removeItem(
            CHAVE_MOTORES
        );


        localStorage.removeItem(
            CHAVE_HISTORICO
        );


        localStorage.removeItem(
            CHAVE_MOVIMENTACOES
        );


        elemento(
            "resumoEngineLog"
        ).textContent = "";


        atualizarTudo();


        mostrarMensagem(
            "mensagemDados",
            "Os dados locais foram apagados.",
            "sucesso"
        );
    }
);


/* ==================================================
   INDICADORES
================================================== */

function atualizarIndicadores() {
    elemento(
        "totalRtg"
    ).textContent =
        equipamentos.length;


    elemento(
        "totalMotores"
    ).textContent =
        motores.length;


    elemento(
        "totalRevisar"
    ).textContent =
        motores.filter(
            function (motor) {
                return (
                    motor.situacao !==
                    "Confirmado"
                );
            }
        ).length;


    elemento(
        "totalHistorico"
    ).textContent =
        obterHistoricoUnificado()
            .length;
}


/* ==================================================
   ATUALIZAÇÃO GERAL
================================================== */

function atualizarTudo() {
    mostrarEquipamentos(
        equipamentos
    );


    mostrarEquipamentos(
        equipamentos,
        elemento(
            "listaCadastroEquipamentos"
        )
    );


    mostrarHistorico();
    atualizarIndicadores();
}


/* ==================================================
   INICIALIZAÇÃO
================================================== */

preencherListaRtg();


elemento(
    "dataMovimentacao"
).value =
    new Date()
        .toISOString()
        .slice(0, 10);


atualizarTudo();
