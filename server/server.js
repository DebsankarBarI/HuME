//  const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const http = require("http"); // Required for socket.io
// const { Server } = require("socket.io"); // Required for socket.io
// require("dotenv").config();

// const authRoutes = require("./routes/auth");
// const postRoutes = require("./routes/post");

// const app = express();
// const server = http.createServer(app); // Wrap express app inside http server

// // Setup Socket.io with CORS allowed
// const io = new Server(server, {
//     cors: {
//         origin: "*", 
//         methods: ["GET", "POST"]
//     }
// });

// app.use(express.json());
// app.use(cors());
// app.use("/uploads", express.static("uploads"));

// mongoose.connect(process.env.MONGO_URI)
// .then(() => {
//     console.log("✅ MongoDB Connected");
// })
// .catch((err) => {
//     console.log("MongoDB Error:", err);
// });

// app.get("/", (req, res) => {
//     res.send("HuME Backend Running 🚀");
// });

// app.use("/api/auth", authRoutes);
// app.use("/api/post", postRoutes);

// // Socket.io real-time connection logic
// io.on("connection", (socket) => {
//     console.log(`👤 User Connected: ${socket.id}`);

//     // Listen for incoming messages from a client
//     socket.on("send_message", (data) => {
//         // Broadcast that message instantly to everyone else
//         io.emit("receive_message", data);
//     });

//     socket.on("disconnect", () => {
//         console.log(`❌ User Disconnected: ${socket.id}`);
//     });
// });

// const PORT = process.env.PORT || 5000;

// // IMPORTANT: Change app.listen to server.listen so socket.io works!
// server.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
// });

// // Import admin routing subsystem
// const adminRoutes = require("./routes/admin");

// // ... (keep all your existing server code exactly as is)

// app.use("/api/auth", authRoutes);
// app.use("/api/post", postRoutes);
// // Hook in the admin portal pipeline
// app.use("/api/admin", adminRoutes);


// //calling
// // Socket.io real-time connection logic
// io.on("connection", (socket) => {
//     console.log(`👤 User Connected: ${socket.id}`);

//     // Global Chat Channel
//     socket.on("send_message", (data) => {
//         io.emit("receive_message", data);
//     });

//     // --- WebRTC Audio Calling Signaling ---
//     // User dials out
//     socket.on("call-user", (data) => {
//         socket.broadcast.emit("incoming-call", {
//             from: socket.id,
//             offer: data.offer
//         });
//     });

//     // User accepts call
//     socket.on("make-answer", (data) => {
//         socket.broadcast.emit("call-answered", {
//             to: data.to,
//             answer: data.answer
//         });
//     });

//     // Exchange network paths (ICE Candidates)
//     socket.on("ice-candidate", (data) => {
//         socket.broadcast.emit("ice-candidate", data.candidate);
//     });

//     socket.on("disconnect", () => {
//         console.log(`❌ User Disconnected: ${socket.id}`);
//     });
// });




// //message saved
// // Add the Message model import near your other imports
// const Message = require("./models/Message");

// // ... (keep all your other existing route/middleware code the same)

// io.on("connection", async (socket) => {
//     console.log(`👤 User Connected: ${socket.id}`);

//     try {
//         // Fetch the last 20 messages from MongoDB to show chat history
//         const chatHistory = await Message.find().sort({ createdAt: -1 }).limit(20);
//         // Reverse them so they print in chronological order
//         socket.emit("chat_history", chatHistory.reverse());
//     } catch (err) {
//         console.error("Failed to load chat history:", err);
//     }

//     // Global Chat Channel Update
//     socket.on("send_message", async (data) => {
//         try {
//             // Persist the message payload into MongoDB
//             const newMessage = new Message({
//                 sender: data.sender,
//                 text: data.text,
//                 time: data.time
//             });
//             await newMessage.save();

//             // Broadcast the saved record out to all connected users
//             io.emit("receive_message", data);
//         } catch (err) {
//             console.error("Message save aborted:", err);
//         }
//     });

//     // ... (Keep your WebRTC call signaling endpoints down here)
// });


// // Keep track of online users: { socketId: username }
// let onlineUsers = {};

// io.on("connection", async (socket) => {
//     console.log(`👤 User Connected: ${socket.id}`);

//     // ... (Keep your chat history loading logic the same)

//     // Listen for when a user declares their identity after connecting
//     socket.on("register_user", (username) => {
//         onlineUsers[socket.id] = username;
//         // Broadcast the updated online users array to everyone
//         io.emit("update_user_list", Object.values(onlineUsers));
//     });

//     // Global Chat Channel
//     socket.on("send_message", async (data) => {
//         // ... (Keep your message saving logic the same)
//     });

//     // --- WebRTC Audio Calling Signaling ---
//     // ... (Keep your calling signaling handlers the same)

//     socket.on("disconnect", () => {
//         console.log(`❌ User Disconnected: ${socket.id}`);
//         // Remove user from tracking list
//         delete onlineUsers[socket.id];
//         // Broadcast updated list
//         io.emit("update_user_list", Object.values(onlineUsers));
//     });
// });


// //new
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");
// require("dotenv").config();

// // ==========================================
// // 1. IMPORT DATA MODELS FIRST
// // ==========================================
// const User = require("./models/User");
// const Post = require("./models/Post");
// const Message = require("./models/Message");

// // ==========================================
// // 2. IMPORT ROUTERS
// // ==========================================
// const authRoutes = require("./routes/auth");
// const postRoutes = require("./routes/post");
// const adminRoutes = require("./routes/admin");

// const app = express();
// const server = http.createServer(app);

// // Setup Socket.io with CORS allowed
// const io = new Server(server, {
//     cors: {
//         origin: "*", 
//         methods: ["GET", "POST"]
//     }
// });

// // ==========================================
// // 3. EXPRESS MIDDLEWARES & STATIC ROUTES
// // ==========================================
// app.use(express.json());
// app.use(cors());
// app.use("/uploads", express.static("uploads"));

// // ==========================================
// // 4. API PIPELINES
// // ==========================================
// app.get("/", (req, res) => {
//     res.send("HuME Backend Running 🚀");
// });
// app.use("/api/auth", authRoutes);
// app.use("/api/post", postRoutes);
// app.use("/api/admin", adminRoutes);

// // ==========================================
// // 5. DATABASE CONNECTION
// // ==========================================
// mongoose.connect(process.env.MONGO_URI)
// .then(() => {
//     console.log("✅ MongoDB Connected Successfully");
// })
// .catch((err) => {
//     console.log("MongoDB Connection Error:", err);
// });

// // ==========================================
// // 6. SINGLE UNIFIED SOCKET.IO MAINLINE ENGINE
// // ==========================================
// let onlineUsers = {}; // Presence tracking dictionary

// io.on("connection", async (socket) => {
//     console.log(`👤 User Connected: ${socket.id}`);

//     // A. Chat History Retrieval Sequence
//     try {
//         const chatHistory = await Message.find().sort({ createdAt: -1 }).limit(20);
//         socket.emit("chat_history", chatHistory.reverse());
//     } catch (err) {
//         console.error("Failed to load chat history:", err);
//     }

//     // B. Presence Declaration
//     socket.on("register_user", (username) => {
//         onlineUsers[socket.id] = username;
//         io.emit("update_user_list", Object.values(onlineUsers));
//     });

//     // C. Global Chat Channel Persistence & Broadcaster
//     socket.on("send_message", async (data) => {
//         try {
//             const newMessage = new Message({
//                 sender: data.sender,
//                 text: data.text,
//                 time: data.time
//             });
//             await newMessage.save();
//             io.emit("receive_message", data);
//         } catch (err) {
//             console.error("Message save aborted:", err);
//         }
//     });

//     // D. WebRTC Audio Signaling Pipelines
//     socket.on("call-user", (data) => {
//         socket.broadcast.emit("incoming-call", {
//             from: socket.id,
//             offer: data.offer
//         });
//     });

//     socket.on("make-answer", (data) => {
//         socket.broadcast.emit("call-answered", {
//             to: data.to,
//             answer: data.answer
//         });
//     });

//     socket.on("ice-candidate", (data) => {
//         socket.broadcast.emit("ice-candidate", data.candidate);
//     });

//     // E. Disconnect Lifecycles Cleanup
//     socket.on("disconnect", () => {
//         console.log(`❌ User Disconnected: ${socket.id}`);
//         delete onlineUsers[socket.id];
//         io.emit("update_user_list", Object.values(onlineUsers));
//     });
// });




// //08
// // Global Chat Channel Persistence & Broadcaster (Updated with Follow Check)
//     socket.on("send_message", async (data) => {
//         try {
//             // Find sender profile in DB
//             const senderUser = await User.findOne({ username: data.sender });
//             if (!senderUser) return;

//             // Optional Security: If you want to restrict the GLOBAL chat window to only users 
//             // who follow at least one person, or are actively networking, verify relationship lengths:
//             // For a stricter Direct Message room system later, you would match rooms against followers.
            
//             const newMessage = new Message({
//                 sender: data.sender,
//                 text: data.text,
//                 time: data.time
//             });
//             await newMessage.save();
//             io.emit("receive_message", data);
//         } catch (err) {
//             console.error("Message save aborted:", err);
//         }
//     });


//     //normal
// // ==========================================
// // 7. LISTEN ON ENVIRONMENT PORTS
// // ==========================================
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
//     console.log(`🚀 Master Server cleanly running on port ${PORT}`);
// });







// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");
// require("dotenv").config();

// // ==========================================
// // 1. IMPORT DATA MODELS FIRST
// // ==========================================
// const User = require("./models/User");
// const Post = require("./models/Post");
// const Message = require("./models/Message");

// // ==========================================
// // 2. IMPORT ROUTERS
// // ==========================================
// const authRoutes = require("./routes/auth");
// const postRoutes = require("./routes/post");
// const adminRoutes = require("./routes/admin");

// const app = express();
// const server = http.createServer(app);

// // Setup Socket.io with CORS allowed
// const io = new Server(server, {
//     cors: {
//         origin: "*", 
//         methods: ["GET", "POST"]
//     }
// });

// // ==========================================
// // 3. EXPRESS MIDDLEWARES & STATIC ROUTES
// // ==========================================
// app.use(express.json());
// app.use(cors());
// app.use("/uploads", express.static("uploads"));

// // ==========================================
// // 4. API PIPELINES
// // ==========================================
// app.get("/", (req, res) => {
//     res.send("HuME Backend Running 🚀");
// });
// app.use("/api/auth", authRoutes);
// app.use("/api/post", postRoutes);
// app.use("/api/admin", adminRoutes);

// // ==========================================
// // 5. DATABASE CONNECTION
// // ==========================================
// mongoose.connect(process.env.MONGO_URI)
// .then(() => {
//     console.log("✅ MongoDB Connected Successfully");
// })
// .catch((err) => {
//     console.log("MongoDB Connection Error:", err);
// });

// // ==========================================
// // 6. SINGLE UNIFIED SOCKET.IO MAINLINE ENGINE
// // ==========================================
// let onlineUsers = {}; // Presence tracking dictionary

// io.on("connection", async (socket) => {
//     console.log(`👤 User Connected: ${socket.id}`);

//     // A. Chat History Retrieval Sequence
//     try {
//         const chatHistory = await Message.find().sort({ createdAt: -1 }).limit(20);
//         socket.emit("chat_history", chatHistory.reverse());
//     } catch (err) {
//         console.error("Failed to load chat history:", err);
//     }

//     // B. Presence Declaration
//     socket.on("register_user", (username) => {
//         onlineUsers[socket.id] = username;
//         io.emit("update_user_list", Object.values(onlineUsers));
//     });

//     // C. Global Chat Channel Persistence & Broadcaster (Safely nested inside connection block!)
//     socket.on("send_message", async (data) => {
//         try {
//             const senderUser = await User.findOne({ username: data.sender });
//             if (!senderUser) return;

//             const newMessage = new Message({
//                 sender: data.sender,
//                 text: data.text,
//                 time: data.time
//             });
//             await newMessage.save();
//             io.emit("receive_message", data);
//         } catch (err) {
//             console.error("Message save aborted:", err);
//         }
//     });

//     // D. WebRTC Audio Signaling Pipelines
//     socket.on("call-user", (data) => {
//         socket.broadcast.emit("incoming-call", {
//             from: socket.id,
//             offer: data.offer
//         });
//     });

//     socket.on("make-answer", (data) => {
//         socket.broadcast.emit("call-answered", {
//             to: data.to,
//             answer: data.answer
//         });
//     });

//     socket.on("ice-candidate", (data) => {
//         socket.broadcast.emit("ice-candidate", data.candidate);
//     });

//     // E. Disconnect Lifecycles Cleanup
//     socket.on("disconnect", () => {
//         console.log(`❌ User Disconnected: ${socket.id}`);
//         delete onlineUsers[socket.id];
//         io.emit("update_user_list", Object.values(onlineUsers));
//     });
// });

// // ==========================================
// // 7. LISTEN ON ENVIRONMENT PORTS
// // ==========================================
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
//     console.log(`🚀 Master Server cleanly running on port ${PORT}`);
// });







//....
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

// ==========================================
// 1. IMPORT DATA MODELS FIRST
// ==========================================
const User = require("./models/User");
const Post = require("./models/Post");
const Message = require("./models/Message");

// ==========================================
// 2. IMPORT ROUTERS
// ==========================================
const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/post");
const adminRoutes = require("./routes/admin");

const app = express();
const server = http.createServer(app);

// Setup Socket.io with CORS allowed
const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

// ==========================================
// 3. EXPRESS MIDDLEWARES & STATIC ROUTES
// ==========================================
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

// ==========================================
// 4. API PIPELINES
// ==========================================
app.get("/", (req, res) => {
    res.send("HuME Backend Running 🚀");
});
app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);
app.use("/api/admin", adminRoutes);

// ==========================================
// 5. DATABASE CONNECTION
// ==========================================
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});

// ==========================================
// 6. SINGLE UNIFIED SOCKET.IO MAINLINE ENGINE
// ==========================================
let onlineUsers = {}; // Presence tracking dictionary

io.on("connection", async (socket) => {
    console.log(`👤 User Connected: ${socket.id}`);

    // A. Global Group Chat History Retrieval Sequence
    try {
        const chatHistory = await Message.find().sort({ createdAt: -1 }).limit(20);
        socket.emit("chat_history", chatHistory.reverse());
    } catch (err) {
        console.error("Failed to load chat history:", err);
    }

    // B. Presence Declaration
    socket.on("register_user", (username) => {
        onlineUsers[socket.id] = username;
        io.emit("update_user_list", Object.values(onlineUsers));
    });

    // C. ROUTE 1: Global Group Chat Stream Channel
    socket.on("send_message", async (data) => {
        try {
            const senderUser = await User.findOne({ username: data.sender });
            if (!senderUser) return;

            const newMessage = new Message({
                sender: data.sender,
                text: data.text,
                time: data.time
            });
            await newMessage.save();
            
            // Broadcasts message to EVERYONE connected for the Group Chat
            io.emit("receive_message", data);
        } catch (err) {
            console.error("Group message save aborted:", err);
        }
    });

    // D. ROUTE 2: Secure One-to-One Private Chat Rooms
    socket.on("join_private_room", (data) => {
        // Creates a unique deterministic private channel string by combining both IDs alphabetically
        const roomID = [data.senderId, data.receiverId].sort().join("_");
        socket.join(roomID);
        console.log(`🔒 Secure One-to-One Private Room Established: ${roomID}`);
    });

    socket.on("send_private_message", (data) => {
        const roomID = [data.senderId, data.receiverId].sort().join("_");
        
        // Emits private packet ONLY to the two distinct users inside that secure room ID
        io.to(roomID).emit("receive_private_message", {
            sender: data.sender,
            text: data.text,
            time: data.time
        });
    });

    // ==========================================
    // NEW FEATURE: LIVE ALERTS & NOTIFICATIONS
    // ==========================================
    // Register individual user notification session channel mapping
    socket.on("register_notification_session", (userId) => {
        socket.join(`user_alerts_${userId}`);
        console.log(`|-- Bound Notification Channel for User ID: ${userId}`);
    });

    // Central alert notification broadcast coordinator
    socket.on("send_live_notification", (data) => {
        io.to(`user_alerts_${data.targetUserId}`).emit("receive_live_notification", {
            type: data.type,       // 'like', 'comment', or 'follow'
            sender: data.sender,   // Username triggering the event
            message: data.message, // Description string
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
    });

    // E. WebRTC Audio Signaling Pipelines
    socket.on("call-user", (data) => {
        socket.broadcast.emit("incoming-call", {
            from: socket.id,
            offer: data.offer
        });
    });

    socket.on("make-answer", (data) => {
        socket.broadcast.emit("call-answered", {
            to: data.to,
            answer: data.answer
        });
    });

    socket.on("ice-candidate", (data) => {
        socket.broadcast.emit("ice-candidate", data.candidate);
    });

    // F. Disconnect Lifecycles Cleanup
    socket.on("disconnect", () => {
        console.log(`❌ User Disconnected: ${socket.id}`);
        delete onlineUsers[socket.id];
        io.emit("update_user_list", Object.values(onlineUsers));
    });
});

// ==========================================
// 7. LISTEN ON ENVIRONMENT PORTS
// ==========================================
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`🚀 Master Server cleanly running on port ${PORT}`);
});