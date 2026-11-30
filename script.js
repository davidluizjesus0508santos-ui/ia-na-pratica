
// CRIADOR DE PROMPTS

function criarPrompt() {
  const objetivo = document.getElementById("objetivo").value.trim();
  const contexto = document.getElementById("contexto").value.trim();
  const formato = document.getElementById("formato").value;

  if (!objetivo) {
    alert("Digite o objetivo do seu prompt!");
    return;
  }

  const texto = `Atue como um especialista.

OBJETIVO:
${objetivo}

CONTEXTO:
${contexto || "Utilize informações relevantes."}

FORMATO DA RESPOSTA:
${formato}

INSTRUÇÕES:
- Seja claro e organizado.
- Utilize exemplos quando necessário.
- Não invente informações.
- Avise quando houver incerteza.`;

  document.getElementById("resultadoPrompt").textContent = texto;
  document.getElementById("resultadoPrompt").classList.remove("hidden");
  document.getElementById("copiarPrompt").classList.remove("hidden");
}

// COPIAR PROMPT

function copiarPromptTexto() {
  const texto = document.getElementById("resultadoPrompt").textContent;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(texto)
      .then(() => alert("Prompt copiado!"))
      .catch(() => alert("Selecione o texto e copie manualmente."));
  } else {
    alert("Selecione o texto e copie manualmente.");
  }
}

// CURIOSIDADES

const curiosidades = [
  "A inteligência artificial é estudada há décadas e ganhou força como campo de pesquisa na década de 1950.",
  "Existem sistemas de IA capazes de reconhecer padrões em imagens.",
  "A IA generativa consegue produzir textos e imagens.",
  "Aprendizado de máquina é uma das principais áreas da inteligência artificial.",
  "A qualidade dos dados pode influenciar os resultados de um sistema de IA.",
  "A inteligência artificial também é utilizada em pesquisas científicas.",
  "Nem toda automação utiliza inteligência artificial."
];

function novaCuriosidade() {
  const indice = Math.floor(Math.random() * curiosidades.length);
  document.getElementById("curiosidade").textContent =
    curiosidades[indice];
}

// QUIZ

const perguntas = [
  {
    pergunta:"O que significa IA?",
    opcoes:["Internet Avançada","Inteligência Artificial","Informação Automática"],
    correta:1
  },
  {
    pergunta:"Qual é uma aplicação da inteligência artificial?",
    opcoes:["Reconhecimento de imagens","Uma cadeira comum","Uma folha de papel"],
    correta:0
  },
  {
    pergunta:"O que é um prompt?",
    opcoes:["Um computador","Uma instrução enviada à IA","Um sistema operacional"],
    correta:1
  },
  {
    pergunta:"A IA pode cometer erros?",
    opcoes:["Não, nunca","Sim, pode gerar informações incorretas","Somente aos domingos"],
    correta:1
  },
  {
    pergunta:"O que é aprendizado de máquina?",
    opcoes:["Uma área da IA que identifica padrões em dados","Um teclado","Um navegador"],
    correta:0
  },
  {
    pergunta:"A IA deve ser utilizada com responsabilidade?",
    opcoes:["Sim","Não","Nunca"],
    correta:0
  },
  {
    pergunta:"O que devemos fazer antes de compartilhar uma informação gerada por IA?",
    opcoes:["Compartilhar imediatamente","Verificar se é confiável","Ignorar a fonte"],
    correta:1
  }
];

let atual = 0;
let pontos = 0;
let respondido = false;

function carregarPergunta() {
  respondido = false;

  const p = perguntas[atual];

  document.getElementById("pergunta").textContent =
    `Pergunta ${atual + 1}/${perguntas.length}: ${p.pergunta}`;

  document.getElementById("feedback").textContent = "";
  document.getElementById("proxima").classList.add("hidden");

  const opcoes = document.getElementById("opcoes");
  opcoes.innerHTML = "";

  p.opcoes.forEach((opcao,index) => {
    const botao = document.createElement("button");
    botao.className = "option";
    botao.textContent = opcao;
    botao.onclick = () => responder(index);
    opcoes.appendChild(botao);
  });
}

function responder(indice) {
  if (respondido) return;

  respondido = true;

  const p = perguntas[atual];

  if (indice === p.correta) {
    pontos++;
    document.getElementById("feedback").textContent =
      "Resposta correta!";
  } else {
    document.getElementById("feedback").textContent =
      "Resposta incorreta. A correta é: " + p.opcoes[p.correta];
  }

  document.querySelectorAll(".option").forEach(botao => {
    botao.disabled = true;
  });

  document.getElementById("pontuacao").textContent =
    `Pontuação: ${pontos}/${perguntas.length}`;

  if (atual < perguntas.length - 1) {
    document.getElementById("proxima").classList.remove("hidden");
  } else {
    document.getElementById("feedback").textContent +=
      ` Resultado final: ${pontos} de ${perguntas.length}!`;

    document.getElementById("reiniciar").classList.remove("hidden");
  }
}

function proximaPergunta() {
  atual++;
  carregarPergunta();
}

function reiniciarQuiz() {
  atual = 0;
  pontos = 0;

  document.getElementById("pontuacao").textContent = "Pontuação: 0";
  document.getElementById("reiniciar").classList.add("hidden");

  carregarPergunta();
}

carregarPergunta();
