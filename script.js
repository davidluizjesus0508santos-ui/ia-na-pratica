
// ==========================================
// IA NA PRÁTICA 3.0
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
- Seja claro e objetivo.
- Apresente exemplos quando necessário.
- Não invente informações ou fontes.
- Avise quando houver incerteza.
- Incentive o pensamento crítico.

Agora desenvolva a resposta seguindo essas orientações.`;

  document.getElementById("resultadoPrompt").textContent = texto;
  document.getElementById("resultadoPrompt").classList.remove("hidden");
  document.getElementById("copiarPrompt").classList.remove("hidden");
}


// ==========================================
// COPIAR PROMPT
// ==========================================

async function copiarPromptTexto() {
  const texto = document.getElementById("resultadoPrompt").textContent;

  try {
    await navigator.clipboard.writeText(texto);
    alert("Prompt copiado com sucesso!");
  } catch (erro) {
    const campo = document.createElement("textarea");
    campo.value = texto;
    document.body.appendChild(campo);
    campo.select();

    const sucesso = document.execCommand("copy");
    campo.remove();

    alert(sucesso ? "Prompt copiado!" : "Não foi possível copiar.");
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
  "O pensamento crítico ajuda a avaliar informações produzidas por IA."
];

let ultimaCuriosidade = -1;

function novaCuriosidade() {
  let indice;

  do {
    indice = Math.floor(Math.random() * curiosidades.length);
  } while (indice === ultimaCuriosidade);

  ultimaCuriosidade = indice;

  document.getElementById("curiosidade").textContent =
    curiosidades[indice];
}


// ==========================================
// ASSISTENTE EDUCATIVO
// ==========================================

// ATENÇÃO:
// Esta versão utiliza respostas programadas.
// Não é uma IA conectada a um modelo externo.

const conhecimentos = [
  {
    palavras: ["microlins"],
    resposta: "A Microlins é uma rede brasileira de escolas de cursos profissionalizantes. Ela oferece formações em áreas como informática, tecnologia, administração e desenvolvimento profissional. É um exemplo de instituição voltada à capacitação."
  },
  {
    palavras: ["o que é ia", "inteligencia artificial", "inteligência artificial"],
    resposta: "Inteligência Artificial, ou IA, é uma área da tecnologia que desenvolve sistemas capazes de realizar tarefas que normalmente exigem capacidades humanas, como reconhecer imagens, interpretar textos, identificar padrões e responder perguntas."
  },
  {
    palavras: ["machine learning", "aprendizado de maquina", "aprendizado de máquina"],
    resposta: "Machine Learning, ou aprendizado de máquina, é uma área da inteligência artificial. Ela permite que sistemas identifiquem padrões em dados e utilizem esses padrões para realizar previsões ou classificações."
  },
  {
    palavras: ["prompt", "prompts"],
    resposta: "Um prompt é uma instrução enviada a uma ferramenta de inteligência artificial. Um bom prompt apresenta objetivo, contexto e formato desejado. Quanto mais clara for a instrução, maiores são as chances de receber uma resposta útil."
  },
  {
    palavras: ["ia na escola", "ia na educação", "educacao", "educação"],
    resposta: "A inteligência artificial pode ajudar na educação explicando conteúdos, criando exercícios, organizando informações e apoiando pesquisas. Porém, ela deve ser utilizada como ferramenta de aprendizagem, e não como substituta do pensamento do estudante."
  },
  {
    palavras: ["robotica", "robótica", "robô", "robo"],
    resposta: "A robótica é uma área que combina conhecimentos de engenharia, eletrônica e programação para criar robôs. A inteligência artificial pode ajudar alguns robôs a interpretar informações e tomar decisões."
  },
  {
    palavras: ["algoritmo", "algoritmos"],
    resposta: "Um algoritmo é uma sequência organizada de instruções para resolver um problema ou executar uma tarefa. Receitas, instruções e programas de computador podem seguir uma lógica algorítmica."
  },
  {
    palavras: ["ia generativa", "generativa"],
    resposta: "IA generativa é uma tecnologia capaz de produzir novos conteúdos, como textos, imagens, áudios e códigos, com base em padrões aprendidos durante seu treinamento."
  },
  {
    palavras: ["chatgpt"],
    resposta: "O ChatGPT é um assistente de inteligência artificial desenvolvido pela OpenAI. Ele pode ajudar a explicar assuntos, organizar ideias, responder perguntas e apoiar atividades de estudo."
  },
  {
    palavras: ["seguranca", "segurança", "privacidade", "dados pessoais"],
    resposta: "Segurança digital envolve proteger informações e dispositivos. Evite compartilhar senhas, endereço, documentos ou outros dados pessoais em ferramentas digitais. Também é importante verificar a confiabilidade das informações."
  },
  {
    palavras: ["pensamento critico", "pensamento crítico"],
    resposta: "Pensamento crítico é a capacidade de analisar informações, questionar afirmações e avaliar evidências antes de chegar a uma conclusão. Ele é essencial para utilizar a inteligência artificial com responsabilidade."
  },
  {
    palavras: ["historia", "história"],
    resposta: "A inteligência artificial começou a se desenvolver como campo de pesquisa na década de 1950. Desde então, avançou bastante e passou a ser utilizada em diferentes áreas, como saúde, educação, ciência e comunicação."
  },
  {
    palavras: ["vantagens", "beneficios", "benefícios"],
    resposta: "Entre as vantagens da inteligência artificial estão a análise rápida de informações, a automação de tarefas, o apoio à pesquisa e a possibilidade de personalizar experiências de aprendizagem. Mesmo assim, seus resultados precisam ser avaliados."
  },
  {
    palavras: ["desvantagens", "riscos", "problemas"],
    resposta: "A inteligência artificial também apresenta desafios: pode produzir informações incorretas, reproduzir preconceitos presentes nos dados e gerar preocupações sobre privacidade. Por isso, é importante utilizá-la com responsabilidade."
  },
  {
    palavras: ["obrigado", "obrigada", "valeu"],
    resposta: "Por nada! Continue explorando o universo da tecnologia. Aprender é um processo contínuo!"
  },
  {
    palavras: ["oi", "olá", "ola", "bom dia", "boa tarde", "boa noite"],
    resposta: "Olá! Seja bem-vindo ao IA na Prática! Sou seu assistente educativo. Posso ajudar com assuntos de inteligência artificial, tecnologia e aprendizagem."
  }
];

function gerarResposta(pergunta) {
  const texto = pergunta
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  const conhecimento = conhecimentos.find(item =>
    item.palavras.some(palavra => {
      const termo = palavra
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      return texto.includes(termo);
    })
  );

  if (conhecimento) {
    return conhecimento.resposta;
  }

  if (texto.includes("quem e voce") || texto.includes("quem é você")) {
    return "Sou o Assistente Educativo do projeto IA na Prática. Minha função é apresentar explicações simples sobre tecnologia e inteligência artificial.";
  }

  return "Essa pergunta ainda não está no meu banco de conhecimentos. Tente perguntar sobre inteligência artificial, prompts, robótica, algoritmos, segurança digital ou tecnologia na educação. Estou em uma versão demonstrativa e minhas respostas são programadas.";
}


// ==========================================
// CHAT
// ==========================================

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function adicionarMensagem(texto, tipo) {
  const mensagem = document.createElement("div");

  mensagem.className = `message ${tipo}`;
  mensagem.textContent = texto;

  chatMessages.appendChild(mensagem);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function enviarPergunta(pergunta) {
  const texto = pergunta.trim();

  if (!texto) return;

  adicionarMensagem(texto, "user");

  const resposta = gerarResposta(texto);

  adicionarMensagem(resposta, "bot");
}

chatForm.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const pergunta = chatInput.value.trim();

  if (!pergunta) return;

  enviarPergunta(pergunta);
  chatInput.value = "";
  chatInput.focus();
});

function perguntaRapida(pergunta) {
  enviarPergunta(pergunta);
}

function limparChat() {
  chatMessages.innerHTML = "";

  adicionarMensagem(
    "Conversa reiniciada! Qual assunto você quer aprender agora?",
    "bot"
  );
}


// ==========================================
// BANCO DE PERGUNTAS DO QUIZ
// ==========================================

const perguntas = [
  {
    pergunta: "O que significa IA?",
    opcoes: ["Internet Avançada", "Inteligência Artificial", "Informação Automática"],
    correta: 1
  },
  {
    pergunta: "Qual é uma aplicação da inteligência artificial?",
    opcoes: ["Reconhecimento de imagens", "Uma cadeira comum", "Uma folha de papel"],
    correta: 0
  },
  {
    pergunta: "O que é um prompt?",
    opcoes: ["Um computador", "Uma instrução enviada à IA", "Um sistema operacional"],
    correta: 1
  },
  {
    pergunta: "A inteligência artificial pode cometer erros?",
    opcoes: ["Não, nunca", "Sim, pode gerar informações incorretas", "Somente aos domingos"],
    correta: 1
  },
  {
    pergunta: "O que é aprendizado de máquina?",
    opcoes: ["Uma área da IA que identifica padrões em dados", "Um teclado", "Um navegador"],
    correta: 0
  },
  {
    pergunta: "A IA deve ser utilizada com responsabilidade?",
    opcoes: ["Sim", "Não", "Nunca"],
    correta: 0
  },
  {
    pergunta: "O que devemos fazer antes de compartilhar uma informação gerada por IA?",
    opcoes: ["Compartilhar imediatamente", "Verificar se é confiável", "Ignorar a fonte"],
    correta: 1
  },
  {
    pergunta: "Qual destas opções é um exemplo de IA generativa?",
    opcoes: ["Uma calculadora simples", "Uma ferramenta que cria textos a partir de instruções", "Uma lâmpada comum"],
    correta: 1
  },
  {
    pergunta: "O que são algoritmos?",
    opcoes: ["Conjuntos de instruções para resolver problemas", "Tipos de monitores", "Peças de computador"],
    correta: 0
  },
  {
    pergunta: "Por que devemos proteger nossos dados pessoais?",
    opcoes: ["Porque não são importantes", "Para preservar nossa privacidade e segurança", "Para compartilhar com qualquer pessoa"],
    correta: 1
  },
  {
    pergunta: "A inteligência artificial pode auxiliar na educação?",
    opcoes: ["Sim, pode apoiar o aprendizado", "Não, nunca", "Somente em jogos"],
    correta: 0
  },
  {
    pergunta: "O que é reconhecimento de voz?",
    opcoes: ["Identificação e interpretação da fala por sistemas", "Uma peça de computador", "Um tipo de impressora"],
    correta: 0
  },
  {
    pergunta: "Qual é a importância do pensamento crítico?",
    opcoes: ["Aceitar qualquer informação", "Analisar e questionar informações", "Evitar aprender coisas novas"],
    correta: 1
  },
  {
    pergunta: "A IA substitui completamente a criatividade humana?",
    opcoes: ["Sim, em todas as situações", "Não, a criatividade humana continua importante", "A criatividade não existe"],
    correta: 1
  },
  {
    pergunta: "Qual é uma atitude responsável ao utilizar IA?",
    opcoes: ["Confiar em todas as respostas", "Compartilhar dados pessoais sem cuidado", "Verificar informações e utilizar a tecnologia com consciência"],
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

    botao.addEventListener("click", () => responder(index));

    opcoes.appendChild(botao);
  });
}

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

  document.getElementById("feedback").textContent = "Quiz concluído!";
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
