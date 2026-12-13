const start = document.querySelector(".start")
const flBtn = document.querySelector(".fl-btn")
const gameArea = document.querySelector(".game-area")
const flTimer = document.querySelector(".game-fl-timer")
const letters = ["A", "B", "C", "D", "E", "G", "A", "B", "C", "D", "E", "G"]
let say = 0
let score = 0
let elements = []
let cixarilmis = []

start.addEventListener("click", () => {
    flBtn.classList.add("btn-hidden")
    flTimer.classList.add("game-fl-timer-show")
    let flTimerCount = 29
    const flInterfal = setInterval(() => {
        flTimer.textContent = flTimerCount >= 10 ? `00:${flTimerCount}` : `00:0${flTimerCount}`

        if (flTimerCount === 0 && cixarilmis.length !== Math.floor(letters.length / 2)) {
            clearInterval(flInterfal)
            flTimer.textContent = "You lost😕"
        }
        if (flTimerCount > 0 && cixarilmis.length === Math.floor(letters.length / 2)) {
            clearInterval(flInterfal)
            flTimer.textContent = "You win🏆"
            gameArea.classList.remove("baclground-10")
            gameArea.classList.remove("baclground-5")
        }
        if (flTimerCount <= 10) {
            gameArea.classList.add("background-10")
        }
        if (flTimerCount <= 5) {
            gameArea.classList.add("background-5")
        }
        if (flTimerCount === 0) {
            gameArea.classList.remove("background-5")
            gameArea.classList.remove("background-10")
        }
        flTimerCount--
    }, 1000)


    const arr = []
    gameArea.innerHTML = ``
    for (let i = 0; i < 12; i++) {
        let random;

        do {
            random = Math.floor(Math.random() * letters.length)
        } while (arr.includes(random));
        const letterBox = document.createElement("span")
        letterBox.textContent = letters[random]
        letterBox.className = "game-box"
        gameArea.appendChild(letterBox)
        arr.push(random)
        letterBox.addEventListener("click", () => {
            letterBox.textContent = letters[random]
            elements.push(letters[random])
            say++
            if (say === 2) {
                if (elements[0] === elements[1]) {
                    score++
                    cixarilmis.push(elements[0])
                }
                else {
                    const gameBoxes = document.querySelectorAll(".game-box")
                    gameBoxes.forEach((e) => {
                        if (!cixarilmis.includes(e.textContent)) {
                            e.textContent = "X"
                        }
                    })
                }
                say = 0
                elements = []
            }
        })
    }
    console.log(arr)
    const letterBoxes = document.querySelectorAll(".game-box")
    setTimeout(() => {
        letterBoxes.forEach((e) => {
            e.textContent = "X"
        })
    }, 4000)

})


const ball = document.querySelector(".ball")
const down = document.querySelector(".down")
const up = document.querySelector(".up")
const cubs = document.querySelector(".cubs")
const tp = document.querySelector(".total-points")
const cubsWidth = cubs.offsetWidth;
ball.style.right = cubsWidth - 70 + "px"
let totalPoints = 0
let point = 10
const tops = [10, 65, 120, 170, 220, 270]
const colors = ["#ff1900", "#3498db", "#2ecc71", "#f1c40f", "#9b59b6", "#e67e22"];
const rights = []
const allTops = []
const createBall = () => {
    const r = Math.floor(Math.random() * 41) - 20
    const rt = Math.floor(Math.random() * tops.length)
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    const t = `<div class="top" style="top: ${tops[rt]}px; background-color: ${randomColor};"><span class="regem">${r}</span></div>`
    cubs.insertAdjacentHTML("beforeend", t);
    rights.push(20)
    allTops.push(tops[rt])
}
const moveBall = () => {
    const balls = document.querySelectorAll(".top")
    balls.forEach((e, i) => {
        e.style.right = rights[i] + "px"
        if (rights[i] > cubsWidth - 70 && allTops[i] >= point && allTops[i] <= point + 60) {
            totalPoints += Number(e.textContent)
            tp.textContent = totalPoints
            rights.splice(i, 1)
            allTops.splice(i, 1)
            e.remove()
        }
        else {
            if (rights[i] >= cubsWidth) {
                rights.splice(i, 1)
                allTops.splice(i, 1)
                e.remove()
            }
        }
        rights.splice(i, 1, rights[i] + 50)

    })
    console.log(rights.length)
}


down.addEventListener("click", () => {
    point += 10
    ball.style.top = point + "px"
    if (point > 300) {
        point = 0
    }
})

up.addEventListener("click", () => {
    point -= 10
    ball.style.top = point + "px"
    if (point < 0) {
        point = 300
    }
})

const ballInterval = setInterval(createBall, 2000)
const ballsInterval = setInterval(moveBall, 1001)


const forCreate = document.querySelector(".for-create")
const forPlay = document.querySelector(".for-play")
const oyunYarat = document.querySelector(".oyun-yarat")
const oyna = document.querySelector(".oyun-oyna")
const q1 = document.querySelector(".q-1")
const q2 = document.querySelector(".q-2")
const q3 = document.querySelector(".q-3")
const q4 = document.querySelector(".q-4")
const q5 = document.querySelector(".q-5")
const a11 = document.querySelector(".a-1-1")
const a12 = document.querySelector(".a-1-2")
const a21 = document.querySelector(".a-2-1")
const a22 = document.querySelector(".a-2-2")
const a31 = document.querySelector(".a-3-1")
const a32 = document.querySelector(".a-3-2")
const a41 = document.querySelector(".a-4-1")
const a42 = document.querySelector(".a-4-2")
const a51 = document.querySelector(".a-5-1")
const a52 = document.querySelector(".a-5-2")
const ca1 = document.querySelector(".ca1")
const ca2 = document.querySelector(".ca2")
const ca3 = document.querySelector(".ca3")
const ca4 = document.querySelector(".ca4")
const ca5 = document.querySelector(".ca5")
const startGame = document.querySelector(".start-game")


oyna.addEventListener("click", () => {
    forCreate.classList.add("game-hidden")
    forPlay.classList.remove("game-hidden")
})
oyunYarat.addEventListener("click", () => {
    forPlay.classList.add("game-hidden");
    forCreate.classList.remove("game-hidden");
});


const st = () => {
    const obj1 = {
        questions: [
            {
                q: q1.value,
                a1: a11.value,
                a2: a12.value,
                correct: ca1.value
            },
            {
                q: q2.value,
                a1: a21.value,
                a2: a22.value,
                correct: ca2.value
            },
            {
                q: q3.value,
                a1: a31.value,
                a2: a32.value,
                correct: ca3.value
            },
            {
                q: q4.value,
                a1: a41.value,
                a2: a42.value,
                correct: ca4.value
            },
            {
                q: q5.value,
                a1: a51.value,
                a2: a52.value,
                correct: ca5.value
            }
        ],
        createdBy: user.username
    }
    obj1.questions.forEach((h) => {
        if (h.q.trim().length === 0) {
            console.log("Bos yazmag olmaz")
            return;
        }
        if (h.a1.trim().length === 0) {
            console.log("bos olmaz")
        }
        if (h.a2.trim().length === 0) {
            console.log("bos olmaz")
        }

        if (h.correct !== "1" || h.correct !== "2") {
            console.log("1 yada 2 olmalidir")
            return;
        }
    })

    const questionGame = localStorage.getItem("questionGame") ? JSON.parse(localStorage.getItem("questionGame")) : []
    questionGame.push(obj1)
    localStorage.setItem("questionGame", JSON.stringify(questionGame))

}
let punt = 0;
const findAnswer = (i, j, answer) => {
    questions.forEach((e, index) => {
        e.questions.forEach((f, jindex) => {
            if (i === index && j === jindex) {
                if (f.correct === answer) {
                    punt++;
                    console.log("bal: ", punt);
                }
            }

        })

    })

}
startGame.addEventListener("click", st)

const questions = localStorage.getItem("questionGame") ? JSON.parse(localStorage.getItem("questionGame")) : []
if (questions.length === 0) {
    forPlay.innerHTML = `<h1 class="no-game">No game created yet😕</h1>`
}
else {

    questions.forEach((e, i) => {
        forPlay.innerHTML = forPlay.innerHTML + `
        <div class="for-play-child">
            <h1 class="created-by">created by: ${e.createdBy}</h1>
            <div class="for-play-questions">
            ${e.questions.map((q, j) => `
                <div class="for-play-question">
                    <span>${q.q}</span>
                    <div class="for-play-answers">
                        <button class="btn5 btn-same" onclick="findAnswer(${i}, ${j}, '1');">${q.a1}</button>
                        <button class="btn6 btn-same" onclick="findAnswer(${i}, ${j}, '2');">${q.a2}</button>
                    </div>
                </div>
            `).join("")}
            </div>  
        </div>
    `

    })
}


const names = ["Eli", "Veli", "Can", "Aysel", "Nigar", "Tural", "Emin"];
let remainingNames = [...names];
const box = document.querySelector(".sec-5")
const inp = document.querySelector(".input-1")
const timerEl = document.getElementById("timer")
const scoreEl = document.getElementById("score")
const gameOverEl = document.getElementById("game-over")
const endText = document.getElementById("end-text")
let words = [];
let scoree = 0
let timeLeft = 60
const timerInt = setInterval(() => {
    timeLeft--
    timerEl.innerText = timeLeft
    if (timeLeft <= 0) finishGame("Vaxt bitdi! Uduzdun!", "red")
}, 1000)
const spawnInt = setInterval(() => {
    if (remainingNames.length === 0) return clearInterval(spawnInt)
    const randIdx = Math.floor(Math.random() * remainingNames.length)
    const text = remainingNames.splice(randIdx, 1)[0]
    const bo = document.createElement("div")
    bo.className = "word"
    bo.innerText = text
    bo.style.left = Math.random() * 400 + "px"
    bo.style.top = "30px"
    box.appendChild(bo)
    words.push({
        el: bo,
        top: 30, text
    });
}, 2000);
const fallInt = setInterval(() => {
    words.forEach(item => {
        item.top += 1.5
        item.el.style.top = item.top + "px"
        if (item.top >= 230) alert("Ad yerə dsdu! Uduzdun!", "red");
    })
}, 30)
inp.addEventListener("input", () => {
    const val = inp.value.trim().toLowerCase();
    const idx = words.findIndex(w => w.text.toLowerCase() === val);
    if (idx !== -1) {
        words[idx].el.remove();
        words.splice(idx, 1);
        inp.value = "";
        scoree += 10;
        scoreEl.innerText = scoree;

        if (remainingNames.length === 0 && words.length === 0) {
            alert("Siyahidaki elementler bitti!")
        }
    }
});