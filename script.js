let userScore = document.querySelector("#user-score");
let computerScore = document.querySelector("#computer-score");
let choices = document.querySelectorAll(".choice");
const msg  = document.querySelector("#msg");
let comScoreVal = 0;
let userScoreVal = 0;


const gencomputerChoice = () => {
    let compChoices = ["rock", "paper", "sissor"]
    const randIdx = Math.floor(Math.random()*3);
    return compChoices[randIdx];
    
}
const drawGame = () => {
    msg.innerText = "Game was a draw! Play again";
    msg.style.backgroundColor = "#00072D";
}

const showWinner = (isUserWin, userChoice , compChoice) => {
    if(isUserWin) {
        msg.innerText = `You Won ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        userScoreVal++;
        userScore.innerText = `${userScoreVal}`;
    } else {
        msg.innerText = `You Lost ${userChoice} looses to ${compChoice}`;
        msg.style.backgroundColor = "red";
        comScoreVal++;
        computerScore.innerText = `${comScoreVal}`;
    }
}

const playGame = (userChoice) => {
    // Generate Computer Choice
let compChoice = gencomputerChoice();

    if( userChoice === compChoice) {
        drawGame();
    }   else {
        let isUserWin = true;
        if( userChoice === "rock") {
            isUserWin = compChoice === "sissor" ? true : false;
        } else if(userChoice === "paper") {
            isUserWin = compChoice === "rock" ? true : false;
        } else {
            isUserWin = compChoice === "paper" ? true : false;
        }
        showWinner(isUserWin , userChoice , compChoice);
    }
}

    choices.forEach( (choice, index) => {
        choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
            playGame(userChoice);
        })
    })