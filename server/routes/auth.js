//  const express = require("express");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const User = require("../models/User");
// const upload = require("../middleware/upload"); // 1. Imported Multer middleware
// const authMiddleware = require("../middleware/authMiddleware");

// const router = express.Router();

// // Signup Route
// router.post("/signup", async (req, res) => {
//     try {
//         const { username, email, password } = req.body;
//         const existingUser = await User.findOne({ email });

//         if (existingUser) {
//             return res.status(400).json({ message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);

//         const user = new User({
//             username,
//             email,
//             password: hashedPassword
//         });

//         await user.save();
//         res.status(201).json({ message: "Account Created Successfully" });
//     } catch (error) {
//         res.status(500).json(error);
//     }
// });

// // Login Route
// router.post("/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const user = await User.findOne({ email });

//         if (!user) {
//             return res.status(400).json({ message: "User not found" });
//         }

//         const isMatch = await bcrypt.compare(password, user.password);

//         if (!isMatch) {
//             return res.status(400).json({ message: "Invalid password" });
//         }

//         const token = jwt.sign(
//             { id: user._id },
//             "hume_secret_key",
//             { expiresIn: "7d" }
//         );

//         res.json({ message: "Login Success", token });
//     } catch (error) {
//         res.status(500).json(error);
//     }
// });

// // Get Single User Profile Data
// router.get("/profile/:id", async (req, res) => {
//     try {
//         const user = await User.findById(req.params.id).select("-password");
//         if (!user) {
//             return res.status(404).json({ message: "User not found" });
//         }
//         res.json(user);
//     } catch (error) {
//         res.status(500).json(error);
//     }
// });

// // Get currently logged-in user details via JWT
// router.get("/me", authMiddleware, async (req, res) => {
//     try {
//         const user = await User.findById(req.user.id).select("-password");
//         res.json(user);
//     } catch (error) {
//         res.status(500).json({ error: "Server error fetching user state" });
//     }
// });

// // Update User Bio Endpoint
// router.put("/update-bio", authMiddleware, async (req, res) => {
//     try {
//         const { bio } = req.body;
//         const updatedUser = await User.findByIdAndUpdate(
//             req.user.id, 
//             { bio: bio }, 
//             { new: true }
//         ).select("-password");

//         res.json({ message: "Bio updated successfully!", user: updatedUser });
//     } catch (error) {
//         res.status(500).json({ error: "Failed to update profile info" });
//     }
// });

// // 2. Added Profile Picture Upload Endpoint
// router.put("/update-avatar", authMiddleware, upload.single("avatar"), async (req, res) => {
//     try {
//         if (!req.file) {
//             return res.status(400).json({ message: "No image file provided" });
//         }

//         const updatedUser = await User.findByIdAndUpdate(
//             req.user.id,
//             { profilePic: req.file.filename },
//             { new: true }
//         ).select("-password");

//         res.json({ message: "Profile picture updated successfully!", user: updatedUser });
//     } catch (error) {
//         res.status(500).json({ error: "Failed to update avatar" });
//     }
// });


// //08
// // Follow / Unfollow Endpoint
// router.put("/user/:id/follow", authMiddleware, async (req, res) => {
//     if (req.user.id === req.params.id) {
//         return res.status(400).json({ message: "You cannot follow yourself" });
//     }
//     try {
//         const userToFollow = await User.findById(req.params.id);
//         const currentUser = await User.findById(req.user.id);

//         if (!userToFollow.followers.includes(req.user.id)) {
//             await userToFollow.updateOne({ $push: { followers: req.user.id } });
//             await currentUser.updateOne({ $push: { following: req.params.id } });
//             res.status(200).json({ message: "User followed successfully!", isFollowing: true });
//         } else {
//             await userToFollow.updateOne({ $pull: { followers: req.user.id } });
//             await currentUser.updateOne({ $pull: { following: req.params.id } });
//             res.status(200).json({ message: "User unfollowed successfully!", isFollowing: false });
//         }
//     } catch (error) {
//         res.status(500).json({ error: "Failed to process follow action" });
//     }
// });

// // Get Suggested Users (Accounts the logged-in user isn't following yet)
// router.get("/suggestions", authMiddleware, async (req, res) => {
//     try {
//         const currentUser = await User.findById(req.user.id);
//         // Find users that are NOT the current user AND not already in their following list
//         const suggestions = await User.find({
//             _id: { $ne: req.user.id, $nin: currentUser.following }
//         }).select("username profilePic bio").limit(5);

//         res.json(suggestions);
//     } catch (error) {
//         res.status(500).json({ error: "Failed to load suggestions" });
//     }
// });


// //normal
// module.exports = router;








// const express = require("express");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const User = require("../models/User");
// const upload = require("../middleware/upload");
// const authMiddleware = require("../middleware/authMiddleware");

// const router = express.Router();

// // Signup Route
// router.post("/signup", async (req, res) => {
//     try {
//         const { username, email, password } = req.body;
//         const existingUser = await User.findOne({ email });

//         if (existingUser) {
//             return res.status(400).json({ message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);

//         const user = new User({
//             username,
//             email,
//             password: hashedPassword
//         });

//         await user.save();
//         res.status(201).json({ message: "Account Created Successfully" });
//     } catch (error) {
//         res.status(500).json(error);
//     }
// });

// // Login Route
// router.post("/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const user = await User.findOne({ email });

//         if (!user) {
//             return res.status(400).json({ message: "User not found" });
//         }

//         const isMatch = await bcrypt.compare(password, user.password);

//         if (!isMatch) {
//             return res.status(400).json({ message: "Invalid password" });
//         }

//         const token = jwt.sign(
//             { id: user._id },
//             "hume_secret_key",
//             { expiresIn: "7d" }
//         );

//         res.json({ message: "Login Success", token });
//     } catch (error) {
//         res.status(500).json(error);
//     }
// });

// // Get Single User Profile Data
// router.get("/profile/:id", async (req, res) => {
//     try {
//         const user = await User.findById(req.params.id).select("-password");
//         if (!user) {
//             return res.status(404).json({ message: "User not found" });
//         }
//         res.json(user);
//     } catch (error) {
//         res.status(500).json(error);
//     }
// });

// // Get currently logged-in user details via JWT
// router.get("/me", authMiddleware, async (req, res) => {
//     try {
//         const user = await User.findById(req.user.id).select("-password");
//         res.json(user);
//     } catch (error) {
//         res.status(500).json({ error: "Server error fetching user state" });
//     }
// });

// // Update User Bio Endpoint
// router.put("/update-bio", authMiddleware, async (req, res) => {
//     try {
//         const { bio } = req.body;
//         const updatedUser = await User.findByIdAndUpdate(
//             req.user.id, 
//             { bio: bio }, 
//             { new: true }
//         ).select("-password");

//         res.json({ message: "Bio updated successfully!", user: updatedUser });
//     } catch (error) {
//         res.status(500).json({ error: "Failed to update profile info" });
//     }
// });

// // Profile Picture Upload Endpoint
// router.put("/update-avatar", authMiddleware, upload.single("avatar"), async (req, res) => {
//     try {
//         if (!req.file) {
//             return res.status(400).json({ message: "No image file provided" });
//         }

//         const updatedUser = await User.findByIdAndUpdate(
//             req.user.id,
//             { profilePic: req.file.filename },
//             { new: true }
//         ).select("-password");

//         res.json({ message: "Profile picture updated successfully!", user: updatedUser });
//     } catch (error) {
//         res.status(500).json({ error: "Failed to update avatar" });
//     }
// });

// // Follow / Unfollow Account Logic
// router.put("/user/:id/follow", authMiddleware, async (req, res) => {
//     if (req.user.id === req.params.id) {
//         return res.status(400).json({ message: "You cannot follow yourself" });
//     }
//     try {
//         const userToFollow = await User.findById(req.params.id);
//         const currentUser = await User.findById(req.user.id);

//         if (!userToFollow || !currentUser) {
//             return res.status(404).json({ message: "Target account profile missing" });
//         }

//         // Initialize empty arrays if old DB entries don't have them yet
//         if (!userToFollow.followers) userToFollow.followers = [];
//         if (!currentUser.following) currentUser.following = [];

//         if (!userToFollow.followers.includes(req.user.id)) {
//             await userToFollow.updateOne({ $push: { followers: req.user.id } });
//             await currentUser.updateOne({ $push: { following: req.params.id } });
//             res.status(200).json({ message: "User followed successfully!", isFollowing: true });
//         } else {
//             await userToFollow.updateOne({ $pull: { followers: req.user.id } });
//             await currentUser.updateOne({ $pull: { following: req.params.id } });
//             res.status(200).json({ message: "User unfollowed successfully!", isFollowing: false });
//         }
//     } catch (error) {
//         res.status(500).json({ error: "Failed to process follow action" });
//     }
// });

// // Get Suggested Users (Accounts the user is not following yet)
// router.get("/suggestions", authMiddleware, async (req, res) => {
//     try {
//         const currentUser = await User.findById(req.user.id);
//         const followingList = currentUser.following || [];

//         const suggestions = await User.find({
//             _id: { $ne: req.user.id, $nin: followingList }
//         }).select("username profilePic bio").limit(5);

//         res.json(suggestions);
//     } catch (error) {
//         res.status(500).json({ error: "Failed to load suggestions" });
//     }
// });

// module.exports = router;






const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Signup Route
router.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();
        res.status(201).json({ message: "Account Created Successfully" });
    } catch (error) {
        res.status(500).json(error);
    }
});

// Login Route
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id },
            "hume_secret_key",
            { expiresIn: "7d" }
        );

        res.json({ message: "Login Success", token });
    } catch (error) {
        res.status(500).json(error);
    }
});

// Get Single User Profile Data
router.get("/profile/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Get currently logged-in user details via JWT
router.get("/me", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: "Server error fetching user state" });
    }
});

// Update User Bio Endpoint
router.put("/update-bio", authMiddleware, async (req, res) => {
    try {
        const { bio } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id, 
            { bio: bio }, 
            { new: true }
        ).select("-password");

        res.json({ message: "Bio updated successfully!", user: updatedUser });
    } catch (error) {
        res.status(500).json({ error: "Failed to update profile info" });
    }
});

// Profile Picture Upload Endpoint
router.put("/update-avatar", authMiddleware, upload.single("avatar"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image file provided" });
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { profilePic: req.file.filename },
            { new: true }
        ).select("-password");

        res.json({ message: "Profile picture updated successfully!", user: updatedUser });
    } catch (error) {
        res.status(500).json({ error: "Failed to update avatar" });
    }
});

// Follow / Unfollow Account Logic
router.put("/user/:id/follow", authMiddleware, async (req, res) => {
    if (req.user.id === req.params.id) {
        return res.status(400).json({ message: "You cannot follow yourself" });
    }
    try {
        const userToFollow = await User.findById(req.params.id);
        const currentUser = await User.findById(req.user.id);

        if (!userToFollow || !currentUser) {
            return res.status(404).json({ message: "Target account profile missing" });
        }

        // Initialize empty arrays if old DB entries don't have them yet
        if (!userToFollow.followers) userToFollow.followers = [];
        if (!currentUser.following) currentUser.following = [];

        if (!userToFollow.followers.includes(req.user.id)) {
            await userToFollow.updateOne({ $push: { followers: req.user.id } });
            await currentUser.updateOne({ $push: { following: req.params.id } });
            res.status(200).json({ message: "User followed successfully!", isFollowing: true });
        } else {
            await userToFollow.updateOne({ $pull: { followers: req.user.id } });
            await currentUser.updateOne({ $pull: { following: req.params.id } });
            res.status(200).json({ message: "User unfollowed successfully!", isFollowing: false });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to process follow action" });
    }
});

// Get Suggested Users (Accounts the user is not following yet)
router.get("/suggestions", authMiddleware, async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);
        const followingList = currentUser.following || [];

        const suggestions = await User.find({
            _id: { $ne: req.user.id, $nin: followingList }
        }).select("username profilePic bio").limit(5);

        res.json(suggestions);
    } catch (error) {
        res.status(500).json({ error: "Failed to load suggestions" });
    }
});

// Fetch mutual friends (Users who follow each other) to verify chat permissions
router.get("/friends", authMiddleware, async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id)
            .populate("followers", "username profilePic bio")
            .populate("following", "username profilePic bio");

        if (!currentUser) return res.status(404).json({ message: "User not found" });

        // Filter for mutual friends (They exist in BOTH followers and following arrays)
        const followerIds = currentUser.followers.map(f => f._id.toString());
        const mutualFriends = currentUser.following.filter(f => followerIds.includes(f._id.toString()));

        res.json({
            followers: currentUser.followers,
            following: currentUser.following,
            mutuals: mutualFriends
        });
    } catch (error) {
        res.status(500).json({ error: "Failed to map user connections framework" });
    }
});

module.exports = router;