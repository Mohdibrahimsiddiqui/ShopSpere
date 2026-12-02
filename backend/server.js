 require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Product = require("./models/product.js");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
 app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
    res.send("Welcome to ShopSphere API");
});

app.get("/products", (req, res) => {
    res.send("All Products Will Display Here");
});

    app.post("/products",async (req, res) => {
        console.log(req.body);
  const newProduct = await Product.create (req.body);
   res.json(newProduct);
});

    app.get ("/productss", async (req,res) => {
        console.log(req.body);
    const products = await Product.find ({});
    res.json(products);
    console.log(products);
    })

     app.get("/products/:id", async (req, res) => {
    const products = await Product.findById(req.params.id);

    if (!products) {
        return res.status(404).json({
            message: "Product Not Found"
        });
    }

    res.json(products);
});

// Database connection and server startup
async function main() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

main().catch(err => {
    console.error("Database connection failed:", err);
});