// ALTERNATIVAS DO QUIZ

// Habilidades praticadas. Toda pergunta aponta para uma delas em "skill".
const skills = {
    letras: "🔤 Letras parecidas",
    sons: "🎵 Sons parecidos",
    tonicidade: "⚡ Sílaba tônica",
    separacao: "📝 Separação de palavras"
}

const questions = [
// 🔡 Troca de letras parecidas (p/b, g/q)
    {
        skill: "letras",
        question: "COMO ESCREVE?",
        audio: "audio/pato.opus",
        image: "assets/pato.jpeg",
        answers: [
            {text: 'Pato', correct: true},
            {text: 'Bato', correct: false},   // PATO
            {text: 'Patu', correct: false},
            {text: 'Gato', correct: false}
        ]
    },
    {
        skill: "letras",
        question: "COMO ESCREVE?",
        audio: "audio/bola.opus",
        image: "assets/bola.avif",
        answers: [
            {text: 'Bola', correct: true},
            {text: 'Pola', correct: false},     // BOLA
            {text: 'Bóra', correct: false},
            {text: 'Cola', correct: false}
        ]
    },
    {
        skill: "letras",
        question: "COMO ESCREVE?",
        audio: "audio/gato.opus",
        image: "assets/gato.jpeg",
        answers: [
            {text: 'Gato', correct: true},
            {text: 'Qato', correct: false},         // GATO
            {text: 'Bato', correct: false},
            {text: 'Gatu', correct: false}
        ]
    },
    {
        skill: "letras",
        question: "COMO ESCREVE?",
        audio: "audio/queijo.opus",
        image: "assets/queijo.jpeg",
        answers: [
            {text: 'Queijo', correct: true},
            {text: 'Gueijo', correct: false},     // QUEIJO
            {text: 'Quijo', correct: false},
            {text: 'Beijo', correct: false}
        ]
    },


// 🔊 Confusão de sons (s/z, rr/r, e/i, o/ô)
    {
        skill: "sons",
        question: "COMO ESCREVE?",
        audio: "audio/casa.opus",
        image: "assets/casa.jpeg",
        answers: [
            {text: 'Casa', correct: true},
            {text: 'Caza', correct: false},   // CASA
            {text: 'Cassa', correct: false},
            {text: 'Gassa', correct: false}
        ]
    },
    {
        skill: "sons",
        question: "COMO ESCREVE?",
        audio: "audio/sapo.opus",
        image: "assets/sapo.jpeg",
        answers: [
            {text: 'Sapo', correct: true},
            {text: 'Zapo', correct: false},     // SAPO
            {text: 'Sappo', correct: false},
            {text: 'Sabu', correct: false}
        ]
    },
    {
        skill: "sons",
        question: "COMO ESCREVE?",
        audio: "audio/rato.opus",
        image: "assets/rato.jpeg",
        answers: [
            {text: 'Rato', correct: true},
            {text: 'Rrato', correct: false},         // RATO
            {text: 'Lato', correct: false},
            {text: 'Ratu', correct: false}
        ]
    },
    {
        skill: "sons",
        question: "COMO ESCREVE?",
        audio: "audio/pente.opus",
        image: "assets/pente.jpeg",
        answers: [
            {text: 'Pente', correct: true},
            {text: 'Pinti', correct: false},     // PENTE
            {text: 'Pentchi', correct: false},
            {text: 'Penti', correct: false}
        ]
    },
    {
        skill: "sons",
        question: "COMO ESCREVE?",
        audio: "audio/bola.opus",
        image: "assets/bola.avif",
        answers: [
            {text: 'Bola', correct: true},
            {text: 'Bôla', correct: false},     // BOLA
            {text: 'Pola', correct: false},
            {text: 'Bóla', correct: false}
        ]
    },
// 📖 Tonicidade / Palavras parecidas
    {
        skill: "tonicidade",
        question: "COMO ESCREVE?",
        audio: "audio/janela.opus",
        image: "assets/janela.jpeg",
        answers: [
            {text: 'Janela', correct: true},        // JANELA
            {text: 'Janelá', correct: false},
            {text: 'Janéla', correct: false},
            {text: 'Janella', correct: false}
        ]
    },
    {
        skill: "tonicidade",
        question: "COMO ESCREVE?",
        audio: "audio/banana.opus",
        image: "assets/banana.jpeg",
        answers: [
            {text: 'Banana', correct: true},
            {text: 'Banána', correct: false},       // BANANA
            {text: 'Bánana', correct: false},
            {text: 'Banna', correct: false}
        ]
    },

// ✂️ Separação de palavras
    {
        skill: "separacao",
        question: "COMO ESCREVE?",
        audio: "audio/uma_casa.opus",
        image: "assets/casa.jpeg",
        answers: [
            {text: 'Umacasa', correct: false},
            {text: 'Uma casa', correct: true},          // UMA CASA
            {text: 'U macasa', correct: false},
            {text: 'Uma-casa', correct: false}
        ]
    },
    {
        skill: "separacao",
        question: "COMO ESCREVE?",
        audio: "audio/o_menino.opus",
        image: "assets/menino.jpeg",
        answers: [
            {text: 'O menino', correct: true},
            {text: 'Omenino', correct: false},
            {text: 'O me nino', correct: false},        // O MENINO
            {text: 'O-meninu', correct: false}
        ]
    }
]

if (typeof module !== 'undefined') {
    module.exports = { questions, skills }
}
