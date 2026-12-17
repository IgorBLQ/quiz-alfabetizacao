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

if (typeof module !== 'undefined') {
    module.exports = { shuffle }
}
