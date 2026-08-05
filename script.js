const result = document.querySelector('#result');
const humanScore = document.querySelector('#human-score');
const machineScore = document.querySelector('#machine-score');

let humanScoreNumber = 0;
let machineScoreNumber = 0;

const GAME_OPTIONS = {
    ROCK: 'rock',
    PAPER: 'paper',
    SCISSORS: 'scissors'
}

const playHuman = (humanChoice) => {
    playGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = [GAME_OPTIONS.ROCK, GAME_OPTIONS.PAPER, GAME_OPTIONS.SCISSORS];
    const randomNumber = Math.floor(Math.random() * 3);

    return choices[randomNumber];
}

const playGame = (human, machine) => {

    console.log(`Human: ${human} | Machine: ${machine}`);

    if (human === machine) {
        result.innerHTML = 'Empatou!'
        result.style.color = '#388eff';

    } else if (
        (human === GAME_OPTIONS.ROCK && machine === GAME_OPTIONS.SCISSORS) ||
        (human === GAME_OPTIONS.PAPER && machine === GAME_OPTIONS.ROCK) ||
        (human === GAME_OPTIONS.SCISSORS && machine === GAME_OPTIONS.PAPER)
    ) {
        result.innerHTML = 'Você Ganhou!';
        result.style.color = '#4cff46';
        humanScoreNumber++;
        humanScore.innerHTML = humanScoreNumber;

    } else {
        result.innerHTML = 'Você Perdeu!';
        result.style.color = '#ff3939';
        machineScoreNumber++;
        machineScore.innerHTML = machineScoreNumber;
    }

}
