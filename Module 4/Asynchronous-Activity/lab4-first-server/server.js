
// File: server.js
// Multi-Route HTTP Server

const http = require("http");

const server = http.createServer((req, res) => {

    // HOME ROUTE
    if (req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Welcome to My Node.js Server!</h1>
            <p>Visit /profile /courses.</p>
        `);
    }

    // PROFILE ROUTE
    else if (req.url === "/profile") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>My Profile</h1>
            <p>Full Name: Shadrach Vincent Dela Cruz</p>
            <p>Year/Section: BSIT-II LabB</p>
            <p>Favorite Programming Language: JavaScript</p>
        `);
    }

    // COURSES ROUTE
    else if (req.url === "/courses") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>IT Courses</h1>
            <ul>
                <li>Web Development</li>
                <li>Database Management</li>
                <li>Computer Programming</li>
            </ul>
        `);
    }

    // 404 FALLBACK ROUTE
    else {
        res.writeHead(404, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The requested page does not exist.</p>
        `);
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});