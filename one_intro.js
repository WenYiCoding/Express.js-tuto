// Install Express.js in the project
// > npm i express --save

// Import express
const express = require('express');
// Create an app, express is an web app framework
const app = express();
// Define port to run
const port = 8080;

// Express.js is often used for making Application Programming Interface
//  - API often receive Uniform Resource Locator, extract Uniform Resource Identifier, then execute statements base on it
//  - is a way to communicate between different softwares/programmes

// Handle data often look like this
// express().httpMethod(route, (req, res) => {...})
//  - req = request
//  - res = respond
app.get('/', (req, res) => {
    // we can set status for response
    res
    .status(200)
    .send('Hello World from Express!');
});

// Start the server
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

// Now run this file using node
// > node one_intro.js

// The app is running, we can access it on the browser
// Open dev tool and go to "Network" tab
// We can see the requests and their responds

// The app is always listening, so we have to exit manually
// Ctrl + C