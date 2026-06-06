const express = require("express");
const app = express();

// Middleware to parse JSON data
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});

// Simple String Response
app.get("/welcome", (req, res) => {
  res.send("Welcome to Express Learning");
});

// JSON Response
app.get("/student", (req, res) => {
  res.json({
    name: "John",
    course: "MERN Stack",
    batch: 13
  });
});

// GET Request With URL Query
app.get("/search", (req, res) => {
  res.json(req.query);
});

// Simple POST Request
app.post("/register", (req, res) => {
  res.json({
    message: "Data Received.",
    data: req.body
  });
});

// POST Request With URL Query
app.post("/product", (req, res) => {
  res.json({
    productId: req.query.id
  });
});

// POST Request With Header Properties
app.post("/login", (req, res) => {
  const username = req.headers.username;
  const password = req.headers.password;

  res.json({
    username,
    password
  });
});

//Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});