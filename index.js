var diceRoll = Math.floor(Math.random() * 6) + 1;
var diceRoll2 = Math.floor(Math.random() * 6) + 1;
var img1 = document.querySelector(".img1")
var img2 = document.querySelector(".img2")
var winner = document.querySelector("h1");
function setFirstImg(){
if(diceRoll === 1){
    img1.setAttribute("src", "./images/dice1.png")
}else if(diceRoll === 2){
        img1.setAttribute("src", "./images/dice2.png")

}else if(diceRoll === 3){
        img1.setAttribute("src", "./images/dice3.png")
}
else if(diceRoll === 4){
        img1.setAttribute("src", "./images/dice4.png")
}
else if(diceRoll === 5){
        img1.setAttribute("src", "./images/dice5.png")
}
else if(diceRoll === 6){
        img1.setAttribute("src", "./images/dice6.png")
}
}
function setSecondImg(){
if(diceRoll2 === 1){
    img2.setAttribute("src", "./images/dice1.png")
}else if(diceRoll2 === 2){
        img2.setAttribute("src", "./images/dice2.png")

}else if(diceRoll2 === 3){
        img2.setAttribute("src", "./images/dice3.png")
}
else if(diceRoll2 === 4){
        img2.setAttribute("src", "./images/dice4.png")
}
else if(diceRoll2 === 5){
        img2.setAttribute("src", "./images/dice5.png")
}
else if(diceRoll2 === 6){
        img2.setAttribute("src", "./images/dice6.png")
}
}
function winnerFunc(){
    if(diceRoll>diceRoll2){
        winner.innerText = "The winner is Player #1"
    }else if(diceRoll === diceRoll2){
        winner.innerText = "Draw"
    }
    else {
        winner.innerText = "The winner is Player #2"
    }
}
setFirstImg();
setSecondImg();
winnerFunc();



