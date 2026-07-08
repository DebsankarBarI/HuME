// const TARGET_USER_ID = "6a3958d0f7a53133a9f0d1f4"; // Your real MongoDB User ID

//  async function fetchProfile() {
//     // 1. Grab the token from localStorage
//     const token = localStorage.getItem("token");
//     if (!token) {
//         window.location.href = "login.html";
//         return;
//     }

//     try {
//         // 2. Fetch currently logged-in user data from our secure endpoint
//         const response = await fetch("http://localhost:5000/api/auth/me", {
//             method: "GET",
//             headers: {
//                 "Authorization": token // Sends token to bypass auth middleware
//             }
//         });

//         if (!response.ok) throw new Error("Failed to get profile data");
        
//         const userData = await response.json();
        
//         // 3. Inject data safely into the HTML
//         document.getElementById("profile-username").innerText = `@${userData.username}`;
//         document.getElementById("profile-email").innerText = userData.email;
        
//         if (userData.bio) {
//             document.getElementById("profile-bio").innerText = userData.bio;
//         } else {
//             document.getElementById("profile-bio").innerText = "No bio added yet.";
//         }
        
//         // Grab first letter of username for avatar placeholder
//         if (userData.username) {
//             document.getElementById("profile-avatar").innerText = userData.username.charAt(0).toUpperCase();
//         }
//     } catch (err) {
//         console.error(err);
//         document.getElementById("profile-username").innerText = "Error loading profile";
//     }
// }

// // Initialize on page run
// fetchProfile();

// function toggleBioEdit() {
//     const editBox = document.getElementById("bio-edit-box");
//     editBox.style.display = editBox.style.display === "none" ? "block" : "none";
// }

// async function saveBio() {
//     const token = localStorage.getItem("token");
//     const newBio = document.getElementById("new-bio-input").value.trim();

//     try {
//         const response = await fetch("http://localhost:5000/api/auth/update-bio", {
//             method: "PUT",
//             headers: {
//                 "Content-Type": "application/json",
//                 "Authorization": token
//             },
//             body: JSON.stringify({ bio: newBio })
//         });

//         if (response.ok) {
//             const data = await response.json();
//             alert(data.message);
//             toggleBioEdit();
//             fetchProfile(); // Reload the profile UI fields with the new text info!
//         }
//     } catch (err) {
//         console.error("Bio save sequence failed:", err);
//     }
// }







// Toggle Visibility of the input editing tray
function toggleBioEdit() {
    const box = document.getElementById("bio-edit-box");
    const btn = document.getElementById("editBioBtn");
    
    if (box.style.display === "none" || box.style.display === "") {
        box.style.display = "flex";
        btn.innerText = "Cancel";
        btn.style.background = "#333";
    } else {
        box.style.display = "none";
        btn.innerText = "Update Bio";
        btn.style.background = "#007bff";
    }
}

// Fetch user dynamic data on load (Replaces old fetchProfile completely)
async function loadProfile() {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
            method: "GET",
            headers: { "Authorization": token }
        });
        const user = await response.json();

        if (response.ok) {
            document.getElementById("profile-username").innerText = `@${user.username}`;
            document.getElementById("profile-email").innerText = user.email;
            document.getElementById("profile-bio").innerText = user.bio || "No bio added yet. Click update below!";
            
            // Render Profile Image inside our rounded constraints container
            if (user.profilePic) {
                document.getElementById("profile-avatar").innerHTML = `
                    <img src="http://localhost:5000/uploads/${user.profilePic}" alt="Avatar">
                `;
            } else if (user.username) {
                // Fallback to first letter of username if no picture is set yet
                document.getElementById("profile-avatar").innerText = user.username.charAt(0).toUpperCase();
            }
        }
    } catch (err) {
        console.error("Failed loading user profile:", err);
        document.getElementById("profile-username").innerText = "Error loading profile";
    }
}

// Save Updated Bio Content string
async function saveBio() {
    const token = localStorage.getItem("token");
    const bioInput = document.getElementById("new-bio-input").value.trim();

    try {
        const response = await fetch("http://localhost:5000/api/auth/update-bio", {
            method: "PUT",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": token
            },
            body: JSON.stringify({ bio: bioInput })
        });

        if (response.ok) {
            const data = await response.json();
            alert(data.message || "Bio updated successfully!");
            toggleBioEdit();
            loadProfile(); // Refresh presentation elements cleanly
        }
    } catch (err) {
        console.error("Error updating bio details:", err);
    }
}

// Upload Avatar file via Multer connection route
async function uploadAvatar() {
    const token = localStorage.getItem("token");
    const fileInput = document.getElementById("avatar-file-input");
    if (!fileInput.files[0]) return;

    const formData = new FormData();
    formData.append("avatar", fileInput.files[0]);

    try {
        const response = await fetch("http://localhost:5000/api/auth/update-avatar", {
            method: "PUT",
            headers: { "Authorization": token },
            body: formData
        });

        if (response.ok) {
            alert("✨ Profile picture updated successfully!");
            loadProfile(); // Refresh live view
        }
    } catch (err) {
        console.error("Avatar submit error:", err);
    }
}

// Fire profile queries instantly on parser load
loadProfile();