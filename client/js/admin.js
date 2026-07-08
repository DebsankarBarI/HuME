async function loadAdminDashboard() {
    try {
        const response = await fetch("http://localhost:5000/api/admin/users");
        const users = await response.json();
        const tableBody = document.getElementById("user-table-body");
        
        tableBody.innerHTML = ""; // Clear existing layout entries

        users.forEach(user => {
            tableBody.innerHTML += `
                <tr id="user-row-${user._id}">
                    <td><code>${user._id}</code></td>
                    <td><strong>${user.username}</strong></td>
                    <td>${user.email}</td>
                    <td style="color: #2ed573;">Active Verified</td>
                    <td>
                        <button class="action-btn" onclick="purgeUser('${user._id}')">Terminate Account</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Dashboard configuration sync failed:", error);
    }
}

async function purgeUser(userId) {
    if (!confirm("Are you absolutely sure you want to terminate this account permanently? This action cannot be undone.")) return;
    
    try {
        const response = await fetch(`http://localhost:5000/api/admin/user/${userId}`, {
            method: "DELETE"
        });
        const data = await response.json();
        alert(data.message);
        
        // Remove individual element smoothly from UI view state
        document.getElementById(`user-row-${userId}`).remove();
    } catch (error) {
        console.error("Deletion lifecycle error:", error);
    }
}

// Initializing dashboard
loadAdminDashboard();