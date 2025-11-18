// Task:
// Create a backend endpoint that returns a list of items from a database, with optional filtering via query parameters.

/* Example Requests:
  /api/products?category=books
  /api/products?maxPrice=20
  /api/products?category=games&maxPrice=50
*/

// Returns a JSON list of products with fields (id, name, category, price)

const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/products");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

app.use("/health", (req, res) => {
  res.status(200).send({ status: "ok" });
});

app.listen(3000, () => console.log("Listening on port 3000"));
