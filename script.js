function getCpuChoice(cpuChoice) {
    let x = Math.floor(Math.random() * 3);
    if (x == 0) {
        cpuChoice = "rock"
    } else if (x == 1) {
        cpuChoice = "paper"
    } else if (x == 2) {
        cpuChoice = "scissors"
    }
    return cpuChoice
}

function getHumanChoice(humanChoice) {
    let choice = prompt("Shoot your shot.").toLowerCase()
    if (choice === "rock") {
        humanChoice = ("rock")
    } else if (choice === "paper") {
        humanChoice = ("paper")
    } else if (choice === "scissors") {
        humanChoice = ("scissors")
    }
    return humanChoice
}

function playGame() {
    let humanScore = 0
    let cpuScore = 0

    function playRound(humanChoice, cpuChoice) {

        if (humanChoice === "rock" && cpuChoice === "paper") {
            cpuScore = cpuScore + 1
            alert("Paper beats rock. CPU wins!")
        } else if (humanChoice === "paper" && cpuChoice === "rock") {
            humanScore = humanScore + 1
            alert("Paper beats rock. You win!")
        } else if (humanChoice === "paper" && cpuChoice === "scissors") {
            cpuScore = cpuScore + 1
            alert("Scissors beats paper. CPU wins!")
        } else if (humanChoice === "scissors" && cpuChoice === "paper") {
            humanScore = humanScore + 1
            alert("Scissors beats paper. You win!")
        } else if (humanChoice === "scissors" && cpuChoice === "rock") {
            cpuScore = cpuScore + 1
            alert("Rock beats scissors. CPU wins!")
        } else if (humanChoice === "rock" && cpuChoice === "scissors") {
            humanScore = humanScore + 1
            alert("Rock beats scissors. You win!")
        } else if (humanChoice === cpuChoice) {
            alert("Tie!")
        }

        alert("You: " + humanScore + " | CPU: " + cpuScore)
    }

    function compareScores() {
        if (humanScore > cpuScore) {
            alert("Final Score\nYou: " + humanScore + " | CPU: " + cpuScore + "\nYay you won!")
        } else if (cpuScore > humanScore) {
            alert("Final Score\nYou: " + humanScore + " | CPU: " + cpuScore + "\nAww better luck next time!")
        }
    }

    playRound(getHumanChoice(), getCpuChoice())
    playRound(getHumanChoice(), getCpuChoice())
    playRound(getHumanChoice(), getCpuChoice())
    playRound(getHumanChoice(), getCpuChoice())
    playRound(getHumanChoice(), getCpuChoice())
    compareScores()
}

playGame()