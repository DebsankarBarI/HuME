

 // ======================================================================
// Shared identity variables are read dynamically from client/js/authCheck.js
// ======================================================================

// Safe Local SVG Default Profile Image Fallback (No internal quotes or formatting breakages)
const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23888888'><circle cx='12' cy='12' r='12' fill='%232a2a30'/><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5-4-8-4z'/></svg>`;

async function loadPosts() {
    try {
        const response = await fetch("http://localhost:5000/api/post/all");
        const posts = await response.json();
        const feed = document.getElementById("feed");
        
        feed.innerHTML = ""; 

        posts.forEach(post => {
            const imageSrc = post.image.startsWith("http") 
                ? post.image 
                : `http://localhost:5000/uploads/${post.image}`;

            const authorName = post.userId && post.userId.username ? post.userId.username : "HuME User";
            
            const authorAvatar = post.userId && post.userId.profilePic 
                ? `http://localhost:5000/uploads/${post.userId.profilePic}`
                : DEFAULT_AVATAR;

            let commentsHtml = "";
            if (post.comments && post.comments.length > 0) {
                post.comments.forEach(c => {
                    commentsHtml += `<p class="comment-item"><strong>${c.username}:</strong> ${c.text}</p>`;
                });
            }

            // Stringify the likes array safely to pass into the modal presentation handler
            const likesDataAttr = encodeURIComponent(JSON.stringify(post.likes || []));

            feed.innerHTML += `
            <div class="post" id="post-${post._id}">
                <div class="post-header" style="padding: 10px; border-bottom: 1px solid #222; margin-bottom: 10px; display: flex; align-items: center; gap: 10px;">
                    <img src="${authorAvatar}" alt="${authorName}">
                    <span style="font-weight: bold; color: #007bff;">@${authorName}</span>
                </div>

                <img src="${imageSrc}" alt="HuME Post" class="post-img">
                
                <div class="post-info">
                    <h3>${post.caption}</h3>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button class="like-btn" onclick="likePost('${post._id}')" style="cursor: pointer; padding: 6px 10px;">
                            ❤️
                        </button>
                        <span class="like-count" onclick="openLikesModal('${likesDataAttr}')" style="cursor: pointer; font-weight: bold; color: #ff334b; text-decoration:none; font-size: 0.9rem;">
                            ${post.likes ? post.likes.length : 0} likes
                        </span>
                    </div>
                </div>
                
                <div class="comments-section">
                    <div class="comments-list" id="comments-${post._id}">
                        ${commentsHtml}
                    </div>
                    <div class="comment-input-box">
                        <input type="text" id="input-${post._id}" placeholder="Add a comment...">
                        <button onclick="addComment('${post._id}')">Send</button>
                    </div>
                </div>
            </div>
            `;
        });
    } catch (error) {
        console.error("Error loading feed grid:", error);
    }
}

// Load Side Panel Account Recommendations
async function loadSuggestions() {
    const token = localStorage.getItem("token");
    const suggestionContainer = document.getElementById("suggested-users");
    if (!suggestionContainer) return;

    try {
        const response = await fetch("http://localhost:5000/api/auth/suggestions", {
            method: "GET",
            headers: { "Authorization": token }
        });
        const users = await response.json();
        
        suggestionContainer.innerHTML = "";
        if (users.length === 0) {
            suggestionContainer.innerHTML = "<p style='color:#777; font-size:0.85rem; padding: 5px;'>No new suggestions</p>";
            return;
        }

        users.forEach(user => {
            const avatar = user.profilePic 
                ? `http://localhost:5000/uploads/${user.profilePic}` 
                : DEFAULT_AVATAR; 

            suggestionContainer.innerHTML += `
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; background:#18181c; padding:10px; border-radius:8px; border: 1px solid #222;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <img src="${avatar}" alt="user">
                        <div>
                            <span style="font-weight:bold; color:#fff; display:block; font-size:0.85rem;">@${user.username}</span>
                            <span style="color:#666; font-size:0.75rem; display:block; max-width:110px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${user.bio || 'HuME Member'}</span>
                        </div>
                    </div>
                    <button onclick="toggleFollow('${user._id}', this)" style="background:#007bff; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; font-size:0.75rem; font-weight:bold; transition: 0.2s;">
                        Follow
                    </button>
                </div>
            `;
        });
    } catch (err) {
        console.error("Failed loading account recommendations panel:", err);
    }
}

// Global Follow Actions pipeline
async function toggleFollow(targetUserId, buttonElement) {
    const token = localStorage.getItem("token");
    try {
        const response = await fetch(`http://localhost:5000/api/auth/user/${targetUserId}/follow`, {
            method: "PUT",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": token
            }
        });
        const data = await response.json();
        
        if (response.ok) {
            if (data.isFollowing) {
                buttonElement.innerText = "Unfollow";
                buttonElement.style.background = "#222";
                buttonElement.style.color = "#888";
                
                // Live real-time notification broadcast trigger hook
                if (typeof socket !== 'undefined') {
                    socket.emit("send_live_notification", {
                        targetUserId: targetUserId,
                        sender: CURRENT_USERNAME,
                        type: "follow",
                        message: `✨ @${CURRENT_USERNAME} started following you!`
                    });
                }
            } else {
                buttonElement.innerText = "Follow";
                buttonElement.style.background = "#007bff";
                buttonElement.style.color = "#fff";
            }
            loadSuggestions();
            loadPosts();
        } else {
            alert(data.message);
        }
    } catch (err) {
        console.error("Follow transaction failed:", err);
    }
}

// Like / Unlike execution loop
async function likePost(postId) {
    if (!CURRENT_USER_ID) return;
    try {
        const response = await fetch(`http://localhost:5000/api/post/${postId}/like`, {
            method: "PUT",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({ userId: CURRENT_USER_ID })
        });
        
        if (response.ok) {
            const data = await response.json();
            
            // Trigger live alert toaster notification if you are liking someone else's post
            if (data.post && data.post.userId._id !== CURRENT_USER_ID && typeof socket !== 'undefined' && response.status === 200 && !data.message.includes("unliked")) {
                socket.emit("send_live_notification", {
                    targetUserId: data.post.userId._id,
                    sender: CURRENT_USERNAME,
                    type: "like",
                    message: `❤️ @${CURRENT_USERNAME} liked your post!`
                });
            }
            loadPosts();
        }
    } catch (err) {
        console.error("Error processing like action:", err);
    }
}

// Comment Submission function
async function addComment(postId) {
    const inputEl = document.getElementById(`input-${postId}`);
    const text = inputEl.value.trim();
    
    if (!CURRENT_USER_ID || !CURRENT_USERNAME || !text) return;

    try {
        const response = await fetch("http://localhost:5000/api/post/" + postId + "/comment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: CURRENT_USER_ID,
                username: CURRENT_USERNAME,
                text: text
            })
        });
        
        if (response.ok) {
            inputEl.value = "";
            loadPosts();
        }
    } catch (err) {
        console.error("Error committing comment:", err);
    }
}

// ======================================================================
// LIKES LIST OVERLAY MODAL MANAGER WORKFLOWS (SAFE FALLBACK VERSION)
// ======================================================================
function openLikesModal(encodedLikesArray) {
    const modal = document.getElementById("likes-modal-overlay");
    const listContainer = document.getElementById("likes-modal-list");
    if (!modal || !listContainer) return;

    listContainer.innerHTML = ""; // Clear list

    const likesArray = JSON.parse(decodeURIComponent(encodedLikesArray));

    if (!likesArray || likesArray.length === 0) {
        listContainer.innerHTML = "<p style='color: #666; font-size: 0.85rem; text-align: center; padding: 10px; margin: 0;'>No likes on this post yet.</p>";
    } else {
        likesArray.forEach(user => {
            // Safe Fallback check: If 'user' is just an ID string from an older post, or missing data
            let displayUsername = "HuME Member";
            let avatar = DEFAULT_AVATAR;

            if (user && typeof user === "object") {
                if (user.username) displayUsername = user.username;
                if (user.profilePic) avatar = `http://localhost:5000/uploads/${user.profilePic}`;
            } else if (typeof user === "string") {
                // If it's just a raw ID string from an old database record
                displayUsername = "Member (Old Log)";
            }

            listContainer.innerHTML += `
                <div style="display: flex; align-items: center; gap: 12px; background: #22222e; padding: 10px; border-radius: 10px; border: 1px solid #363642;">
                    <img src="${avatar}" style="width: 35px; height: 35px; border-radius: 50%; object-fit: cover; border: 1px solid #444;">
                    <span style="font-weight: bold; color: #fff; font-size: 0.9rem;">@${displayUsername}</span>
                </div>
            `;
        });
    }

    modal.style.display = "flex";
}

function closeLikesModal() {
    document.getElementById("likes-modal-overlay").style.display = "none";
}

// Automatically populate the timeline feeds grid upon load
loadPosts();