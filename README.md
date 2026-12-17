# 🎯 Quiz de Leitura e Escrita

Feito para apoiar, de forma interativa e prática, um estudante autista nível 2 do 3º ano do ensino fundamental da rede pública municipal do Recife. O estudante tinha dificuldades na escrita e na leitura: sílabas tônicas, letras parecidas e confusão fonética.

**▶️ [Jogar agora](https://igorblq.github.io/quiz-alfabetizacao/)**

No jogo, o estudante vê uma imagem, ouve a palavra e escolhe como ela se escreve.

## O que o quiz trabalha

### 📖 Leitura

- ⚡ **Sílabas tônicas:** dificuldade em colocar a sílaba tônica no lugar correto.
- 🔤 **Letras parecidas:** confusão entre letras de traço semelhante (p/b, g/q).
- 🎵 **Confusão fonética:** dificuldades com sons (s/z, o/ô, e/i, ss, rr).

### ✍️ Escrita

- 📝 **Separação de palavras:** não separa corretamente palavras, especialmente com artigos, conjunções e pronomes curtos.

## Recursos

- Áudio de cada palavra, tocado automaticamente e com botão para ouvir de novo
- Resposta explicada em texto, e não só por cor
- Resultado separado por habilidade
- Rodada extra só com as palavras erradas
- Funciona no celular, pelo teclado e com leitor de tela

## Como executar

Não há nada para instalar: baixe o projeto e abra o `index.html` no navegador.

Para rodar os testes (Node 22 ou mais novo):

```bash
npm test
```

## Como adicionar uma palavra

1. Coloque a imagem em `assets/` e o áudio em `audio/`.
2. Adicione a pergunta em `questions.js`:

```js
{
    skill: "letras", // letras, sons, tonicidade ou separacao
    question: "COMO ESCREVE?",
    audio: "audio/pato.opus",
    image: "assets/pato.jpeg",
    answers: [
        {text: 'Pato', correct: true},
        {text: 'Bato', correct: false},
        {text: 'Patu', correct: false},
        {text: 'Gato', correct: false}
    ]
}
```

3. Rode `npm test` para conferir se está tudo certo.

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| `index.html`, `style.css` | Página e aparência |
| `questions.js` | Perguntas e habilidades |
| `quiz.js` | Regras do quiz, sem acesso à página |
| `script.js` | Interação com a página |
| `tests/` | Testes das regras e das perguntas |
