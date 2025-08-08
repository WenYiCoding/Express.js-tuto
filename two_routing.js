// Hypertext Transfer Protocol (HTTP) is often used for communication in the web
//  - a request-response protocol between a client and server

// HTTP have many methods to request/verb
// - GET
// - POST
// - PUT
// - DELETE
// - and more... (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)

const express = require('express');
const app = express();
const port = 8080;

// Respond to GET request on the root route
app.get('/', (req, res) => {
    res.send('GET request to the homepage');
});

// Respond to POST request on the root route
app.post('/', (req, res) => {
    res.send('POST request to the homepage');
});

// Respond to GET request on the /about route
app.get('/about', (req, res) => {
    res.send('About page');
});

// Catch all other routes
app.all('/*any', (req, res) => {
    res.status(404).send('404 - Page not found');
});

// Start the server
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

// Run this file
// > node two_routing.js

// We can debug it using browser but there are API tools for better debugging and improving API codes
//  - postman (https://www.postman.com/)
//  - insomnia (https://insomnia.rest/)

// Try below test cases
//  - run link on get verb
//  - run link on post verb
//  - run link with /about endpoint on get verb
//  - run link on verbs other than get/post
//  - run link with /asd endpoint on get verb
