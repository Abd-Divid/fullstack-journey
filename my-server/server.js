const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());



app.use(express.json());

const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("store.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL
  )
`);

let count = db.prepare("SELECT COUNT(*) AS total FROM products").get().total;
if (count === 0) {
    let insert = db.prepare("INSERT INTO products (name, price) VALUES (?, ?)");
    insert.run("Laptop", 1200);
    insert.run("Mouse", 25);
    insert.run("Keyboard", 45);
}


app.get("/api/products",(req, res) => {
    let products = db.prepare("SELECT * FROM products").all();
    res.json(products);
});

app.post("/api/products", (req, res) => {
    if (!req.body.name || !req.body.price) {
        return res.status(400).json({ error: "Missing name or price" });
    }
    let result = db.prepare("INSERT INTO products (name, price) VALUES (?, ?)").run(req.body.name, req.body.price);
    let newProduct = db.prepare("SELECT * FROM products WHERE id = ?").get(result.lastInsertRowid);
    res.json(newProduct);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000/api/products");
});