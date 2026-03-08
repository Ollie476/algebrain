(function () {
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
            el.style.height = "0";

            setTimeout(()=> {
                answerBox.style.height = "60vh";
            }, 10);

            el.addEventListener("transitionend", () => {
                el.remove();
                hasAnswered = false;
            })

        }
        else {
            const answerBox = document.createElement("div");
            answerBox.id = "answer-box";
            answerBox.innerText = "An answer would go here"
            mainTag.appendChild(answerBox);

            setTimeout(()=> {
                answerBox.style.height = "60vh"
            }, 10);

            hasAnswered = true;
        }
    }
})();