
let coinsPara = document.querySelector(".coins");
let healthHeart = document.querySelector(".health-heart");
let result = document.querySelector(".result");
let btns = document.querySelectorAll(".btns");
let startBtn = document.querySelector(".start-btn");
let msg = document.querySelector(".over");

let n = 10;
let arr = [];
for (let i = 0; i < 25; i++) {
    arr[i] = 1;
}
for (let i = 0; i < n; i++) {
    arr[Math.floor(Math.random() * 25)] = 0;
}


let playgame = false; // game is OFF until start is pressed
let coins = 50;
let health = 2;
let diamondSound = new Audio("shine.mp3");
let bombSound = new Audio("boomb.mp3");



// ✅ Add listeners ONCE
btns.forEach((button, i) => {
    button.addEventListener("click", () => {
        if (!playgame) return; // ignore clicks if game not started

        if (arr[i] == 1) {
            button.textContent = "💎";
            button.style.background = "rgba(15, 20, 20, 1)";
            coins += 20;
            coinsPara.innerHTML = `${coins}`;
            diamondSound.play()
        } else {
            button.textContent = "💣";
            button.style.background = "tomato";
            coins -= 50;
            health -= 1;
            if (health == 0 || coins < 0) {
                endGame();
            }
            healthHeart.innerHTML = `❤️${health}`;
            coinsPara.innerHTML = `${coins}`;
            bombSound.play()
        }
        button.style.pointerEvents = "none"; // disable this button
    });
});

// ✅ Start game only when button pressed
startBtn.addEventListener("click", () => {
    startBtn.style.display = 'none';
    newgame(); // reset values and enable play
    playgame = true;
});

function endGame() {
    playgame = false; // stop game
    msg.innerHTML = "Game Over!"
    setTimeout(() => {
        msg.innerHTML = "";
    }, 1500)
    btns.forEach((button,i) => {
        if(arr[i]==1) button.textContent="💎";
        else button.textContent="💣";
        button.style.pointerEvents = "none";
    });
    startBtn.innerHTML = ` Play again`
    startBtn.style.display = 'block'; // show start button again
}

function newgame() {
    coins = 50;
    health = 2;
    coinsPara.innerHTML = `${coins}`;
    healthHeart.innerHTML = `❤️${health}`;

    btns.forEach(button => {
        button.textContent = "";
        button.style.background = "rgb(0,0,0,0.30)";
        button.style.pointerEvents = "auto"; // re-enable for new game
    });
}
