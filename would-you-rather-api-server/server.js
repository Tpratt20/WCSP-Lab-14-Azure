// Imports express
const express = require('express')

const path = require('path')

// imports index.js
const indexRouter = require('./routes/index')

// App constructor
const app = express()



const staticFilesPath = path.join(__dirname, 'client', 'dist')

const staticFiles = express.static(staticFilesPath)

app.use('/', staticFiles)



// Tells express to use routes/index as it's router
app.use('/', indexRouter)

// Tells express to use port 3000 unless told otherwise. Contains a callback function to let developer know the server is running and on which port
const server = app.listen(process.env.PORT || 3000, function() {
    console.log('Server running on port ', server.address().port)
})

