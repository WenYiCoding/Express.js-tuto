// Here is the example API
const express = require('express');
const app = express();
const port = 8080;

const versionsResponse = {
    versions: [
        {
            status: "CURRENT",
            updated: "2011-01-21T11:33:21Z",
            id: "v2.0",
            links: [
                {
                    href: "http://127.0.0.1:8774/v2/",
                    rel: "self"
                }
            ]
        },
        {
            status: "EXPERIMENTAL",
            updated: "2013-07-23T11:33:21Z",
            id: "v3.0",
            links: [
                {
                    href: "http://127.0.0.1:8774/v3/",
                    rel: "self"
                }
            ]
        }
    ]
};

const versionDetailsResponse = {
    version: {
        status: "CURRENT",
        updated: "2011-01-21T11:33:21Z",
        "media-types": [
            {
                base: "application/xml",
                type: "application/vnd.openstack.compute+xml;version=2"
            },
            {
                base: "application/json",
                type: "application/vnd.openstack.compute+json;version=2"
            }
        ],
        id: "v2.0",
        links: [
            {
                href: "http://127.0.0.1:8774/v2/",
                rel: "self"
            },
            {
                href: "http://docs.openstack.org/api/openstack-compute/2/os-compute-devguide-2.pdf",
                type: "application/pdf",
                rel: "describedby"
            },
            {
                href: "http://docs.openstack.org/api/openstack-compute/2/wadl/os-compute-2.wadl",
                type: "application/vnd.sun.wadl+xml",
                rel: "describedby"
            }
        ]
    }
};

app.get('/', (req, res) => {
    const status = req.query.status;

    if (status === '300') {
        return res.status(300).json(versionsResponse);
    }

    res.status(200).json(versionsResponse);
});

app.get('/v2', (req, res) => {
    const status = req.query.status;

    if (status === '203') {
        return res.status(203).json(versionDetailsResponse);
    }

    res.status(200).json(versionDetailsResponse);
});

app.listen(port, () => {
    console.log(`API listening at http://localhost:${port}`);
});

// If we want user to use our API properly, obviously we need a document
// But document can be messy and render it useless
// So we should set a standard when documenting our API
// There are many standards, OpenAPI is one of popular API documentation standard/specification

// Here is the tools and reference for making documentation with OpenAPI standard
// OpenAPI specification
//  - https://swagger.io/specification/
// Swagger UI, visually render documentation for an API defined with the OpenAPI (Swagger) Specification
//  - https://swagger.io/tools/swagger-ui/download/
// Swagger Editor: design, define and document HTTP-based and event-driven APIs using the OpenAPI and AsyncAPI specifications
//  - https://swagger.io/tools/swagger-editor/download/