// Every program/app must have something to handle the error

const express = require('express');
const app = express();
const port = 8080;

// Regular route that might throw an error
app.get('/error-demo', (req, res, next) => {
    try {
        // Simulate an error
        throw new Error('Something went wrong!');
    } catch (error) {
        next(error); // Pass error to the error handler
    }
});

// Error-handling middleware, have extra parameter in front of all
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: 'An error occurred',
        error: process.env.NODE_ENV === 'production' ? {} : err
    });
}); 

app.listen(port, () => {
    console.log(`Example app listening at http://localhost/${port}`);
});