const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });

    if (req.url === "/health") {
        res.end(JSON.stringify({
            status: "healthy",
            service: "nodejs-ec2-cicd"
        }));
        return;
    }

    res.end(JSON.stringify({
        message: "Hello! My Node.js application is running on AWS EC2.",
        status: "success"
    }));
});

server.listen(3000, "0.0.0.0", () => {
    console.log("Server running on port 3000");
});
