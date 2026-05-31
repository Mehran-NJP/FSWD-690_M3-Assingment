let randomResult = Math.round(Math.random());
let userGuess = prompt("Choose heads or tails:").toLowerCase();
let actualFlip = "";

if (randomResult === 0) {
    actualFlip = "heads";
} else {
    actualFlip = "tails";
}

if (actualFlip === "heads") {
    if (userGuess === "heads") {
        alert("The flip was heads and you chose heads...you win!");
    } else {
        alert("The flip was heads but you chose tails...you lose!");
    }
} else {
    if (userGuess === "heads") {
        alert("The flip was tails but you chose heads...you lose!");
    } else {
        alert("The flip was tails and you chose tails...you win!");
    }
}