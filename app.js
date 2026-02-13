let UserScore = 0;
let CompScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const UserScorePara = document.querySelector("#user-score");
const CompScorePara = document.querySelector("#comp-score");


const genCompChoice = () =>{
    const options= ["rock", "paper", "scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
};



const drawGame = ()=>{
    console.log("game was draw");
    msg.innerText = "Game was Draw. Play again..."
    msg.style.background = "#01013f";
};



const showWinner = (userwin, compChoice, userChoice) => {
    if(userwin){
        UserScore++;
        UserScorePara.innerText = UserScore;
        console.log("You win!");
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.background = "green";
    }else {
        CompScore++;
        CompScorePara.innerText = CompScore;
        console.log("you lose");
        msg.innerText = `you lose. ${compChoice} beats your ${userChoice}`;
        msg.style.background = "red";
    }
};


const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    const compChoice = genCompChoice();
    console.log("comp choice = ", compChoice);

    if(userChoice === compChoice){
        // Draw Game
        drawGame();
    }else{
        let userwin = true;
        if(userChoice === "rock") {
            //sessiors, paper
            userwin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper"){
            //rock, scissors
            userwin = compChoice === "scissors" ? false : true;
        }else{
            //rock, paper
            userwin = compChoice === "rock" ? false : true;
        }
        showWinner(userwin, compChoice, userChoice);
    }
};



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
});