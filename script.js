let humanScore = 0;
let computerScore = 0;


let getComputerChoice = () => {
    let rand = Math.random();
    if(rand < 0.33) return "rock";
    else if (rand < 0.66) return "paper";
    else return "scissors";
};

let getHumanChoice = () => prompt("Enter choice: ");

let playRound = (humanChoice, computerChoice) => {
    humanChoice = humanChoice.toLowerCase();
    if(humanChoice == "rock" && computerChoice == "scissors" ||
        humanChoice == "paper" && computerChoice == "rock" ||
        humanChoice == "scissors" && computerChoice == "paper"
    ){
        humanScore++;
        return `Human: ${humanChoice}, Computer: ${computerChoice}\n
            You win! ${humanChoice} beats ${computerChoice}`;
    }
    else if(humanChoice == "rock" && computerChoice == "paper" || 
        humanChoice == "paper" && computerChoice == "scissors" ||
        humanChoice == "scissors" && computerChoice == "rock"
    ){
        computerScore++;
        return `Human: ${humanChoice}, Computer: ${computerChoice}\n
            You Lose! ${computerChoice} beats ${humanChoice}`;
    }
    else return `Human: ${humanChoice}, Computer: ${computerChoice}\n
        You Draw!`;
};

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(playRound(humanSelection, computerSelection));