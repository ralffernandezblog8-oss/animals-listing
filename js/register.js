const API = "https://backend-list-7emy.onrender.com";

async function register() {

    const username =
    document.getElementById("username").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const message =
    document.getElementById("message");

    if (username === "" || email === "" || password === "") {

        message.innerHTML =
        "Username, email and password are required.";

        return;

    }

    // Gmail validation
    const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!gmailPattern.test(email)) {

        message.innerHTML =
        "Please enter a valid Gmail address.";

        return;

    }

    try {

        const response = await fetch(
            `${API}/auth/register`,
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    username,
                    email,
                    password

                })

            }
        );

        const data = await response.json();

        if (response.ok) {

            message.innerHTML =
            data.message || "Registration successful.";

            setTimeout(() => {

                location.href = "login.html";

            }, 1000);

        } else {

            message.innerHTML =
            data.message || "Registration failed.";

        }

    } catch (error) {

        console.error(error);

        message.innerHTML =
        "Unable to connect to server.";

    }

}