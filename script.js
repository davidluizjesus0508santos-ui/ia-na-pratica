
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.classList.add("message", type);
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAnswer(question) {
  const q = question.toLowerCase();

  if (q.includes("microlins")) {
    return "A Microlins é uma rede brasileira de escolas de cursos profissionalizantes. Ela oferece cursos em áreas como informática, administração e desenvolvimento profissional.";
  }

  if (q.includes("machine learning")) {
    return "Machine Learning, ou aprendizado de máquina, é uma área da inteligência artificial em que computadores aprendem padrões a partir de dados.";
  }

  if (q.includes("deep learning")) {
    return "Deep Learning é uma técnica de inteligência artificial que utiliza redes neurais artificiais com várias camadas para aprender padrões complexos.";
  }

  if (q.includes("inteligência artificial") || q.includes("inteligencia artificial") || q === "ia") {
    return "Inteligência Artificial é uma área da tecnologia que desenvolve sistemas capazes de realizar tarefas que normalmente exigem habilidades humanas, como reconhecer imagens, compreender textos e identificar padrões.";
  }

  if (q.includes("chatgpt")) {
    return "O ChatGPT é um assistente de inteligência artificial desenvolvido pela OpenAI. Ele pode explicar assuntos, responder perguntas e ajudar na criação de conteúdos.";
  }

  if (q.includes("prompt")) {
    return "Prompt é uma instrução ou pergunta enviada a uma inteligência artificial. Quanto mais clara e específica for a instrução, melhor poderá ser a resposta.";
  }

  if (q.includes("olá") || q.includes("ola") || q.includes("oi")) {
    return "Olá! Seja bem-vindo ao IA na Prática! Qual assunto sobre tecnologia você quer conhecer?";
  }

  if (q.includes("obrigado") || q.includes("obrigada")) {
    return "Por nada! Continue explorando e aprendendo. Conhecimento é uma ferramenta poderosa!";
  }

  return "Essa é uma ótima pergunta! Minha versão atual é uma demonstração educativa e ainda não está conectada a uma API de inteligência artificial. Experimente perguntar sobre IA, Microlins, Machine Learning, Deep Learning ou prompts.";
}

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const question = chatInput.value.trim();

  if (!question) return;

  addMessage(question, "user-message");
  chatInput.value = "";

  const answer = getAnswer(question);

  setTimeout(function() {
    addMessage(answer, "bot-message");
  }, 400);
});

const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quizResult");

quizOptions.forEach(function(option) {
  option.addEventListener("click", function() {
    const correct = option.dataset.answer === "true";

    quizOptions.forEach(function(button) {
      button.disabled = true;
    });

    if (correct) {
      quizResult.textContent = "Resposta correta! Você acertou!";
      quizResult.style.color = "#55d99a";
    } else {
      quizResult.textContent = "Não foi dessa vez! A resposta correta é Inteligência Artificial.";
      quizResult.style.color = "#ff8585";
    }
  });
});
