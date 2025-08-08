// In the application's request-response cycle, if you use multiple middleware, it will be executed with these rules
//  - the middleware receives and call next()
//  - it executes according to order use/route method is declared
//  - express will be hang and timeout if middleware does not call next()

const express = require('express');
const app = express();
const port = 8080;

// First middleware
app.use((req, res, next) => {
    console.log('Middleware 1: This always runs');
    next();
});

// Second middleware
app.use((req, res, next) => {
    console.log('Middleware 2: This also always runs');
    next();
});

// Route handler
app.get('/', (req, res, next) => {
    console.log('Route handler: GET /');
    res.send('Hello World!');
    next();
});

// Third middleware
app.use((req, res, next) => {
    console.log('Middleware 3: This runs after route handler');
    next();
});

// Forth middleware
app.use((req, res) => {
    console.log('Middleware 4: This will hang as no next() called');
});

// Fifth middleware
app.use((req, res) => {
    console.log('Middleware 5: This will never be accessed');
});

app.listen(8080, () => {
    console.log(`Example app listening at http://localhost:${port}`);
}); 