const perguntas = [
  {
    pergunta: "Qual região brasileira é conhecida pela Floresta Amazônica?",
    respostas: [
      { texto: "Norte", correta: true },
      { texto: "Sul", correta: false },
      { texto: "Sudeste", correta: false },
      { texto: "Nordeste", correta: false },
    ],
  },
  {
    pergunta: "Onde se localiza o Pantanal?",
    respostas: [
      { texto: "Centro-Oeste", correta: true },
      { texto: "Sudeste", correta: false },
      { texto: "Norte", correta: false },
      { texto: "Sul", correta: false },
    ],
  },
  {
    pergunta: "Qual região é famosa pelo carnaval de Salvador?",
    respostas: [
      { texto: "Nordeste", correta: true },
      { texto: "Sul", correta: false },
      { texto: "Centro-Oeste", correta: false },
      { texto: "Sudeste", correta: false },
    ],
  },
  {
    pergunta: "Onde fica a cidade de São Paulo?",
    respostas: [
      { texto: "Sudeste", correta: true },
      { texto: "Sul", correta: false },
      { texto: "Nordeste", correta: false },
      { texto: "Norte", correta: false },
    ],
  },
  {
    pergunta: "Qual região é conhecida por ser a mais fria do Brasil?",
    respostas: [
      { texto: "Sul", correta: true },
      { texto: "Centro-Oeste", correta: false },
      { texto: "Norte", correta: false },
      { texto: "Nordeste", correta: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-button");

let perguntaAtual = 0;

function iniciarJogo() {
  perguntaAtual = 0;
  nextButton.innerText = "Próxima";
  mostrarPergunta();
}

function mostrarPergunta() {
  limparRespostas();
  const pergunta = perguntas[perguntaAtual];
  questionElement.innerText = pergunta.pergunta;

  pergunta.respostas.forEach((resposta) => {
    const button = document.createElement("button");
    button.innerText = resposta.texto;
    button.classList.add("btn");
    if (resposta.correta) {
      button.dataset.correta = resposta.correta;
    }
    button.addEventListener("click", selecionarResposta);
    answerButtonsElement.appendChild(button);
  });
}

function limparRespostas() {
  nextButton.style.display = "none";
  while (answerButtonsElement.firstChild) {
    answerButtonsElement.removeChild(answerButtonsElement.firstChild);
  }
}

function selecionarResposta(e) {
  const botaoSelecionado = e.target;
  const correta = botaoSelecionado.dataset.correta === "true";

  Array.from(answerButtonsElement.children).forEach((botao) => {
    if (botao.dataset.correta === "true") {
      botao.style.backgroundColor = "lightgreen";
    } else {
      botao.style.backgroundColor = "salmon";
    }
    botao.disabled = true;
  });

  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  perguntaAtual++;
  if (perguntaAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    finalizarJogo();
  }
});

function finalizarJogo() {
  questionElement.innerText = "Parabéns! Você completou o quiz!";
  limparRespostas();
  nextButton.innerText = "Recomeçar";
  nextButton.style.display = "block";
  nextButton.addEventListener("click", iniciarJogo);
}

iniciarJogo();
