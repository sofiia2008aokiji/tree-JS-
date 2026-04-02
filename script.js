const tree = {
  q1: {
    question: "Gay?",
    yes: "q2",
    no: "result:LIAR!!!"
  },
  q2: {
    question: "Jew?",
    yes: "q3",
    no: "result:WRONG!!!"
  },
  q3: {
    question: "Sosal?",
    yes: "result:Good job",
    no: "result:Aren't u gay?"
  }
};

const overlay       = document.getElementById('overlay');
const dialog        = document.getElementById('dialog');
const questionText  = document.getElementById('questionText');
const yesBtn        = document.getElementById('yesBtn');
const noBtn         = document.getElementById('noBtn');
const resultDialog  = document.getElementById('resultDialog');
const resultText    = document.getElementById('resultText');
const startBtn      = document.getElementById('startBtn');
const restartBtn    = document.getElementById('restartBtn');

function showQuestion(nodeId) {
  const node = tree[nodeId];

  if (!node) return;

  questionText.textContent = node.question;
  dialog.style.display = 'block';
  overlay.style.display = 'block';
  resultDialog.style.display = 'none';

  yesBtn.onclick = () => handleAnswer(node.yes);

  noBtn.onclick = () => handleAnswer(node.no);
}

function handleAnswer(next) {
  if (next.startsWith('result:')) {
    const message = next.replace('result:', '');
    dialog.style.display = 'none';
    resultDialog.style.display = 'block';
    resultText.textContent = message;
  } else {
    showQuestion(next);
  }
}

startBtn.onclick = () => showQuestion('q1');

restartBtn.onclick = () => {
  overlay.style.display = 'none';
  dialog.style.display = 'none';
  resultDialog.style.display = 'none';
};