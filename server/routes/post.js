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

// 3. Get All Posts (UPDATED: Fully populated with usernames, avatars, and likes array profiles)
router.get("/all", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("userId", "username profilePic") // Fetch post author profile details
            .populate("likes", "username profilePic")  // NEW: Fetch details of users who liked it!
            .populate("comments.userId", "username profilePic")
            .sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: "Failed to load posts repository streams" });
    }
});

// 4. Like / Unlike a Post (OPTIMIZED: Now populates and passes the updated post back)
router.put("/:id/like", async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId || userId === "") {
            return res.status(400).json({ message: "Invalid User ID submission" });
        }

        const postCheck = await Post.findById(req.params.id);
        if (!postCheck) return res.status(404).json({ message: "Post not found" });

        let updatedPost;
        if (!postCheck.likes.includes(userId)) {
            // Like post and return the newly populated state array
            updatedPost = await Post.findByIdAndUpdate(
                req.params.id,
                { $push: { likes: userId } },
                { new: true }
            ).populate("userId", "username profilePic").populate("likes", "username profilePic");
            
            res.status(200).json({ message: "Post liked!", post: updatedPost });
        } else {
            // Unlike post and return the clean updated state array
            updatedPost = await Post.findByIdAndUpdate(
                req.params.id,
                { $pull: { likes: userId } },
                { new: true }
            ).populate("userId", "username profilePic").populate("likes", "username profilePic");
            
            res.status(200).json({ message: "Post unliked!", post: updatedPost });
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