const express = require("express");
const fetch = require("node-fetch");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    next();
});

// ✅ Your Catalyst URL
const CATALYST_URL = "https://inventory-books-demo-60057328478.development.catalystserverless.in/products";

// ✅ GET products
app.get("/products", async (req, res) => {
    try {
        const response = await fetch(CATALYST_URL);
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ POST products
app.post("/products", async (req, res) => {
    try {
        const response = await fetch(CATALYST_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => {
    console.log("✅ Proxy running at http://localhost:5000");
});
