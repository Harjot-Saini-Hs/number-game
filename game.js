
console.log("JS Loaded");
let number;
let randomNumber;
let turns = 5;
let attempts = 0;
let low = 1;
let high = 100;



function generateRandomNumber() {
    number = Math.random() * 100;//0-1

    randomNumber = Math.trunc(number);

}
let hintCount = 3;

function giveHint() {
   

    if (hintCount <= 0) {
        document.getElementById("hint").innerText = " ";
        document.querySelector('.hint-btn').style.display = "none";
        return;
    }
    let suggestion = Math.floor((low + high) / 2);
    document.getElementById("hintBox").style.display="block";
    document.getElementById("hint").innerText = " Hint: Try between " + low + " and " + high + " ( Best guess: " + suggestion + ")";
        hintCount--;
    document.getElementById("hintLeft").innerText = "Hints left:" + hintCount;
  

}


function updateRange(guess) {
    if (guess < randomNumber) {
        low = guess + 1;
    } else if (guess > randomNumber) {
        high = guess - 1;    }
    console.log("UPDATED RANGE:",low,high);
    
}

function reset() {
    turns = 5;
    hintCount =3;
    document.querySelector('.turns').textContent = `Turns Left : ${turns}`;
    document.querySelector('.guess-btn').classList.remove('hidden');
    document.querySelector('.reset-btn').classList.add('hidden');
    document.querySelector(".status").textContent = 'Guess a random number, enter it and press guess';
    document.querySelector('.guess-input').value = '';
    document.querySelector('.range1').value = '1';
    document.querySelector('.range2').value = '100';
    document.getElementById("hintLeft").innerText=" ";
    document.getElementById("hint").innerText= " ";
    document.querySelector('.hint-btn').style.display="inline-block";
   


}

document.querySelector('.new-target-btn').addEventListener("click", () => {
    let range1 = document.querySelector(".range1").value;
    let range2 = document.querySelector(".range2").value;
    low = Number(range1);
    
    high = Number(range2);
    do {
        generateRandomNumber()

    } while (randomNumber < range1 || randomNumber > range2);
    console.log(`Random number is : ${randomNumber}`);

});
document.querySelector('.guess-btn').addEventListener('click', () => {
    turns = turns - 1;
    document.querySelector('.turns').textContent = `Turns Left : ${turns}`
    attempts++;
    const guessedInput = Number(document.querySelector('.guess-input').value);
    if (turns <= 0 && randomNumber != guessedInput) {
        document.querySelector(".status").textContent = `You lost, you have used all your turns ! The number was ${randomNumber}`;
        document.querySelector('.guess-btn').classList.add('hidden');
        document.querySelector('.reset-btn').classList.remove('hidden');
        document.querySelector('.reset-btn').addEventListener('click', () => {
            reset();

        })
    } else {
        if (guessedInput == randomNumber) {
            console.log("Well done!, You won!");
            console.log("win detected");
            saveScore(attempts);
            document.querySelector(".status").textContent = "Well done!, You won!";
            document.querySelector('.guess-btn').classList.add('hidden');
            document.querySelector('.reset-btn').classList.remove('hidden');
            document.querySelector('.reset-btn').addEventListener('click', () => {
                reset();


            })

        } else if (randomNumber > guessedInput) {
            console.log('My number is greater than your number!')
            document.querySelector('.status').textContent = `My number is greater than ${guessedInput}`

            updateRange(guessedInput);
        } else if (randomNumber < guessedInput) {
            console.log('My number is lesser than your number!')
            document.querySelector('.status').textContent = `My number is lesser than ${guessedInput}`

            updateRange(guessedInput);
        }
    }
});
document.querySelector('.hint-btn').addEventListener('click', giveHint); //find button with class (hint-btn) , where user clicks - run givehint() function

function goBack() { // this function sends user back to home page
    window.location = "index.html"; // go back to home screen
}

function saveScore(attempts) {  // this function saves score , attempts = number of tries (eg: attempts = 4)

    let name = localStorage.getItem("playerName"); // get player name from local storage   (eg: playername = harjot)

    fetch("http://localhost:5000/save-score", {  //send data to server running on port 5000 , API = /save-score (this connects frontend - backend)
                                                 
        method: "POST", //send data to server , POST -> sending data

        headers: { // tell server: i am sending JSON data
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ //send data:    name: harjot
            name: name,                    //  attempts:4
            attempts: attempts
        })

    })
        .then(res => res.text()) //get response from server
        .then(data => console.log(data)); //print server message in console (eg: score saved)

}
