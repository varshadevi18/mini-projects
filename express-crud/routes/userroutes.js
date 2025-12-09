const express = require("express");
const router = express.Router();

// Dummy users
let users = [
    { id: 1, name: "Varsha" },
    { id: 2, name: "Devi" }
];

// GET all users
router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "All users fetched",
        data: users
    });
});

// GET one user by id
router.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, data: user });
});

// POST → add a new user
router.post("/", (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.json({ success: false, message: "Name is required" });
    }

    const newUser = {
        id: users.length + 1,
        name: name
    };

    users.push(newUser);

    res.json({
        success: true,
        message: "User added",
        data: newUser
    });
});

// EXPORT router
module.exports = router;
