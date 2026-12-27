const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());

app.get("/", (req, res) => {
    res.send("Home page");
});

app.get("/about",(req,res) => {
    res.send("About Abd");
});

app.get("/api/products",(req, res) => {
    res.json([
        { id: 1, name: "Laptop", price: 1200 },
        { id: 2, name: "Mouse", price: 25 },
        { id: 3, name: "Keyboard", price: 45 }
    ]);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});