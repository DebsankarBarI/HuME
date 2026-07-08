let localStream;
let peerConnection;
let targetSocketId; // Set automatically via signaling exchange

// Standard public STUN configuration servers supplied by Google to manage NAT firewalls
const rtcConfig = {
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
};

const callStatus = document.getElementById("callStatus");

// Access Mic Hardware
async function getMedia() {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        document.getElementById("localAudio").srcObject = localStream;
    } catch (err) {
        console.error("Microphone hardware access rejected:", err);
        callStatus.innerText = "Error: Microphone access denied";
    }
}

// Dial Out Hook
async function initiateCall() {
    callStatus.innerText = "Dialing out...";
    await getMedia();
    
    document.getElementById("startCallBtn").disabled = true;
    document.getElementById("hangupBtn").disabled = false;

    peerConnection = new RTCPeerConnection(rtcConfig);
    
    // Bind current local audio stream tracks to the connection pipeline
    localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));

    // Handle incoming audio stream chunks from remote peer
    peerConnection.ontrack = (event) => {
        document.getElementById("remoteAudio").srcObject = event.streams[0];
        callStatus.innerText = "Call Connected 🎙️ Live";
    };

    // Send discovered network path markers to signaling handler
    peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
            socket.emit("ice-candidate", { candidate: event.candidate });
        }
    };

    // Create session description offer
    const offer = await peerConnection.createOffer();
    await peerConnection.setLocalDescription(offer);
    
    // Broadcast invite over backend socket mainline
    socket.emit("call-user", { offer: offer });
}

// Handle Incoming Call Signatures
socket.on("incoming-call", async (data) => {
    if (peerConnection) return; // Ignore if already on a call
    
    targetSocketId = data.from;
    const accept = confirm("Incoming voice call from a HuME user! Accept?");
    
    if (!accept) return;
    
    callStatus.innerText = "Connecting call...";
    await getMedia();

    document.getElementById("startCallBtn").disabled = true;
    document.getElementById("hangupBtn").disabled = false;

    peerConnection = new RTCPeerConnection(rtcConfig);
    localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));

    peerConnection.ontrack = (event) => {
        document.getElementById("remoteAudio").srcObject = event.streams[0];
        callStatus.innerText = "Call Connected 🎙️ Live";
    };

    peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
            socket.emit("ice-candidate", { candidate: event.candidate });
        }
    };

    await peerConnection.setRemoteDescription(new RTCSessionDescription(data.offer));
    const answer = await peerConnection.createAnswer();
    await peerConnection.setLocalDescription(answer);

    socket.emit("make-answer", { to: targetSocketId, answer: answer });
});

// Connect Call Handlers once Answer is returned
socket.on("call-answered", async (data) => {
    await peerConnection.setRemoteDescription(new RTCSessionDescription(data.answer));
    callStatus.innerText = "Call Connected 🎙️ Live";
});

// Catch Network Candidate Markers dynamically
socket.on("ice-candidate", async (candidate) => {
    if (peerConnection) {
        try {
            await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
        } catch (e) {
            console.error("Error adding ice candidate", e);
        }
    }
});

// Terminate Voice Stream Sessions
function hangupCall() {
    if (peerConnection) {
        peerConnection.close();
        peerConnection = null;
    }
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
    }
    document.getElementById("startCallBtn").disabled = false;
    document.getElementById("hangupBtn").disabled = true;
    callStatus.innerText = "Status: Call Ended / Idle";
}