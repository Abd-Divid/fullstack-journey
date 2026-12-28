const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());

let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 45 }
];

app.use(express.json());


app.get("/api/products",(req, res) => {
    res.json(products);
});

app.post("/api/products", (req, res) => {
    let newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(newProduct);
    res.json(newProduct);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});