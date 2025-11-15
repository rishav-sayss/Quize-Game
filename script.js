const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "HighText Machine Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false },
      { text: "Home Text Making Language", correct: false }
    ]
  },
  {
    question: "Which language is used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "Java", correct: false }
    ]
  },
  {
    question: "Which of the following is a JavaScript framework?",
    answers: [
      { text: "React", correct: true },
      { text: "Django", correct: false },
      { text: "Flask", correct: false },
      { text: "Laravel", correct: false },
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Colorful Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Creative Style Syntax", correct: false },
      { text: "Computer Style Sheet", correct: false }
    ]
  },
  {
    question: "Which tag is used to link JavaScript in HTML?",
    answers: [
      { text: "<js>", correct: false },
      { text: "<javascript>", correct: false },
      { text: "<script>", correct: true },
      { text: "<link>", correct: false }
    ]
  }
];

// console.log(questions.length)
let question = document.querySelector(".question");
let answersbutton = document.querySelector("#answers-button");
let nextbtn = document.querySelector("#next-btn");
let btn = document.querySelectorAll(".btn")

let currentquestionidx = 0;
let score = 0;

function showquestion() {
  answersbutton.textContent = "";
  nextbtn.style.display = "";
  let currentquestion = questions[currentquestionidx]
  let questionno = currentquestionidx + 1;
  question.textContent = questionno + ". " + currentquestion.question;
  currentquestion.answers.forEach((value) => {
    let btns = document.createElement("button")
    btns.textContent = value.text;
    btns.dataset.correct = value.correct;
    answersbutton.append(btns);
    btns.addEventListener("click", function () {
      Array.from(answersbutton.children).forEach((button) => {
        button.disabled = true;
      })
      let selected = btns.dataset.correct === "true"
      if (selected) {
        score++
        btns.style.backgroundColor = "green"
        btns.style.color = "black"
      }
      else {   
            
        btns.style.backgroundColor = "red"
        btns.style.color = "black"
      }
      nextbtn.style.display = "block";
    })
  })
}
showquestion();

function showresult() {
  answersbutton.textContent = "";
  question.textContent = `Quiz Completed! 🎉  
    Your Score: ${score} / ${questions.length}`;
    nextbtn.textContent = "play Again"
}
nextbtn.addEventListener("click", () => {
  if (nextbtn.textContent === "play Again") {
      currentquestionidx = 0;
      score = 0;
      showquestion()
  }
  else {
    currentquestionidx++
   if(currentquestionidx < questions.length){
      showquestion();
   }
   else{
    showresult()
   }
  }

})
