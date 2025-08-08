/*
Express JS not only popular for creating API, but RESTful API
REpresentational State Transfer is a API architecture style
    - not a protocol or standard as no need to enforce it when implementing
    - however, follow it would give compatibility advantage

Full documentation on RESTful API
    - https://restfulapi.net/resource-naming/

Core Concepts:
    - Representations: Resources can have multiple representations (JSON, XML, etc.)
    - Resources: Everything is a resource (user, product, order)
        - Resource Naming: Use nouns, not verbs (e.g., /users not /getUsers)
        - Pluralization: Use plural for collections (/users/123 not /user/123)
        - Hierarchy: Nest resources to show relationships (/users/123/orders)
        - Filtering/Sorting: Use query parameters for optional operations (/products?category=electronics&min_price=100)
        - Versioning Strategy: Plan for API versioning from the start (e.g., /v1/users vs /v2/users).
    - Stateless: Each request contains all necessary information
    - Cacheable: Responses define their cacheability
    - Uniform Interface: Consistent way to access and manipulate resources
        - Keep URLs consistent: Choose a convention (kebab-case, camelCase) and stick to it
    - Layered System: Client doesn't need to know about the underlying architecture

RESTful APIs use HTTP requests
- to perform CRUD operations (Create, Read, Update, Delete) on resources
- represented as URLs
- each method has specific semantics
    - Safe Methods: GET, HEAD, OPTIONS (should not modify resources)
    - Idempotent Methods: GET, PUT, DELETE (multiple identical requests = same effect as one)
    - Non-Idempotent: POST, PATCH (may have different effects with multiple calls)
*/

const express = require('express');
const app = express();

// Middleware for parsing JSON
app.use(express.json());

let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

// GET - Retrieve all users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// GET - Retrieve a specific user
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
});

// POST - Create a new user
app.post('/api/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        email: req.body.email
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT - Update a user completely
app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = req.body.name;
    user.email = req.body.email;

    res.json(user);
});

// DELETE - Remove a user
app.delete('/api/users/:id', (req, res) => {
    const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
    if (userIndex === -1) return res.status(404).json({ message: 'User not found' });

    const deletedUser = users.splice(userIndex, 1);
    res.json(deletedUser[0]);
});

app.listen(8080, () => {
    console.log('REST API server running on port 8080');
}); 