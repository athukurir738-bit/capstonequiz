const quizData = [
{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Home Tool Markup Language",
"Hyper Tool Machine Language"
],
answer:"Hyper Text Markup Language"
},
{
question:"Which language is used for styling web pages?",
options:["HTML","JavaScript","CSS","Python"],
answer:"CSS"
},
{
question:"Which company developed Java?",
options:["Apple","Sun Microsystems","Google","Microsoft"],
answer:"Sun Microsystems"
},
{
question:"Which method stores data in browser permanently?",
options:["sessionStorage","cookies","localStorage","cache"],
answer:"localStorage"
},
{
question:"Which keyword is used for asynchronous functions?",
options:["await","async","promise","fetch"],
answer:"async"
}
];

const state = {
currentQuestion:0,
score:0,
selected:false
};

const question = document.getElementById("question");
const options = document.getElementById("options");
const score = document.getElementById("score");
const progress = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");

let bestScore =
localStorage.getItem("bestScore") || 0;

document.getElementById("bestScore").textContent =
bestScore;

function renderQuestion(){

state.selected = false;

let q = quizData[state.currentQuestion];

question.textContent = q.question;

progress.textContent =
`${state.currentQuestion + 1}/${quizData.length}`;

options.innerHTML = "";

q.options.forEach(option => {

const btn = document.createElement("button");

btn.classList.add("option");

btn.textContent = option;

btn.onclick = () => checkAnswer(btn, option);

options.appendChild(btn);
});
}

function checkAnswer(button, option){

if(state.selected) return;

state.selected = true;

const correct =
quizData[state.currentQuestion].answer;

document
.querySelectorAll(".option")
.forEach(btn => {

btn.disabled = true;

if(btn.textContent === correct){
btn.classList.add("correct");
}
});

if(option === correct){
state.score++;
score.textContent = state.score;
}
else{
button.classList.add("wrong");
}
}

nextBtn.addEventListener("click",()=>{

if(state.currentQuestion < quizData.length -1){

state.currentQuestion++;

renderQuestion();

}else{

if(state.score > bestScore){

bestScore = state.score;

localStorage.setItem(
"bestScore",
bestScore
);

document.getElementById(
"bestScore"
).textContent = bestScore;

}

question.textContent =
`Quiz Finished! Score: ${state.score}/${quizData.length}`;

options.innerHTML = "";

nextBtn.style.display="none";
}
});

renderQuestion();