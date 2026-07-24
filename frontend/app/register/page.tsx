"use client";

// CHENLULU Student ID:m25w0326
// Register Page

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {

    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    async function register() {

        if (
            username.trim() === "" ||
            password.trim() === "" ||
            email.trim() === ""
        ) {

            alert("Please complete all fields.");

            return;

        }

        const response = await fetch(
            "http://localhost:8085/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password,
                    email
                })
            }
        );

        const result = await response.text();
        if (result === "Register Success") {

            await fetch("http://localhost:8085/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    username,
                    password
                })
            });

            router.push("/");

        } else {

            alert(result);

        }
    }

    return (

        <div className="register-container">

            <div className="register-card">

                <div className="login-logo">

                    📚

                </div>

                <h1>Create Account</h1>

                <p className="login-subtitle">

                    Register your Book Store account

                </p>

                <div className="register-form">

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                </div>

                <div className="register-buttons">

                    <button
                        className="login-btn"
                        onClick={register}
                    >
                        Register
                    </button>

                    <button
                        className="register-btn"
                        onClick={() => router.push("/login")}
                    >
                        Back to Login
                    </button>

                </div>

            </div>

        </div>

    );

}