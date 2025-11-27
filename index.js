let plusHome1 = document.getElementById("plus1-home")
let plusHome2 = document.getElementById("plus2-home")
let plusHome3 = document.getElementById("plus3-home")

let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let hScore = 0
let gScore = 0

function add1Home() {
    hScore += 1
    homeScore.textContent = hScore
}

function add2Home() {
    hScore += 2
    homeScore.textContent = hScore
}

function add3Home() {
    hScore += 3
    homeScore.textContent = hScore
}

function add1Guest() {
    gScore += 1
    guestScore.textContent = gScore
}

function add2Guest() {
    gScore += 2
    guestScore.textContent = gScore
}
function add3Guest() {
    gScore += 3
    guestScore.textContent = gScore
}

function newGame() {
    hScore = 0
    gScore = 0
    guestScore.textContent = gScore
    homeScore.textContent = gScore
}