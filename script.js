function getComputerChoice(){
    const randomNumber=Math.random();

    if (randomNumber >0.5){
        return "Rock";
    }else if (randomNumber < 0.3){
        return "Paper";
    }
    else{
        return "Scissors"
    }
        
}
function getHumanChoice() {
  let user = prompt("Enter Rock, Paper, or Scissors:");
  return user;
}


let computerScore=0;
let humanScore=0;

function playRound(humanChoice,computerChoice){
    humanChoice=humanChoice.toLowerCase()

    if (humanChoice===computerChoice){
       console.log(`It is a draw! both chose ${humanChoice}`);
    }else if (
        (humanChoice==="rock" && computerChoice==="scissors") ||
        (humanChoice==="paper" && computerChoice==="rock") ||
        (humanChoice==="scissors" && computerChoice==="paper") 

    ){
        console.log(`You won! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    }else {
        console.log(`The Computer wins! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}
console.log(playRound(getComputerChoice(),getHumanChoice()))