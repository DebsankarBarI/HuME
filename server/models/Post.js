//  const mongoose = require("mongoose");

// const PostSchema = new mongoose.Schema({
//     userId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//         required: true
//     },
//     image: {
//         type: String,
//         required: true
//     },
//     caption: {
//         type: String
//     },
//     likes: {
//         type: [String], // Array of User IDs who liked the post to prevent double-liking
//         default: []
//     },
//     comments: [{
//         userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//         username: { type: String },
//         text: { type: String },
//         createdAt: { type: Date, default: Date.now }
//     }],
//     createdAt: {
//         type: Date,
//         default: Date.now
//     }
// });

// module.exports = mongoose.model("Post", PostSchema);




//new
const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
    // FIX: This must be a schema ObjectId pointing directly to the "User" collection
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    image: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        default: ""
    },
    likes: {
        type: Array,
        default: []
    },
    comments: [
        {
            userId: String,
            username: String,
            text: String,
            createdAt: { type: Date, default: Date.now }
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Post", PostSchema);