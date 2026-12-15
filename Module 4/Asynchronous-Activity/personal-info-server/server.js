
// File: server.js
const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <html>
        <head>
            <title>My Personal Information</title>
        </head>
        <body>
            <h1>Shadrach Vincent Dela Cruz</h1>
            <h3>BSIT - II LabB</h3>

            <p>
                Hello! I am an Information Technology student
                who enjoys learning programming and technology.
            </p>

            <hr>

            <h3>My Programming Interests</h3>
            <ul>
                <li>Web Development</li>
                <li>JavaScript Programming</li>
                <li>Database Management</li>
                <li>Mobile Application Development</li>
            </ul>
        </body>
        </html>
    `);
});

server.listen(4000, () => {
    console.log("Personal Info Server running at http://localhost:4000");
});