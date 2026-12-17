const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { questions, skills } = require('../questions.js')

const root = path.join(__dirname, '..')

questions.forEach((question, index) => {
    const correct = question.answers.filter(answer => answer.correct)

    test(`question ${index + 1} (${correct[0]?.text}) is valid`, () => {
        assert.equal(correct.length, 1, 'needs exactly one correct answer')

        const texts = question.answers.map(answer => answer.text)
        assert.equal(new Set(texts).size, texts.length, 'has repeated answers')

        assert.ok(question.skill in skills, `unknown skill: ${question.skill}`)
        assert.ok(fs.existsSync(path.join(root, question.image)), `missing ${question.image}`)
        assert.ok(fs.existsSync(path.join(root, question.audio)), `missing ${question.audio}`)
    })
})
