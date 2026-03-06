let questionBtn;
let mainTag;
let hasAnswered = false;

document.addEventListener("DOMContentLoaded", () => {
    questionBtn = document.getElementById("question-btn");
    questionBtn.onclick = showAnswer;

    mainTag = document.getElementsByTagName("main")[0];
});

function showAnswer() {
    if (hasAnswered)
        return;

    const answerBox = document.createElement("div");
    answerBox.id = "answer-box";
    mainTag.appendChild(answerBox);

    hasAnswered = true;
}