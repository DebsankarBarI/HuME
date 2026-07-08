 const upload = require("../middleware/upload");
const express = require("express");
const Post = require("../models/Post");

const router = express.Router();

// 1. Create Post (Placeholder text URL format)
router.post("/create", async (req, res) => {
    try {
        const { userId, image, caption } = req.body;

        const post = new Post({
            userId,
            image,
            caption
        });

        await post.save();

        res.status(201).json({
            message: "Post Created",
            post
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

// 2. Upload Post (Real local image upload via Multer)
router.post("/upload", upload.single("image"), async (req, res) => {
    try {
        const post = new Post({
            userId: req.body.userId,
            image: req.file ? req.file.filename : "",
            caption: req.body.caption
        });

        await post.save();

        res.json({
            message: "Image Uploaded",
            post
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

// 3. Get All Posts (Cleaned up duplicate, now populated with usernames)
router.get("/all", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("userId", "username")
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (error) {
        res.status(500).json(error);
    }
});

// 4. Like / Unlike a Post
router.put("/:id/like", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        const { userId } = req.body;

        if (!userId || userId === "") {
            return res.status(400).json({ message: "Invalid User ID submission" });
        }

        if (!post.likes.includes(userId)) {
            // Add the user's ID to the likes array
            await post.updateOne({ $push: { likes: userId } });
            res.status(200).json({ message: "Post liked!" });
        } else {
            // Remove the user's ID if they click it again (Unlike)
            await post.updateOne({ $pull: { likes: userId } });
            res.status(200).json({ message: "Post unliked!" });
        }
    } catch (error) {
        res.status(500).json(error);
    }
});

// 5. Add a Comment to a Post
router.post("/:id/comment", async (req, res) => {
    try {
        const { userId, username, text } = req.body;
        const post = await Post.findById(req.params.id);

        const newComment = {
            userId,
            username,
            text
        };

        post.comments.push(newComment);
        await post.save();

        res.status(200).json({ message: "Comment added!", comments: post.comments });
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;