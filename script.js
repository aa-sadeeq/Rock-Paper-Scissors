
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
console.log(getComputerChoice())