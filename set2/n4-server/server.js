/*
Full Name: Jessie B. Maralit
Section: IV-BSIT A
Activity: N4 - Basic HTTP Server
Date: December 3, 2026
*/

const http = require("http");

const server = http.createServer((request, response) => {
    let statusCode = 200;
    let pageContent;

    // Use the requested URL to choose the page.
    if (request.url === "/") {
        pageContent = "<h1>Home Page</h1><p>Name: Jessie B. Maralit</p><p>Section: IV-BSIT A</p>";
    } else if (request.url === "/about") {
        pageContent = "<h1>About Me</h1><p>I am Jessie B. Maralit, a BSIT student learning Node.js.</p>";
    } else if (request.url === "/contact") {
        pageContent = "<h1>Contact Page</h1><p>This is my contact page for ELEC 3 N4.</p>";
    } else {
        statusCode = 404;
        pageContent = "<h1>404</h1><p>Page not found</p>";
    }

    response.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });
    response.end(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>ELEC 3 N4</title></head><body>${pageContent}</body></html>`);
});

server.listen(8000, () => {
    console.log("N4 server running at http://localhost:8000");
    console.log("Prepared by Jessie B. Maralit | IV-BSIT A");
});
