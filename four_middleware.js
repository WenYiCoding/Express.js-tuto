// Express middleware can
//  - execute codes
//  - process requests
//  - preprocess responds

// Frontend -> raw data -> middleware -> processed data + function -> backend

// One of the middleware is express json, to parse JSON request bodies
const express = require('express');
const app = express();
const port = 8080;

// To apply the middleware, call use method and enter middleware
app.use(express.json());    // if you comment this line, the response will return error

app.post("/tshirt/:id", (req, res) => {
    const { id } = req.params;  // extract prop "id" from the params of the request, destructuring assignment
    const { logo } = req.body;

    if (!logo) {
        res.status(418).send({
            message: "We need a logo!",
        });
    }

    res.send({
        tshirt: `👕 with logo ${logo} and id ${id}`,
    });
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

// Run the file
// node four_middleware

// Try send request
// http://localhost:8080/tshirt/123
//  - post method
//  - set request body data as JSON
//     {
//         "logo": "🧨"
//     }

// If express json is not used, web app will return
// > Cannot destructure property 'logo' of 'req.body' as it is undefined.

// This is because the request is in json and unable to destruct it without middleware