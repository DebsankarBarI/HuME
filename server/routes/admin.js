const express = require("express");
const User = require("../models/User");
const Post = require("../models/Post");
const router = express.Router();

// Fetch all system users safely (never exposing password fields)
router.get("/users", async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: "Failed to load management directory" });
    }
});

// Drop account and cleanup relative user content
router.delete("/user/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        await Post.deleteMany({ userId: req.params.id }); // Cascading deletion of user posts
        res.json({ message: "Account and relative content permanently purged" });
    } catch (error) {
        res.status(500).json({ error: "Purge process interrupted" });
    }
});

module.exports = router;