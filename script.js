function getComputerChoice(){
    const randomNumber=Math.random();

    if (randomNumber <0.33){
        return "Rock";
    }else if (randomNumber < 0.66){
        return "Paper";
    }
    else{
        return "Scissors"
    }
        
}

function playGame(){
        let computerScore=0;
        let humanScore=0;

        const resultsDiv = document.createElement("div");
        resultsDiv.style.marginTop = "20px";
        resultsDiv.textContent = "Human: 0 | Computer: 0";
        document.body.appendChild(resultsDiv);


        function playRound(humanChoice,computerChoice){
            if(humanScore===5 || computerScore===5){
                return;
            }
            humanChoice=humanChoice.toLowerCase();
            computerChoice=computerChoice.toLowerCase();
            let message="";
            if (humanChoice===computerChoice){
            message=`It is a draw! both chose ${humanChoice}`;
            }else if (
                (humanChoice==="rock" && computerChoice==="scissors") ||
                (humanChoice==="paper" && computerChoice==="rock") ||
                (humanChoice==="scissors" && computerChoice==="paper") 

            ){
                message=`You won! ${humanChoice} beats ${computerChoice}`;
                humanScore++;
            }else {
                message=`The Computer wins! ${computerChoice} beats ${humanChoice}`;
                computerScore++;
            }
            score(message);
        }
        
        //Creating 3 buttons
        let btn1=document.createElement("button");
        btn1.textContent="Rock";
        btn1.addEventListener("click",function(){
            playRound("rock",getComputerChoice())});
        
        let btn2=document.createElement("button");
        btn2.textContent="Paper";
        btn2.addEventListener("click",function(){
            playRound("paper",getComputerChoice())});
        
        let btn3=document.createElement("button");
        btn3.textContent="Scissors";
        btn3.addEventListener("click",function(){
            playRound("scissors",getComputerChoice())});
        
        //Adding the buttons for visibility
        document.body.appendChild(btn1);
        document.body.appendChild(btn2);
        document.body.appendChild(btn3);
        
        // Updating running score & declaring winner at 5 points
     function score(roundMessage) {
        if (humanScore === 5) {
        resultsDiv.textContent = `${roundMessage} — YOU WIN! Final score: Human ${humanScore}, Computer ${computerScore}`;
        } else if (computerScore === 5) {
        resultsDiv.textContent = `${roundMessage} — COMPUTER WINS! Final score: Human ${humanScore}, Computer ${computerScore}`;
        } else {
        resultsDiv.textContent = `${roundMessage} | Human: ${humanScore}, Computer: ${computerScore}`;
    }
  }
        

}
playGame()