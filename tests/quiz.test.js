const test = require('node:test')
const assert = require('node:assert/strict')
const { shuffle, summarizeBySkill, wrongQuestions } = require('../quiz.js')

test('shuffle keeps every item and does not change the original list', () => {
    const original = [1, 2, 3, 4, 5]
    const result = shuffle(original)
    assert.deepEqual(original, [1, 2, 3, 4, 5])
    assert.deepEqual([...result].sort(), original)
})

test('shuffle order follows the random source', () => {
    assert.deepEqual(shuffle([1, 2, 3], () => 0), [2, 3, 1])
    assert.deepEqual(shuffle([1, 2, 3], () => 0.999), [1, 2, 3])
})

const results = [
    { question: { id: 'a', skill: 'letras' }, correct: true },
    { question: { id: 'b', skill: 'letras' }, correct: false },
    { question: { id: 'c', skill: 'sons' }, correct: true }
]

test('summarizeBySkill counts hits and totals per skill', () => {
    assert.deepEqual(summarizeBySkill(results), {
        letras: { correct: 1, total: 2 },
        sons: { correct: 1, total: 1 }
    })
})

test('wrongQuestions returns only the missed questions', () => {
    assert.deepEqual(wrongQuestions(results), [{ id: 'b', skill: 'letras' }])
    assert.deepEqual(wrongQuestions([]), [])
})
