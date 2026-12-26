const http = require("http");

const server = http.createServer((req, res) => {
    if (req.url === "/"){
        res.end("Home page");
    } else if (req.url === "/about") {
        res.end("About Abd");
    } else if (req.url === "/api/products") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify([
            { id: 1, name: "Laptop", price: 1200 },
            { id: 2, name: "Mouse", price: 25 },
            { id: 3, name: "Keyboard", price: 45 }
        ]));
    } else {
        res.end("Page not found");
    }
});

server.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});