let getComputerChoice = () => {
    let rand = Math.random();
    if(rand < 0.33) return "rock";
    else if (rand < 0.66) return "paper";
    else return "scissors";
};

let getHumanChoice = () => prompt("Enter choice: ");

let playGame = () => {

    let humanScore = 0;
    let computerScore = 0;

    let playRound = (humanChoice, computerChoice) => {
        
        humanChoice = humanChoice.toLowerCase();
        
        if(humanChoice === "rock" && computerChoice === "scissors" ||
            humanChoice === "paper" && computerChoice === "rock" ||
            humanChoice === "scissors" && computerChoice === "paper"
        ){
            return "human";
        } else if(humanChoice === "rock" && computerChoice === "paper" || 
            humanChoice === "paper" && computerChoice === "scissors" ||
            humanChoice === "scissors" && computerChoice === "rock"
        ){
            return "computer";
        } else {
            return "draw";
        }
    };

    let updateScore = (winner) => {
        
        if(winner === "human") humanScore++;
        
        if(winner === "computer") computerScore++;
    };

    let displayResults = (winner, humanSelection, computerSelection) => {

        if (winner === "human"){
            console.log("You win!");
            console.log(`${humanSelection} beats ${computerSelection}`);
        } else if (winner === "computer"){
            console.log("You lose!");
            console.log(`${computerSelection} beats ${humanSelection}`);
        } else {
            console.log("It's a draw!");
            console.log(`${humanSelection} equals ${computerSelection}`);
        }
        
        console.log(`Human Score: ${humanScore}`);
        console.log(`Computer Score: ${computerScore}`);
        console.log("====================");
    };

    for(let i=1; i<=5 ; i++){
        console.log("--------------------")
        console.log(`Round ${i}`);
        console.log("--------------------");

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        let result = playRound(humanSelection, computerSelection);

        updateScore(result);
        displayResults(result, humanSelection, computerSelection);
    }
};

console.log(playGame());