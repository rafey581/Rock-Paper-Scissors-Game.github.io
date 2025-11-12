let userScore = 0;
let compScore = 0;
let msg= document.querySelector(".msg");

const choices = document.querySelectorAll(".choice");
const userScorePara = document.querySelector(".user-score");
const compScorePara = document.querySelector(".comp-score");

const genCompChoice = () => {
    const options = ["rock" , "paper" ,"scissor"];
    const randomIdx = Math.floor(Math.random() *2.5);
    return options[randomIdx];
};

const drawGame = () => {
    console.log("game was draw");
    msg.innerText = "Game Was Draw";
    msg.style.color = "black"

};

const showWinner = (userWin,userChoice,compChoice) => {
    if (userWin){
        msg.innerText = `You Win! your ${userChoice} beats ${compChoice}`;
        msg.style.color = "green"
        userScore++;
        userScorePara.innerText = userScore;
    } else {
        msg.innerText = `You Lose ${compChoice} beats your ${userChoice}`;
        msg.style.color = "red"
        compScore++;
        compScorePara.innerText = compScore;
    }
};

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    // computer choice
    const compChoice = genCompChoice();
    console.log("comp choice =",compChoice);
    //    Game Draw
     if (userChoice === compChoice) {
        drawGame ();
        } else {
            let userWin = true;
            if(userChoice === "rock") {
                //scissors & paper 
                userWin = compChoice === "paper" ? false : true ;
            }else if(userChoice === "paper") {
                // rock & scissors 
                userWin = compChoice === "scissor" ? false : true;
            }else if(userChoice = "scissor") {
                // rock & paper 
                userWin = compChoice === "rock" ? false : true;
            }
            showWinner(userWin, userChoice, compChoice);
        }

};

choices.forEach((choice ) => {
    choice.addEventListener("click", () => {
        console.log ("This Game Was Created by 'Abdul Rafey'")
        const userChoice = choice.getAttribute("id");
      playGame(userChoice);
    });
});
