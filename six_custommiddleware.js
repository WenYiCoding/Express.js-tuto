// Middleware can be created by ourselves
const express = require('express');
const app = express();
const port = 8080;

// Best Practices for Custom Middleware:
// 1. Keep middleware focused on a single responsibility
// 2. Document the middleware's purpose and requirements
// 3. Handle errors appropriately
// 4. Consider performance implications
// 5. Make middleware configurable through options

// Middleware always have these parameters: req, res, next
function customMiddleware(req, res, next) {
    console.log(req.protocol)
    console.log(req.hostname)
    console.log(req.path)
    console.log(req.originalUrl)
    console.log(req.subdomains)
    console.log("Middleware done, passing to next function...");
    next();
}

app.use(customMiddleware);

app.listen(8080, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});