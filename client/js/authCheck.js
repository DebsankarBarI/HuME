// let CURRENT_USER_ID = "";
// let CURRENT_USERNAME = "";

// async function checkAuthentication() {
//     const token = localStorage.getItem("token");
//     if (!token) {
//         window.location.href = "login.html";
//         return;
//     }

//     try {
//         const response = await fetch("http://localhost:5000/api/auth/me", {
//             method: "GET",
//             headers: {
//                 "Authorization": token
//             }
//         });

//         if (!response.ok) {
//             throw new Error("Invalid token session");
//         }

//         const user = await response.json();
//         CURRENT_USER_ID = user._id;
//         CURRENT_USERNAME = user.username;

//         console.log(`Authenticated as: ${CURRENT_USERNAME} (${CURRENT_USER_ID})`);
        
//         // Trigger page initializations now that we have global user data
//         if (typeof loadPosts === "function") loadPosts();
//     } catch (err) {
//         console.error(err);
//         localStorage.removeItem("token");
//         window.location.href = "login.html";
//     }
// }

// // Run immediately on page mount
// checkAuthentication();




// //new
// // DO NOT hardcode values here! Let them initialize as empty strings.
// let CURRENT_USER_ID = "";
// let CURRENT_USERNAME = "";

// async function checkAuth() {
//     const token = localStorage.getItem("token");
//     if (!token) {
//         window.location.href = "login.html";
//         return;
//     }

//     try {
//         const response = await fetch("http://localhost:5000/api/auth/me", {
//             method: "GET",
//             headers: { "Authorization": token }
//         });

//         if (response.ok) {
//             const userData = await response.json();
            
//             // Assign the variables dynamically based on who is LOGGED IN!
//             CURRENT_USER_ID = userData._id;
//             CURRENT_USERNAME = userData.username;
            
//             console.log(`✅ Authenticated as: ${CURRENT_USERNAME}`);

//             // If the feed loading function exists on the current page, trigger it now
//             if (typeof loadPosts === "function") {
//                 loadPosts();
//             }
//         } else {
//             // Token is invalid or expired
//             localStorage.removeItem("token");
//             window.location.href = "login.html";
//         }
//     } catch (err) {
//         console.error("Auth verification failed:", err);
//     }
// }


// //08
// if (response.ok) {
//             const userData = await response.json();
//             CURRENT_USER_ID = userData._id;
//             CURRENT_USERNAME = userData.username;
            
//             console.log(`✅ Authenticated successfully as: @${CURRENT_USERNAME}`);

//             // Fire main feed grids dynamically
//             if (typeof loadPosts === "function") loadPosts();
            
//             // NEW: Fire recommendations pipeline dynamically!
//             if (typeof loadSuggestions === "function") loadSuggestions();
//         }
// // Run the verification check instantly when the script tags parse
// checkAuth();






// Global variables shared across your frontend files
var CURRENT_USER_ID = "";
var CURRENT_USERNAME = "";

async function checkAuth() {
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

        if (response.ok) {
            const userData = await response.json();
            
            // Assign the variables dynamically based on who is LOGGED IN!
            CURRENT_USER_ID = userData._id;
            CURRENT_USERNAME = userData.username;
            
            console.log(`✅ Authenticated successfully as: @${CURRENT_USERNAME}`);

            // Fire main feed grids dynamically
            if (typeof loadPosts === "function") {
                loadPosts();
            }
            
            // NEW: Fire account recommendations pipeline dynamically!
            if (typeof loadSuggestions === "function") {
                loadSuggestions();
            }
        } else {
            // Token is invalid or expired
            localStorage.removeItem("token");
            window.location.href = "login.html";
        }
    } catch (err) {
        console.error("Auth verification failed:", err);
    }
}

// Run the verification check instantly when the script tags parse
checkAuth();