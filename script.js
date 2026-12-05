
// ==========================================
// IA NA PRÁTICA - VERSÃO 2.0
// ==========================================


// ==========================================
// CRIADOR DE PROMPTS
// ==========================================

function criarPrompt() {
  const objetivo = document.getElementById("objetivo").value.trim();
  const contexto = document.getElementById("contexto").value.trim();
  const formato = document.getElementById("formato").value;
  const publico = document.getElementById("publico").value;

  if (!objetivo) {
    alert("Digite o objetivo do seu prompt!");
    document.getElementById("objetivo").focus();
    return;
  }

  const texto = `Atue como um especialista no assunto solicitado.

OBJETIVO:
${objetivo}

CONTEXTO:
${contexto || "Utilize informações relevantes para compreender o objetivo."}

PÚBLICO-ALVO:
${publico}

FORMATO DA RESPOSTA:
${formato}

INSTRUÇÕES:
- Utilize linguagem adequada ao público.
- Seja claro, organizado e objetivo.
- Apresente exemplos quando necessário.
- Não invente informações ou fontes.
- Avise quando houver incerteza.
- Organize a resposta para facilitar a compreensão.
- Incentive o pensamento crítico.

Agora desenvolva a resposta seguindo todas essas orientações.`;

  const resultado = document.getElementById("resultadoPrompt");
  const copiar = document.getElementById("copiarPrompt");

  resultado.textContent = texto;
  resultado.classList.remove("hidden");
  copiar.classList.remove("hidden");
}


// ==========================================
// COPIAR PROMPT
// ==========================================

async function copiarPromptTexto() {
  const texto = document.getElementById("resultadoPrompt").textContent;

  if (!texto.trim()) {
    alert("Gere um prompt primeiro!");
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
    } else {
      const campo = document.createElement("textarea");

      campo.value = texto;
      campo.style.position = "fixed";
      campo.style.opacity = "0";

      document.body.appendChild(campo);
      campo.select();

      const sucesso = document.execCommand("copy");
      campo.remove();

      if (!sucesso) {
        throw new Error("Não foi possível copiar.");
      }
    }

    alert("Prompt copiado com sucesso!");
  } catch (erro) {
    alert("Não foi possível copiar automaticamente. Selecione o texto e copie manualmente.");
  }
}


// ==========================================
// CURIOSIDADES
// ==========================================

const curiosidades = [
  "A inteligência artificial ganhou força como campo de pesquisa na década de 1950.",

  "Existem sistemas de IA capazes de reconhecer padrões em imagens.",

  "A IA generativa consegue produzir textos, imagens e outros conteúdos.",

  "Aprendizado de máquina é uma das principais áreas da inteligência artificial.",

  "A qualidade dos dados pode influenciar os resultados de um sistema de IA.",

  "A inteligência artificial também é utilizada em pesquisas científicas.",

  "Nem toda automação utiliza inteligência artificial.",

  "Alguns sistemas de IA conseguem identificar diferentes idiomas.",

  "A inteligência artificial pode auxiliar na previsão do tempo.",

  "Existem ferramentas de IA utilizadas para apoiar o aprendizado escolar.",

  "A IA pode ajudar pesquisadores a analisar grandes quantidades de dados.",

  "Um prompt é uma instrução fornecida a uma ferramenta de inteligência artificial.",

  "A IA pode auxiliar na identificação de padrões em exames médicos.",

  "Os algoritmos são conjuntos de instruções utilizados para resolver problemas.",

  "A inteligência artificial está presente em diversos sistemas de recomendação.",

  "A revisão humana continua sendo importante ao utilizar conteúdos gerados por IA.",

  "A IA pode ser utilizada para auxiliar na tradução de idiomas.",

  "O reconhecimento de voz é uma aplicação da inteligência artificial.",

  "A privacidade é um cuidado importante ao utilizar ferramentas digitais.",

  "O pensamento crítico ajuda a avaliar informações produzidas por inteligência artificial."
];

let ultimaCuriosidade = -1;

function novaCuriosidade() {
  let indice;

  do {
    indice = Math.floor(Math.random() * curiosidades.length);
  } while (
    indice === ultimaCuriosidade &&
    curiosidades.length > 1
  );

  ultimaCuriosidade = indice;

  document.getElementById("curiosidade").textContent =
    curiosidades[indice];
}


// ==========================================
// BANCO DE PERGUNTAS DO QUIZ
// ==========================================

const perguntas = [
  {
    pergunta: "O que significa IA?",
    opcoes: [
      "Internet Avançada",
      "Inteligência Artificial",
      "Informação Automática"
    ],
    correta: 1
  },
  {
    pergunta: "Qual é uma aplicação da inteligência artificial?",
    opcoes: [
      "Reconhecimento de imagens",
      "Uma cadeira comum",
      "Uma folha de papel"
    ],
    correta: 0
  },
  {
    pergunta: "O que é um prompt?",
    opcoes: [
      "Um computador",
      "Uma instrução enviada à IA",
      "Um sistema operacional"
    ],
    correta: 1
  },
  {
    pergunta: "A inteligência artificial pode cometer erros?",
    opcoes: [
      "Não, nunca",
      "Sim, pode gerar informações incorretas",
      "Somente aos domingos"
    ],
    correta: 1
  },
  {
    pergunta: "O que é aprendizado de máquina?",
    opcoes: [
      "Uma área da IA que identifica padrões em dados",
      "Um teclado",
      "Um navegador"
    ],
    correta: 0
  },
  {
    pergunta: "A IA deve ser utilizada com responsabilidade?",
    opcoes: [
      "Sim",
      "Não",
      "Nunca"
    ],
    correta: 0
  },
  {
    pergunta: "O que devemos fazer antes de compartilhar uma informação gerada por IA?",
    opcoes: [
      "Compartilhar imediatamente",
      "Verificar se é confiável",
      "Ignorar a fonte"
    ],
    correta: 1
  },
  {
    pergunta: "Qual destas opções é um exemplo de IA generativa?",
    opcoes: [
      "Uma calculadora simples",
      "Uma ferramenta que cria textos a partir de instruções",
      "Uma lâmpada comum"
    ],
    correta: 1
  },
  {
    pergunta: "O que são algoritmos?",
    opcoes: [
      "Conjuntos de instruções para resolver problemas",
      "Tipos de monitores",
      "Peças de computador"
    ],
    correta: 0
  },
  {
    pergunta: "Por que devemos proteger nossos dados pessoais?",
    opcoes: [
      "Porque não são importantes",
      "Para preservar nossa privacidade e segurança",
      "Para compartilhar com qualquer pessoa"
    ],
    correta: 1
  },
  {
    pergunta: "A inteligência artificial pode auxiliar na educação?",
    opcoes: [
      "Sim, pode apoiar o aprendizado",
      "Não, nunca",
      "Somente em jogos"
    ],
    correta: 0
  },
  {
    pergunta: "O que é reconhecimento de voz?",
    opcoes: [
      "Identificação e interpretação da fala por sistemas",
      "Uma peça de computador",
      "Um tipo de impressora"
    ],
    correta: 0
  },
  {
    pergunta: "Qual é a importância do pensamento crítico?",
    opcoes: [
      "Aceitar qualquer informação",
      "Analisar e questionar informações",
      "Evitar aprender coisas novas"
    ],
    correta: 1
  },
  {
    pergunta: "A IA substitui completamente a criatividade humana?",
    opcoes: [
      "Sim, em todas as situações",
      "Não, a criatividade humana continua importante",
      "A criatividade não existe"
    ],
    correta: 1
  },
  {
    pergunta: "Qual é uma atitude responsável ao utilizar IA?",
    opcoes: [
      "Confiar em todas as respostas",
      "Compartilhar dados pessoais sem cuidado",
      "Verificar informações e utilizar a tecnologia com consciência"
    ],
    correta: 2
  }
];


// ==========================================
// SISTEMA DO QUIZ
// ==========================================

let atual = 0;
let pontos = 0;
let respondido = false;
let quizIniciado = false;

function iniciarQuiz() {
  atual = 0;
  pontos = 0;
  respondido = false;
  quizIniciado = true;

  document.getElementById("iniciarQuiz").classList.add("hidden");
  document.getElementById("reiniciar").classList.add("hidden");
  document.getElementById("resultadoQuiz").classList.add("hidden");

  carregarPergunta();
}


function carregarPergunta() {
  respondido = false;

  const p = perguntas[atual];

  document.getElementById("pergunta").textContent =
    `Pergunta ${atual + 1}: ${p.pergunta}`;

  document.getElementById("progresso").textContent =
    `${atual + 1}/${perguntas.length}`;

  document.getElementById("barraProgresso").style.width =
    `${(atual / perguntas.length) * 100}%`;

  document.getElementById("feedback").textContent = "";

  document.getElementById("proxima").classList.add("hidden");

  document.getElementById("pontuacao").textContent =
    `Pontuação: ${pontos}/${perguntas.length}`;

  document.getElementById("resultadoQuiz").classList.add("hidden");

  const opcoes = document.getElementById("opcoes");

  opcoes.innerHTML = "";

  p.opcoes.forEach((opcao, index) => {
    const botao = document.createElement("button");

    botao.className = "option";
    botao.textContent = opcao;

    botao.addEventListener("click", () => {
      responder(index);
    });

    opcoes.appendChild(botao);
  });
}


// ==========================================
// CORREÇÃO DAS RESPOSTAS
// ==========================================

function responder(indice) {
  if (respondido || !quizIniciado) return;

  respondido = true;

  const p = perguntas[atual];

  const botoes = document.querySelectorAll(".option");

  const feedback = document.getElementById("feedback");

  if (indice === p.correta) {
    pontos++;

    feedback.textContent = "Resposta correta! Muito bem!";
    feedback.style.color = "#31c982";

  } else {
    feedback.textContent =
      `Resposta incorreta. A correta é: ${p.opcoes[p.correta]}`;

    feedback.style.color = "#ed6565";
  }

  botoes.forEach((botao, index) => {
    botao.disabled = true;

    if (index === p.correta) {
      botao.classList.add("correct");
    }

    if (index === indice && indice !== p.correta) {
      botao.classList.add("wrong");
    }
  });

  document.getElementById("pontuacao").textContent =
    `Pontuação: ${pontos}/${perguntas.length}`;

  if (atual < perguntas.length - 1) {
    document.getElementById("proxima").classList.remove("hidden");
  } else {
    finalizarQuiz();
  }
}


// ==========================================
// PRÓXIMA PERGUNTA
// ==========================================

function proximaPergunta() {
  if (!respondido || atual >= perguntas.length - 1) return;

  atual++;

  carregarPergunta();
}


// ==========================================
// RESULTADO FINAL
// ==========================================

function finalizarQuiz() {
  document.getElementById("barraProgresso").style.width = "100%";

  document.getElementById("progresso").textContent =
    `${perguntas.length}/${perguntas.length}`;

  document.getElementById("proxima").classList.add("hidden");

  const porcentagem = Math.round(
    (pontos / perguntas.length) * 100
  );

  let classificacao;
  let mensagem;

  if (porcentagem >= 90) {
    classificacao = "Excelente!";
    mensagem = "Você demonstrou um ótimo domínio sobre inteligência artificial.";

  } else if (porcentagem >= 70) {
    classificacao = "Muito bom!";
    mensagem = "Você tem um bom conhecimento sobre o assunto.";

  } else if (porcentagem >= 50) {
    classificacao = "Bom trabalho!";
    mensagem = "Você está aprendendo. Continue estudando.";

  } else {
    classificacao = "Continue aprendendo!";
    mensagem = "Cada tentativa é uma oportunidade de aprender algo novo.";
  }

  const resultado = document.getElementById("resultadoQuiz");

  resultado.innerHTML = `
    <h3>${classificacao}</h3>
    <p>Você acertou <strong>${pontos}</strong> de ${perguntas.length} perguntas.</p>
    <p>Seu aproveitamento foi de <strong>${porcentagem}%</strong>.</p>
    <p>${mensagem}</p>
  `;

  resultado.classList.remove("hidden");

  document.getElementById("feedback").textContent =
    "Quiz concluído!";

  document.getElementById("feedback").style.color = "var(--cyan)";

  document.getElementById("reiniciar").classList.remove("hidden");

  quizIniciado = false;
}


// ==========================================
// REINICIAR QUIZ
// ==========================================

function reiniciarQuiz() {
  atual = 0;
  pontos = 0;
  respondido = false;
  quizIniciado = true;

  document.getElementById("reiniciar").classList.add("hidden");

  document.getElementById("resultadoQuiz").classList.add("hidden");

  carregarPergunta();
}
