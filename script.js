const startButton = document.getElementById('start-btn')
const nextButton = document.getElementById('next-btn')
const retryButton = document.getElementById('retry-btn')
const questionContainerElement = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answersButtonsElement = document.getElementById('answer-buttons')
const scoreDisplay = document.getElementById('score-display')
const feedbackElement = document.getElementById('feedback')
const introElement = document.getElementById('intro')
const statusBar = document.getElementById('status-bar')
const progressText = document.getElementById('progress-text')
const progressBar = document.getElementById('progress-bar')

let shuffledQuestions, currentQuestionIndex, score, results
const player = new Audio()

const container = document.getElementById('container')
const LEAVE_DURATION = 250 // ms, igual à duração de "question-out" no style.css
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

startButton.addEventListener('click', () => startGame(questions))
retryButton.addEventListener('click', () => startGame(wrongQuestions(results)))
nextButton.addEventListener('click', () => {
    nextButton.disabled = true // evita pular uma pergunta com clique duplo
    container.classList.add('leaving')
    setTimeout(goToNext, reducedMotion.matches ? 0 : LEAVE_DURATION)
})

function goToNext() {
    container.classList.remove('leaving')
    nextButton.disabled = false
    currentQuestionIndex++
    if (currentQuestionIndex < shuffledQuestions.length) {
        setNextQuestion()
    } else {
        endGame()
    }
}

function startGame(questionList) {
    introElement.classList.add('hide')
    startButton.classList.add('hide')
    retryButton.classList.add('hide')
    const oldFinalScore = document.getElementById('final-score')
    if (oldFinalScore) oldFinalScore.remove()
    shuffledQuestions = shuffle(questionList)
    currentQuestionIndex = 0
    score = 0
    results = []
    updateScore()
    statusBar.classList.remove('hide')
    questionContainerElement.classList.remove('hide')
    setNextQuestion()
}

function updateScore() {
    scoreDisplay.innerText = score
    
    scoreDisplay.classList.add("updated")
    setTimeout(() => {
        scoreDisplay.classList.remove("updated")
    }, 300)
}

function setNextQuestion() {
    resetState()
    progressText.innerText = `Pergunta ${currentQuestionIndex + 1} de ${shuffledQuestions.length}`
    progressBar.max = shuffledQuestions.length
    progressBar.value = currentQuestionIndex + 1
    showQuestion(shuffledQuestions[currentQuestionIndex])
}

function showQuestion(question) {
    questionElement.innerHTML = ""

    if (question.audio) {
        const audioBtn = document.createElement("button")
        audioBtn.innerText = "OUVIR"
        audioBtn.classList.add("btn", "audio-btn")
        audioBtn.addEventListener("click", () => playAudio(question.audio))
        questionElement.appendChild(audioBtn)
        playAudio(question.audio)
    }

    if (question.image) {
        const img = document.createElement("img")
        img.src = question.image
        img.alt = question.answers.find(answer => answer.correct).text
        img.classList.add("question-img")
        questionElement.appendChild(img)
    }

    if (question.question) {
        const text = document.createElement("div")
        text.innerText = question.question
        questionElement.appendChild(text)
    }

    const shuffledAnswers = shuffle(question.answers)
    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button')
        button.innerText = answer.text
        button.classList.add('btn')
        if (answer.correct) {
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
        button.style.setProperty('--order', answersButtonsElement.children.length)
        answersButtonsElement.appendChild(button)
    })
}

function playAudio(src) {
    player.src = src
    // O navegador pode bloquear ou interromper o som; o botão continua disponível.
    player.play().catch(() => {})
}

function resetState() {
    player.pause()
    feedbackElement.innerText = ''
    clearStatusClass(document.body)
    nextButton.classList.add('hide')
    while (answersButtonsElement.firstChild) {
        answersButtonsElement.removeChild
        (answersButtonsElement.firstChild)
    }
}

function selectAnswer(e) {
    const selectedButton = e.target
    const correct = selectedButton.dataset.correct === 'true'
    results.push({ question: shuffledQuestions[currentQuestionIndex], correct })

    Array.from(answersButtonsElement.children).forEach(button => {
        button.disabled = true
    })

    if (correct) {
        score++
        updateScore()
    }

    setStatusClass(document.body, correct)
    Array.from(answersButtonsElement.children).forEach(button => {
        if (button.dataset.correct) {
            button.classList.add('correct')
        } else if (button === selectedButton) {
            button.classList.add('wrong')
        }
    })
    const answer = shuffledQuestions[currentQuestionIndex].answers.find(a => a.correct)
    feedbackElement.innerText = correct
        ? 'Muito bem!'
        : `Quase! O certo é: ${answer.text}`
    const isLast = currentQuestionIndex + 1 === shuffledQuestions.length
    nextButton.innerText = isLast ? 'VER RESULTADO' : 'PRÓXIMA'
    nextButton.classList.remove('hide')
    nextButton.focus()
}

function setStatusClass(element, correct) {
    clearStatusClass(element)
    if (correct) {
        element.classList.add('correct')
    } else {
        element.classList.add('wrong')
    }
}

function clearStatusClass(element) {
    element.classList.remove('correct')
    element.classList.remove('wrong')
}

function endGame() {
    resetState()
    questionContainerElement.classList.add('hide')
    statusBar.classList.add('hide')
    startButton.innerText = 'JOGAR DE NOVO'
    startButton.classList.remove('hide')
    retryButton.classList.toggle('hide', wrongQuestions(results).length === 0)

    const finalScore = document.createElement("div")
    finalScore.id = "final-score"
    const message = document.createElement("p")
    message.innerText = `Fim de jogo! Você acertou ${score} de ${shuffledQuestions.length}!`
    finalScore.appendChild(message)

    const skillList = document.createElement("ul")
    skillList.classList.add("skill-list")
    Object.entries(summarizeBySkill(results)).forEach(([skill, { correct, total }]) => {
        const item = document.createElement("li")
        item.innerText = `${skills[skill]}: ${correct} de ${total}`
        skillList.appendChild(item)
    })
    finalScore.appendChild(skillList)

    document.querySelector(".controls").before(finalScore)
}
