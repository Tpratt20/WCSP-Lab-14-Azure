// Imports express and it's Router method
const express = require('express')
const router = express.Router()

// imports wyr_questions.js
const randomWyrQuestion = require('../model/wyr_questions')

// returns a placeholder upon receiving a get request for the homepage. Type localhost:3000/wyr to use site
router.get('/', function(req, res, next) {
    res.send('Placeholder for home page')
})

router.get('/wyr', function(req, res, next) {

    // calls a function from wyr_questions.js that returns a random set of questions as a JSON object, then responds to the user with that object
    const wyr = randomWyrQuestion()

    res.json(wyr)

})


module.exports = router