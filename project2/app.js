let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");


const userScorePara =document.querySelector("#user-score");
const compScorePara =document.querySelector("#comp-score");

function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];
    const randTdx = Math.floor(Math.random() * 3);
    return options[randTdx];
}

const drawGame =()=> {
   
    msg.innerText = "Game was Draw. Play Again";
     msg.style.backgroundColor = "orange";
};

const showWinner =(userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "blue";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${compChoice} beats  your ${userChoice}`;
         msg.style.backgroundColor = "red";
    }
    };


const playGame = (userChoice) => {
    //Generate computer choice -> moduler
    const compChoice = getComputerChoice();
    

    if(userChoice === compChoice){
        //Draw Game
        drawGame();
    } else {
        let userWin =true;
        if( userChoice ==="rock") { 
        //scissors, paper
        userWin =compChoice === "paper" ? false : true;
        } else if(userChoice === "paper") {
            //rock,scissors
            userWin = compChoice === "scissors" ? false : true; 
        } else {
            //rock, paper
           userWin = compChoice ==="rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);

    }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.id;
    playGame(userchoice);
  });
});
