const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());

const fs =require("fs");

let products = JSON.parse(fs.readFileSync("products.json", "utf8"));



app.use(express.json());


app.get("/api/products",(req, res) => {
    res.json(products);
});

app.post("/api/products", (req, res) => {
    if (!req.body.name || !req.body.price) {
        return res.status(400).json({ error: "Missing name or price" });
    }
    let newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(newProduct);
    fs.writeFileSync("products.json", JSON.stringify(products, null, 2));
    res.json(newProduct);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000/api/products");
});