
let m="Pay Your Fees";
console.log(m)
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
function getHumanChoice(){
    let user=Number(prompt("Enter a number: "));

    if (user >=10){
        return "Rock";
    }else if (user >5 && user<10){
        return "Paper";
    }
    else{
        return "Scissors";
    }

}
console.log(getHumanChoice())