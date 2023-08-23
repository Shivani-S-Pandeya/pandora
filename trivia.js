// DOM global variables

const questionDiv = document.getElementById("question");
const answerDiv = document.getElementById("answer");
const feedbackDiv = document.getElementById("feedback");
let currentQuestion = null;

function getTriviaQuestion() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      //code to fetch random question
      const index = Math.floor(Math.random() * questions.length);
      const question = questions[index];
      if (index > questions.length) {
        reject("An error occurred while fetching the trivia question.");
      } else {
        resolve(question);
      }
    }, 1000);
  });
}

function displayQuestion(triviaQuestion) {
  questionDiv.textContent = triviaQuestion.question;
  answerDiv.value = "";
  feedbackDiv.textContent = "";
}

//handling new question button
document.querySelector("#questionBtn").addEventListener("click", () => {
  getTriviaQuestion()
    .then((question) => {
      currentQuestion = question;
      displayQuestion(question);
    })
    .catch((error) => {
      console.error(error);
    });
});

//Handle the submit button
document.querySelector("#answerBtn").addEventListener("click", () => {
  let feedbackMessage;
  let userAnswer = answerDiv.value.trim().toLowerCase(); //normalize the user input
  console.log(userAnswer, currentQuestion.answer);
  if (currentQuestion && userAnswer === currentQuestion.answer.toLowerCase()) {
    feedbackDiv.style.color = "green";
    feedbackMessage = "your answer is correct";
  } else {
    feedbackDiv.style.color = "red";
    feedbackMessage = "wrong answer";
  }
  feedbackDiv.textContent = feedbackMessage;
});
