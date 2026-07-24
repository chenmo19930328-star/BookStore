"use client";

// CHENLULU Student ID:m25w0326
// Login Page

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {

        fetch("http://localhost:8085/login", {
            credentials: "include"
        })
            .then(response => response.text())
            .then(data => {

                if (data === "Login Success") {

                    router.push("/");

                }

            });

    }, []);

    async function login() {

        if (username.trim() === "" || password.trim() === "") {

            alert("Please enter Username and Password.");

            return;

        }

        const response = await fetch(
            "http://localhost:8085/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    username,
                    password
                })
            }
        );

        const result = await response.text();

        if (result === "Login Success") {

            router.push("/");

        } else {

            alert(result);

        }

    }

    return (

        <div className="login-container">

            <div className="login-card">

                <div className="login-logo">

                    📚

                </div>

                <h1>Book Store</h1>

                <p className="login-subtitle">
                    Welcome Back
                </p>

                <div className="login-form">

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

                </div>

                <div className="login-buttons">

                    <button
                        className="login-btn"
                        onClick={login}
                    >
                        Login
                    </button>

                    <button
                        className="register-btn"
                        onClick={() => router.push("/register")}
                    >
                        Register
                    </button>

                </div>

            </div>

        </div>

    );

}