let currentQuestionIndex = 0;
let score = 0;
let timer = 60;
let interval;

const questions = [];
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score-value');
const timerDisplay = document.getElementById('time');
const nextButton = document.getElementById('next-btn');

// 读取题库数据
fetch('questions.json')
  .then(response => response.json())
  .then(data => {
    questions.push(...data);
    displayQuestion();
    startTimer();
  })
  .catch(error => console.error("题库加载失败:", error));

function displayQuestion() {
  const question = questions[currentQuestionIndex];
  questionText.textContent = question.question;
  optionsContainer.innerHTML = '';

  question.options.forEach(option => {
    const li = document.createElement('li');
    li.textContent = option;
    li.onclick = () => checkAnswer(option);
    optionsContainer.appendChild(li);
  });
}

function checkAnswer(selectedOption) {
  const correctAnswer = questions[currentQuestionIndex].answer;
  if (selectedOption === correctAnswer) {
    score++;
    scoreDisplay.textContent = score;
  }
  nextButton.disabled = false;  // Enable the next button
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    displayQuestion();
    nextButton.disabled = true; // Disable the next button until a choice is made
  } else {
    clearInterval(interval);
    alert('游戏结束！你得到了 ' + score + ' 分！');
  }
}

function startTimer() {
  interval = setInterval(() => {
    timer--;
    timerDisplay.textContent = timer;
    if (timer <= 0) {
      clearInterval(interval);
      alert('时间到！游戏结束！你得到了 ' + score + ' 分！');
    }
  }, 1000);
}
