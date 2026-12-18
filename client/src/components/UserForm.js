
import React, { useState } from "react";

function UserForm({ onUserAdded }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("User");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            name,
            email,
            role
        };

        try {
            const response = await fetch("http://localhost:5001/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("User registered successfully!");
                setName("");
                setEmail("");
                setRole("User");

                if (onUserAdded) {
                    onUserAdded();
                }
            } else {
                setMessage(data.message || "Registration failed!");
            }
        } catch (error) {
            setMessage("Server connection failed!");
        }
    };

    return (
        <div className="user-form-container">

            <h2>User Login</h2>

            <form onSubmit={handleSubmit} className="user-form">

                <div className="form-group">
                    <label>Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Role</label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="User">User</option>
                    </select>
                </div>

                <button type="submit">Login</button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
}

export default UserForm;
