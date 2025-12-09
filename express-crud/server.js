const express = require("express");       // Import express
const app = express();                     // Create express app
const userRoutes = require("./routes/userroutes");  // Import routes
const PORT = 5000;                         // Port number

app.use(express.json());                   // Middleware → parse JSON

app.get("/", (req, res) => {
    res.send("Welcome to Express");
});

// Use the routes file
app.use("/api/users", userRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
