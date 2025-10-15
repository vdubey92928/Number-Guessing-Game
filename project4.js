let random = parseInt(Math.random()*100+1);

const submit=document.querySelector('#btn');
const userInput=document.querySelector('#guessfield')
const guesses=document.querySelector('.guesses')
const remaining =document.querySelector('.remaining')
const result=document.querySelector('.status')
const start=document.querySelector('#start')
const reset=document.querySelector('#reset')
const startOver=document.querySelector('#container')
const head=document.querySelector('#h')


const p= document.createElement('p')
let attempt=0;
let prevGuess=[]

let playGame=true;
if(playGame){
   
    submit.addEventListener('click',function(e){
        e.preventDefault()
        const guess=parseInt(userInput.value)
        // console.log(guess)
        validate(guess)
    });
}

function validate(guess){
    console.log('chevk')
        if(isNaN(guess) || guess<1 || guess>100){
            alert('Please enter a valid number.')
        }else{
            prevGuess.push(guess)
            if(attempt>10){
                displayGuess(guess)
                displayMessage(`Game Over,Random number was ${random}`)
                endGame()
            }else{
                displayGuess(guess);
                checkGuess(guess);
            }
        }
}

function checkGuess(guess){
    if(guess === random){
        displayMessage('You guessed write number');
    }else if(guess < random){
        displayMessage('Number is too low');
    }else{
        displayMessage('Number is too high');
    }
}

function displayGuess(guess){
    userInput.value=''
    guesses.innerHTML+=` ${guess}`
    attempt++;
    reset.style.display=''
    remaining.innerHTML=`${11-attempt}`
}

function displayMessage(message){
    result.innerHTML=`<h4>${message}</h4>`

}

function endGame(){
    userInput.value=''
    userInput.setAttribute('disabled','');
    p.classList.add('button')
    p.innerHTML=`<h1 id="newGame">Start New Game</h1>`;
    startOver.appendChild(p)
    playGame=false;
    newGame();
}


