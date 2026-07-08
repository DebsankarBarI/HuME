
//new
// Connect to Socket.io backend server
const socket = io("http://localhost:5000");

// 1. DO NOT HARDCODE USERNAME STRINGS HERE! 
// They will automatically use the live data loaded by authCheck.js

// 2. Register identity with the WebSocket server dynamically
function registerSocketSession() {
    // Wait for authCheck.js to fetch the real user data (e.g. Mona)
    if (typeof CURRENT_USERNAME !== "undefined" && CURRENT_USERNAME) {
        console.log(`📡 Registering socket session for: ${CURRENT_USERNAME}`);
        socket.emit("register_user", CURRENT_USERNAME);
    } else {
        // Retry in half a second if authCheck is still running its fetch call
        setTimeout(registerSocketSession, 500);
    }
}
registerSocketSession();

// 3. Send Message Handler
function sendMessage() {
    const messageInput = document.getElementById("chat-message");
    const text = messageInput.value.trim();
    
    if (!text) return;
    
    // Safety check: verify identity has loaded
    if (!CURRENT_USERNAME) {
        alert("Authentication identity still loading...");
        return;
    }

    const messageData = {
        sender: CURRENT_USERNAME, // Dynamic logged-in sender name (Mona)
        text: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    socket.emit("send_message", messageData);
    messageInput.value = ""; // Clear input field
}

// 4. Listen for Incoming Messages
socket.on("receive_message", (data) => {
    const output = document.getElementById("output");
    output.innerHTML += `<p><strong>${data.sender}:</strong> ${data.text} <span style="font-size:0.75rem; color:#888;">${data.time}</span></p>`;
    
    // Auto-scroll chat window downward
    const chatWindow = document.getElementById("chat-window");
    chatWindow.scrollTop = chatWindow.scrollHeight;
});

// 5. Listen for Chat History Array
socket.on("chat_history", (history) => {
    const output = document.getElementById("output");
    output.innerHTML = ""; // Clear loader text
    
    history.forEach(msg => {
        output.innerHTML += `<p><strong style="color:#2b6169;margin-right:5px;">@${msg.sender}:</strong><span style=color: #f3ecec;> ${msg.text}</span> <span style="font-size:0.75rem; color: #0d3e48;margin-left:5px;">${msg.time || ''}</span></p>`;
    })
    
    const chatWindow = document.getElementById("chat-window");
    chatWindow.scrollTop = chatWindow.scrollHeight;
});

// 6. Listen for Active Presence Updates
socket.on("update_user_list", (users) => {
    const userListEl = document.getElementById("user-list");
    if (!userListEl) return;
    
    userListEl.innerHTML = "";
    const uniqueUsers = [...new Set(users)];
    
    uniqueUsers.forEach(username => {
        userListEl.innerHTML += `
            <li style="padding: 8px 0; border-bottom: 1px solid #e90cb5; font-weight: bold; display: flex; align-items: center; gap: 8px;">
                <span style="width: 8px; height: 8px; background: #2ed573; border-radius: 50%;"></span>
                @${username}
            </li>
        `;
    });
});