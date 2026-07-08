// //  const CURRENT_USER_ID = "6a3958d0f7a53133a9f0d1f4"; // Your real MongoDB User ID
// // const CURRENT_USERNAME = "Debsankar"; // Hardcoded for now until we build profile loading
// //  //NOTE: We REMOVED the hardcoded const variables here so they use the dynamic ones from authCheck.js

// async function loadPosts() {
//     try {
//         const response = await fetch("http://localhost:5000/api/post/all");
//         const posts = await response.json();
//         const feed = document.getElementById("feed");
        
//         feed.innerHTML = ""; 

//         posts.forEach(post => {
//             const imageSrc = post.image.startsWith("http") 
//                 ? post.image 
//                 : `http://localhost:5000/uploads/${post.image}`;

//             // Safely get the username. If the user was deleted by admin, show "HuME User"
//             const authorName = post.userId && post.userId.username ? post.userId.username : "HuME User";

//             let commentsHtml = "";
//             if (post.comments && post.comments.length > 0) {
//                 post.comments.forEach(c => {
//                     commentsHtml += `<p class="comment-item"><strong style="color:#2b6169;">@${c.username} :</strong> ${c.text}</p>`;
//                 });
//             }

//             feed.innerHTML += `
//             <div class="post" id="post-${post._id}">
//                 <div class="post-header" style="padding: 10px; border-bottom: 1px solid #333; margin-bottom: 10px;">
//                     <span style="font-weight: bold; color: #007bff;">👤 @${authorName}</span>
//                 </div>

//                 <img src="${imageSrc}" alt="HuME Post">
                
//                 <div class="post-info">
//                     <h3>${post.caption}</h3>
//                     <button class="like-btn" onclick="likePost('${post._id}')">
//                         ❤️ <span class="like-count">${post.likes ? post.likes.length : 0}</span>
//                     </button>
//                 </div>
                
//                 <div class="comments-section">
//                     <div class="comments-list" id="comments-${post._id}">
//                         ${commentsHtml}
//                     </div>
//                     <div class="comment-input-box">
//                         <input type="text" id="input-${post._id}" placeholder="Add a comment...">
//                         <button onclick="addComment('${post._id}')">Send</button>
//                     </div>
//                 </div>
//             </div>
//             `;
//         });
//     } catch (error) {
//         console.error("Error loading feed:", error);
//     }
// }

// // Like / Unlike function
// async function likePost(postId) {
//     // Safety check: Wait for dynamic login variables to be loaded by authCheck.js
//     if (!CURRENT_USER_ID) {
//         alert("Authentication data is still loading... Please wait a second!");
//         return;
//     }

//     try {
//         const response = await fetch(`http://localhost:5000/api/post/${postId}/like`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ userId: CURRENT_USER_ID }) // Sends the dynamic logged-in ID
//         });
        
//         if (response.ok) {
//             loadPosts(); // Instantly refresh the feed grid to update the like count display
//         }
//     } catch (err) {
//         console.error("Error processing like:", err);
//     }
// }

// // Comment function
// async function addComment(postId) {
//     const inputEl = document.getElementById(`input-${postId}`);
//     const text = inputEl.value.trim();
    
//     if (!CURRENT_USER_ID || !CURRENT_USERNAME) {
//         alert("Authentication data loading...");
//         return;
//     }
//     if (!text) return;

//     try {
//         const response = await fetch(`http://localhost:5000/api/post/${postId}/comment`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//                 userId: CURRENT_USER_ID,
//                 username: CURRENT_USERNAME,
//                 text: text
//             })
//         });
        
//         if (response.ok) {
//             inputEl.value = ""; // Clear input field
//             loadPosts(); // Refresh feed to display the new comment
//         }
//     } catch (err) {
//         console.error("Error adding comment:", err);
//     }
// }


// //08
// // Load Side Panel Account Suggestions
// async function loadSuggestions() {
//     const token = localStorage.getItem("token");
//     const suggestionContainer = document.getElementById("suggested-users");
//     if (!suggestionContainer) return;

//     try {
//         const response = await fetch("http://localhost:5000/api/auth/suggestions", {
//             method: "GET",
//             headers: { "Authorization": token }
//         });
//         const users = await response.json();
        
//         suggestionContainer.innerHTML = "";
//         if(users.length === 0) {
//             suggestionContainer.innerHTML = "<p style='color:#777; font-size:0.9rem;'>No new suggestions</p>";
//             return;
//         }

//         users.forEach(user => {
//             const avatar = user.profilePic 
//                 ? `http://localhost:5000/uploads/${user.profilePic}` 
//                 : "https://via.placeholder.com/40"; // Fallback placeholder

//             suggestionContainer.innerHTML += `
//                 <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; background:#1e1e24; padding:8px; border-radius:8px;">
//                     <div style="display:flex; align-items:center; gap:10px;">
//                         <img src="${avatar}" style="width:35px; height:35px; border-radius:50%; object-fit:cover;">
//                         <div>
//                             <span style="font-weight:bold; color:#fff; display:block; font-size:0.9rem;">@${user.username}</span>
//                             <span style="color:#aaa; font-size:0.75rem;">${user.bio || 'HuME Member'}</span>
//                         </div>
//                     </div>
//                     <button onclick="toggleFollow('${user._id}', this)" style="background:#007bff; color:#fff; border:none; padding:5px 10px; border-radius:5px; cursor:pointer; font-size:0.8rem; font-weight:bold;">
//                         Follow
//                     </button>
//                 </div>
//             `;
//         });
//     } catch (err) {
//         console.error("Failed loading account recommendations:", err);
//     }
// }

// // Global follow action trigger
// async function toggleFollow(targetUserId, buttonElement) {
//     const token = localStorage.getItem("token");
//     try {
//         const response = await fetch(`http://localhost:5000/api/auth/user/${targetUserId}/follow`, {
//             method: "PUT",
//             headers: { 
//                 "Content-Type": "application/json",
//                 "Authorization": token
//             }
//         });
//         const data = await response.json();
//         alert(data.message);
        
//         // Dynamically alter button appearance
//         if(data.isFollowing) {
//             buttonElement.innerText = "Unfollow";
//             buttonElement.style.background = "#333";
//         } else {
//             buttonElement.innerText = "Follow";
//             buttonElement.style.background = "#007bff";
//         }
        
//         // Reload suggestions and feed states
//         loadSuggestions();
//         if (typeof loadPosts === "function") loadPosts();
//     } catch (err) {
//         console.error("Follow request failed:", err);
//     }
// }




// // REMOVED the immediate loadPosts() call here because authCheck.js will call it 
// // safely the exact moment your user identity finishes fetching from MongoDB!
// loadPosts();


 







// ======================================================================
// Shared identity variables are read dynamically from client/js/authCheck.js
// ======================================================================

// async function loadPosts() {
//     try {
//         const response = await fetch("http://localhost:5000/api/post/all");
//         const posts = await response.json();
//         const feed = document.getElementById("feed");
        
//         feed.innerHTML = ""; 

//         posts.forEach(post => {
//             const imageSrc = post.image.startsWith("http") 
//                 ? post.image 
//                 : `http://localhost:5000/uploads/${post.image}`;

//             // Safely fetch author profile name
//             const authorName = post.userId && post.userId.username ? post.userId.username : "HuME User";
            
//             // Render Author Profile picture or a standard default avatar fallback
//             const authorAvatar = post.userId && post.userId.profilePic 
//                 ? `http://localhost:5000/uploads/${post.userId.profilePic}`
//                 : "https://via.placeholder.com/40"; // Default circle fallback

//             let commentsHtml = "";
//             if (post.comments && post.comments.length > 0) {
//                 post.comments.forEach(c => {
//                     commentsHtml += `<p class="comment-item"><strong>${c.username}:</strong> ${c.text}</p>`;
//                 });
//             }

//             feed.innerHTML += `
//             <div class="post" id="post-${post._id}">
//                 <div class="post-header" style="padding: 10px; border-bottom: 1px solid #222; margin-bottom: 10px; display: flex; align-items: center; gap: 10px;">
//                     <img src="${authorAvatar}" alt="${authorName}" style="width: 35px; height: 35px; border-radius: 50%; object-fit: cover; border: 1px solid #333;">
//                     <span style="font-weight: bold; color: #007bff;">@${authorName}</span>
//                 </div>

//                 <img src="${imageSrc}" alt="HuME Post" class="post-img">
                
//                 <div class="post-info">
//                     <h3>${post.caption}</h3>
//                     <button class="like-btn" onclick="likePost('${post._id}')">
//                         ❤️ <span class="like-count">${post.likes ? post.likes.length : 0}</span>
//                     </button>
//                 </div>
                
//                 <div class="comments-section">
//                     <div class="comments-list" id="comments-${post._id}">
//                         ${commentsHtml}
//                     </div>
//                     <div class="comment-input-box">
//                         <input type="text" id="input-${post._id}" placeholder="Add a comment...">
//                         <button onclick="addComment('${post._id}')">Send</button>
//                     </div>
//                 </div>
//             </div>
//             `;
//         });
//     } catch (error) {
//         console.error("Error loading feed grid:", error);
//     }
// }

// // Load Side Panel Account Recommendations
// async function loadSuggestions() {
//     const token = localStorage.getItem("token");
//     const suggestionContainer = document.getElementById("suggested-users");
//     if (!suggestionContainer) return;

//     try {
//         const response = await fetch("http://localhost:5000/api/auth/suggestions", {
//             method: "GET",
//             headers: { "Authorization": token }
//         });
//         const users = await response.json();
        
//         suggestionContainer.innerHTML = "";
//         if (users.length === 0) {
//             suggestionContainer.innerHTML = "<p style='color:#777; font-size:0.85rem; padding: 5px;'>No new suggestions</p>";
//             return;
//         }

//         users.forEach(user => {
//             const avatar = user.profilePic 
//                 ? `http://localhost:5000/uploads/${user.profilePic}` 
//                 : "https://via.placeholder.com/35"; 

//             suggestionContainer.innerHTML += `
//                 <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; background:#18181c; padding:10px; border-radius:8px; border: 1px solid #222;">
//                     <div style="display:flex; align-items:center; gap:10px;">
//                         <img src="${avatar}" style="width:35px; height:35px; border-radius:50%; object-fit:cover;">
//                         <div>
//                             <span style="font-weight:bold; color:#fff; display:block; font-size:0.85rem;">@${user.username}</span>
//                             <span style="color:#666; font-size:0.75rem; display:block; max-width:110px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${user.bio || 'HuME Member'}</span>
//                         </div>
//                     </div>
//                     <button onclick="toggleFollow('${user._id}', this)" style="background:#007bff; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; font-size:0.75rem; font-weight:bold; transition: 0.2s;">
//                         Follow
//                     </button>
//                 </div>
//             `;
//         });
//     } catch (err) {
//         console.error("Failed loading account recommendations panel:", err);
//     }
// }

// // Global Follow Actions pipeline
// async function toggleFollow(targetUserId, buttonElement) {
//     const token = localStorage.getItem("token");
//     try {
//         const response = await fetch(`http://localhost:5000/api/auth/user/${targetUserId}/follow`, {
//             method: "PUT",
//             headers: { 
//                 "Content-Type": "application/json",
//                 "Authorization": token
//             }
//         });
//         const data = await response.json();
        
//         if (response.ok) {
//             if (data.isFollowing) {
//                 buttonElement.innerText = "Unfollow";
//                 buttonElement.style.background = "#222";
//                 buttonElement.style.color = "#888";
//             } else {
//                 buttonElement.innerText = "Follow";
//                 buttonElement.style.background = "#007bff";
//                 buttonElement.style.color = "#fff";
//             }
//             // Instantly refresh recommendations lists and feed data models
//             loadSuggestions();
//             loadPosts();
//         } else {
//             alert(data.message);
//         }
//     } catch (err) {
//         console.error("Follow transaction failed:", err);
//     }
// }

// // Like / Unlike execution loop
// async function likePost(postId) {
//     if (!CURRENT_USER_ID) return;
//     try {
//         const response = await fetch(`http://localhost:5000/api/post/${postId}/like`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ userId: CURRENT_USER_ID })
//         });
//         if (response.ok) loadPosts();
//     } catch (err) {
//         console.error("Error processing like action:", err);
//     }
// }

// // Comment Submission function
// async function addComment(postId) {
//     const inputEl = document.getElementById(`input-${postId}`);
//     const text = inputEl.value.trim();
    
//     if (!CURRENT_USER_ID || !CURRENT_USERNAME || !text) return;

//     try {
//         const response = await fetch(`http://localhost:5000/api/post/${postId}/comment`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//                 userId: CURRENT_USER_ID,
//                 username: CURRENT_USERNAME,
//                 text: text
//             })
//         });
//         if (response.ok) {
//             inputEl.value = "";
//             loadPosts();
//         }
//     } catch (err) {
//         console.error("Error committing comment:", err);
//     }
// }








// // ======================================================================
// // Shared identity variables are read dynamically from client/js/authCheck.js
// // ======================================================================

// async function loadPosts() {
//     try {
//         const response = await fetch("http://localhost:5000/api/post/all");
//         const posts = await response.json();
//         const feed = document.getElementById("feed");
        
//         feed.innerHTML = ""; 

//         posts.forEach(post => {
//             const imageSrc = post.image.startsWith("http") 
//                 ? post.image 
//                 : `http://localhost:5000/uploads/${post.image}`;

//             // Safely fetch author profile name
//             const authorName = post.userId && post.userId.username ? post.userId.username : "HuME User";
            
//             // Render Author Profile picture or a standard default avatar fallback
//             const authorAvatar = post.userId && post.userId.profilePic 
//                 ? `http://localhost:5000/uploads/${post.userId.profilePic}`
//                 : "https://via.placeholder.com/40"; // Default circle fallback

//             let commentsHtml = "";
//             if (post.comments && post.comments.length > 0) {
//                 post.comments.forEach(c => {
//                     commentsHtml += `<p class="comment-item"><strong>${c.username}:</strong> ${c.text}</p>`;
//                 });
//             }

//             feed.innerHTML += `
//             <div class="post" id="post-${post._id}">
//                 <div class="post-header" style="padding: 10px; border-bottom: 1px solid #222; margin-bottom: 10px; display: flex; align-items: center; gap: 10px;">
//                     <img src="${authorAvatar}" alt="${authorName}" style="width: 35px; height: 35px; border-radius: 50%; object-fit: cover; border: 1px solid #333;">
//                     <span style="font-weight: bold; color: #007bff;">@${authorName}</span>
//                 </div>

//                 <img src="${imageSrc}" alt="HuME Post" class="post-img">
                
//                 <div class="post-info">
//                     <h3>${post.caption}</h3>
//                     <button class="like-btn" onclick="likePost('${post._id}')">
//                         ❤️ <span class="like-count">${post.likes ? post.likes.length : 0}</span>
//                     </button>
//                 </div>
                
//                 <div class="comments-section">
//                     <div class="comments-list" id="comments-${post._id}">
//                         ${commentsHtml}
//                     </div>
//                     <div class="comment-input-box">
//                         <input type="text" id="input-${post._id}" placeholder="Add a comment...">
//                         <button onclick="addComment('${post._id}')">Send</button>
//                     </div>
//                 </div>
//             </div>
//             `;
//         });
//     } catch (error) {
//         console.error("Error loading feed grid:", error);
//     }
// }

// // Load Side Panel Account Recommendations
// async function loadSuggestions() {
//     const token = localStorage.getItem("token");
//     const suggestionContainer = document.getElementById("suggested-users");
//     if (!suggestionContainer) return;

//     try {
//         const response = await fetch("http://localhost:5000/api/auth/suggestions", {
//             method: "GET",
//             headers: { "Authorization": token }
//         });
//         const users = await response.json();
        
//         suggestionContainer.innerHTML = "";
//         if (users.length === 0) {
//             suggestionContainer.innerHTML = "<p style='color:#777; font-size:0.85rem; padding: 5px;'>No new suggestions</p>";
//             return;
//         }

//         users.forEach(user => {
//             const avatar = user.profilePic 
//                 ? `http://localhost:5000/uploads/${user.profilePic}` 
//                 : "https://via.placeholder.com/35"; 

//             suggestionContainer.innerHTML += `
//                 <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; background:#18181c; padding:10px; border-radius:8px; border: 1px solid #222;">
//                     <div style="display:flex; align-items:center; gap:10px;">
//                         <img src="${avatar}" style="width:35px; height:35px; border-radius:50%; object-fit:cover;">
//                         <div>
//                             <span style="font-weight:bold; color:#fff; display:block; font-size:0.85rem;">@${user.username}</span>
//                             <span style="color:#666; font-size:0.75rem; display:block; max-width:110px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${user.bio || 'HuME Member'}</span>
//                         </div>
//                     </div>
//                     <button onclick="toggleFollow('${user._id}', this)" style="background:#007bff; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; font-size:0.75rem; font-weight:bold; transition: 0.2s;">
//                         Follow
//                     </button>
//                 </div>
//             `;
//         });
//     } catch (err) {
//         console.error("Failed loading account recommendations panel:", err);
//     }
// }

// // Global Follow Actions pipeline
// async function toggleFollow(targetUserId, buttonElement) {
//     const token = localStorage.getItem("token");
//     try {
//         const response = await fetch(`http://localhost:5000/api/auth/user/${targetUserId}/follow`, {
//             method: "PUT",
//             headers: { 
//                 "Content-Type": "application/json",
//                 "Authorization": token
//             }
//         });
//         const data = await response.json();
        
//         if (response.ok) {
//             if (data.isFollowing) {
//                 buttonElement.innerText = "Unfollow";
//                 buttonElement.style.background = "#222";
//                 buttonElement.style.color = "#888";
//             } else {
//                 buttonElement.innerText = "Follow";
//                 buttonElement.style.background = "#007bff";
//                 buttonElement.style.color = "#fff";
//             }
//             // Instantly refresh recommendations lists and feed data models
//             loadSuggestions();
//             loadPosts();
//         } else {
//             alert(data.message);
//         }
//     } catch (err) {
//         console.error("Follow transaction failed:", err);
//     }
// }

// // Like / Unlike execution loop
// async function likePost(postId) {
//     if (!CURRENT_USER_ID) return;
//     try {
//         const response = await fetch(`http://localhost:5000/api/post/${postId}/like`, {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ userId: CURRENT_USER_ID })
//         });
//         if (response.ok) loadPosts();
//     } catch (err) {
//         console.error("Error processing like action:", err);
//     }
// }

// // Comment Submission function
// async function addComment(postId) {
//     const inputEl = document.getElementById(`input-${postId}`);
//     const text = inputEl.value.trim();
    
//     if (!CURRENT_USER_ID || !CURRENT_USERNAME || !text) return;

//     try {
//         const response = await fetch(`http://localhost:5000/api/post/${postId}/comment`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//                 userId: CURRENT_USER_ID,
//                 username: CURRENT_USERNAME,
//                 text: text
//             })
//         });
        
//         // HERE IT IS! It is already safely nested inside your comment pipeline:
//         if (response.ok) {
//             inputEl.value = "";
//             loadPosts();
//         }
//     } catch (err) {
//         console.error("Error committing comment:", err);
//     }
// }

// // The bottom line stays completely empty to avoid double loading!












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

            feed.innerHTML += `
            <div class="post" id="post-${post._id}">
                <div class="post-header" style="padding: 10px; border-bottom: 1px solid #222; margin-bottom: 10px; display: flex; align-items: center; gap: 10px;">
                    <img src="${authorAvatar}" alt="${authorName}">
                    <span style="font-weight: bold; color: #007bff;">@${authorName}</span>
                </div>

                <img src="${imageSrc}" alt="HuME Post" class="post-img">
                
                <div class="post-info">
                    <h3>${post.caption}</h3>
                    <button class="like-btn" onclick="likePost('${post._id}')">
                        ❤️ <span class="like-count">${post.likes ? post.likes.length : 0}</span>
                    </button>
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
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: CURRENT_USER_ID })
        });
        if (response.ok) loadPosts();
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
        const response = await fetch(`http://localhost:5000/api/post/${postId}/comment`, {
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