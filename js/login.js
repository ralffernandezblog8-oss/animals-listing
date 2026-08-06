const API = "https://backend-list-7emy.onrender.com";

async function login() {

    const email =
    document.getElementById("email").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const message =
    document.getElementById("message");

    if (email === "" || password === "") {

        message.innerHTML = "Email and password are required.";
        return;

    }

    try {

        const response = await fetch(
            `${API}/auth/login`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("token", data.token);

            location.href = "index.html";

        } else {

            message.innerHTML =
            data.message || "Login failed.";

        }

    } catch (error) {

        console.error(error);

        message.innerHTML =
        "Unable to connect to server.";

    }

}