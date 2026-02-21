async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        const usersDiv = document.getElementById("users");

        users.forEach(user => {
            const card = document.createElement("div");
            card.classList.add("user-card");

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;

           card.addEventListener("click", () => {
        document.querySelectorAll(".user-card").forEach(c => {
            c.classList.remove("active");
        });
        card.classList.add("active");
    });

            usersDiv.appendChild(card);
        });

    } catch (error) {
        document.getElementById("users").innerHTML =
            "Error loading user data.";
        console.log(error);
    }
}

fetchUsers();
