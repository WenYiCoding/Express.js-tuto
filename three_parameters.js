const express = require('express');
const app = express();
const port = 8080;

// We can set URL to be dynamic by setting parameters

// Route parameters
// example: http://localhost:8080/users/123/books/456
app.get('/users/:userId/books/:bookId', (req, res) => {
    // Access parameters using req.params
    res.send(`User ID: ${req.params.userId}, Book ID: ${req.params.bookId}`);
});

// Query parameters
// example: http://localhost:8080/search?q=express&page=2
// example: http://localhost:8080/search?q=express&category=framework
app.get('/search', (req, res) => {
    // Access query parameters using req.query
    const { q, category } = req.query;
    res.send(`Search query: ${q}, Category: ${category || 'none'}`);
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

// Run this file
// > node three_parameters.js

// Try the mentioned example

