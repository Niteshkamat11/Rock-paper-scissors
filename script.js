let userScore = 0;
let compScore = 0;

const genCompChoice = () => {
    const array = ["rock", "paper", "scissors"]
    const option = Math.floor(Math.random() * 3)
    return array[option]

}

const msg = document.querySelector("#msg");
const userScorepara=document.querySelector("#user-score")
const compScorepara=document.querySelector("#comp-score")


const drawGame = () => {
    console.log("Game was draw.")
    msg.innerText="Game was drawn"
    msg.style.background = "#081b31";
}


const highlightChoice = (choiceId, isWinner) => {
    const el = document.getElementById(choiceId);
    el.style.border = isWinner ? "5px solid green" : "5px solid red";
    setTimeout(() => el.style.border = "none", 1000);
}


const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++
        userScorepara.innerHTML = userScore;
        msg.innerText=`you win!`
        msg.style.background = "green"
        highlightChoice(userChoice, true);
        highlightChoice(compChoice, false);
    }else{
        compScore++
        compScorepara.innerHTML=compScore;
        console.log("you lose.")
        msg.innerText=`you lost.`
        msg.style.background = "red"
        highlightChoice(userChoice, false);
        highlightChoice(compChoice, true);


    }

}

const playGame = (userChoice) => {
    console.log("userchoice =", userChoice)
    const compChoice = genCompChoice();
    console.log("computerchoice =", compChoice);

    if (userChoice === compChoice) {
        //draw
        drawGame()
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //scissors paper
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock,scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice)
    }
}


const choice = document.querySelectorAll(".choice")
choice.forEach((val) => {
    val.addEventListener("click", () => {
        const userChoice = val.getAttribute("id")
        playGame(userChoice)
    })
})

const button = document.querySelector("#reset-btn")
button.addEventListener("click",()=>{
    userScore=0;
    userScorepara.innerHTML=userScore;
    compScore=0;
    compScorepara.innerHTML=compScore;
    msg.innerText="Play Your Move"
    msg.style.background = "#081b31";
});

