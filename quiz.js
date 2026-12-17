// Regras do quiz, sem acesso à página, para poderem ser testadas com Node.

// Fisher-Yates: devolve uma cópia embaralhada, sem alterar a lista original.
function shuffle(list, random = Math.random) {
    const copy = [...list]
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1))
        const item = copy[i]
        copy[i] = copy[j]
        copy[j] = item
    }
    return copy
}

// Soma acertos e total por habilidade. Cada resultado é { question, correct }.
function summarizeBySkill(results) {
    const summary = {}
    results.forEach(({ question, correct }) => {
        const entry = summary[question.skill] ??= { correct: 0, total: 0 }
        entry.total++
        if (correct) entry.correct++
    })
    return summary
}

function wrongQuestions(results) {
    return results.filter(result => !result.correct).map(result => result.question)
}

if (typeof module !== 'undefined') {
    module.exports = { shuffle, summarizeBySkill, wrongQuestions }
}
