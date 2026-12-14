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



function playGame(){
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
        //Round1
        let humanSelection1=getHumanChoice()
        let computerSelection1=getComputerChoice()
        playRound(humanSelection1,computerSelection1)
        //Round2
        let humanSelection2=getHumanChoice()
        let computerSelection2=getComputerChoice()
        playRound(humanSelection2,computerSelection2)
        //Round3
        let humanSelection3=getHumanChoice()
        let computerSelection3=getComputerChoice()
        playRound(humanSelection3,computerSelection3)
        //Round4
        let humanSelection4=getHumanChoice()
        let computerSelection4=getComputerChoice()
        playRound(humanSelection4,computerSelection4)
        //Round5
        let humanSelection5=getHumanChoice()
        let computerSelection5=getComputerChoice()
        playRound(humanSelection5,computerSelection5)

        //Declaring Total Score
        console.log(`The total score is Human: ${humanScore} Computer: ${computerScore}`)

        if (humanScore>computerScore){
            console.log("Congratulations, you won!")
        }else if (humanScore<computerScore){
            console.log("Sorry, the computer won. Try again")
        }else{
            "It end in a tie!"
        }

}
playGame()