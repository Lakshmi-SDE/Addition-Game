let firstNumber = document.getElementById("firstNumber");
let secondNumber = document.getElementById("secondNumber");
let userInput = document.getElementById("userInput");
let checkButton = document.getElementById("checkButton");
let restartButton = document.getElementById("restartButton");
let gameResult = document.getElementById("gameResult");

function restartGame() {
    firstNumber.textContent = (Math.ceil(Math.random() * 100));
    secondNumber.textContent = (Math.ceil(Math.random() * 100));
    gameResult.textContent = "";
    userInput.value = "";
}
restartGame();
checkButton.onclick = function() {
    let num1 = (parseInt(firstNumber.textContent));
    let num2 = (parseInt(secondNumber.textContent));
    let answer = (parseInt(userInput.value));
    let correctAnswer = num1 + num2;
    if (answer === correctAnswer) {
        gameResult.textContent = "Congratulations! You got it right.";
        gameResult.style.backgroundColor = "#028a0f";
        gameResult.classList.add("game-result");
    } else {
        gameResult.textContent = "Please Try Again!";
        gameResult.style.backgroundColor = "#1e217c";
        gameResult.classList.add("game-result");
    }
};
restartButton.addEventListener("click", restartGame);