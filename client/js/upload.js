//  document.getElementById("uploadForm").addEventListener("submit", async (e) => {
//     e.preventDefault();

//     // 1. Safety check: If authCheck.js hasn't loaded Mona's user ID yet, stop the upload
//     if (!CURRENT_USER_ID || CURRENT_USER_ID === "") {
//         alert("Authentication is still initializing. Please wait a second and try again!");
//         return;
//     }

//     const formData = new FormData();
//     formData.append("userId", CURRENT_USER_ID); // Correctly sends Mona's real logged-in ID
//     formData.append("caption", document.getElementById("caption").value);
//     formData.append("image", document.getElementById("image").files[0]);

//     try {
//         const response = await fetch("http://localhost:5000/api/post/upload", {
//             method: "POST",
//             body: formData
//         });

//         const data = await response.json();
//         alert(data.message);
//         window.location.reload(); // Reloads page to show the new post on your feed!
//     } catch (err) {
//         console.error("Upload failed:", err);
//     }
// });







async function uploadPost(event) {
    event.preventDefault();
    
    const fileInput = document.getElementById("post-image-file");
    const captionInput = document.getElementById("post-caption");
    const token = localStorage.getItem("token");

    if (!fileInput.files[0]) {
        alert("Please select an image file first!");
        return;
    }

    const formData = new FormData();
    formData.append("image", fileInput.files[0]);
    formData.append("caption", captionInput.value);
    formData.append("userId", CURRENT_USER_ID); // Shared from authCheck.js

    try {
        const response = await fetch("http://localhost:5000/api/post/upload", {
            method: "POST",
            headers: { "Authorization": token },
            body: formData
        });

        if (response.ok) {
            alert("📷 Post uploaded successfully!");
            
            // Reset fields cleanly
            fileInput.value = "";
            captionInput.value = "";
            
            // Safe execution check: reload the feed data models exactly once
            if (typeof loadPosts === "function") {
                loadPosts(); 
            }
        }
    } catch (err) {
        console.error("Upload transaction failed:", err);
    }
}