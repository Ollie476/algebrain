let questionBtn;
let mainTag;
let hasAnswered = false;

document.addEventListener("DOMContentLoaded", () => {
    questionBtn = document.getElementById("question-btn");
    questionBtn.onclick = toggleAnswer;

    mainTag = document.getElementsByTagName("main")[0];
});

function toggleAnswer() {
    if (hasAnswered) {
        const el = document.getElementById("answer-box");
        el.remove();
        hasAnswered = false; // need to add a closing animation
    }
    else {
        const answerBox = document.createElement("div");
        answerBox.id = "answer-box";
        answerBox.innerText = "An answer would go here"
        mainTag.appendChild(answerBox);
        hasAnswered = true;
    }
}