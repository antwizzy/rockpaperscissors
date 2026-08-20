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

let r = 1

function getHumanChoice(humanChoice) {
    let choice = prompt(`Round ${r}. Shoot your shot.`).toLowerCase()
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
            cpuScore++
            alert("Paper beats rock. CPU wins!")
        } else if (humanChoice === "paper" && cpuChoice === "rock") {
            humanScore++
            alert("Paper beats rock. You win!")
        } else if (humanChoice === "paper" && cpuChoice === "scissors") {
            cpuScore++
            alert("Scissors beats paper. CPU wins!")
        } else if (humanChoice === "scissors" && cpuChoice === "paper") {
            humanScore++
            alert("Scissors beats paper. You win!")
        } else if (humanChoice === "scissors" && cpuChoice === "rock") {
            cpuScore++
            alert("Rock beats scissors. CPU wins!")
        } else if (humanChoice === "rock" && cpuChoice === "scissors") {
            humanScore++
            alert("Rock beats scissors. You win!")
        } else if (humanChoice === cpuChoice) {
            alert("Tie!")
        } else {
            cpuScore++
            alert("No choice inputted. CPU wins by default.")
        }

        alert(`You: ${humanScore} | CPU: ${cpuScore}`)
    }

    function compareScores() {
        let finalMsg = `Final Score\nYou: ${humanScore} | CPU: ${cpuScore}.`
        if (humanScore > cpuScore) {
            alert(`${finalMsg}\nYay you won!`)
        } else if (cpuScore > humanScore) {
            alert(`${finalMsg}\nBetter luck next time!`)
        } else if (humanScore == cpuScore) {
            alert(`${finalMsg}\nTie! Good game!`)
        }
    }

    while (r <= 5) {
        playRound(getHumanChoice(), getCpuChoice())
        r++
    }

    compareScores()
}

playGame()