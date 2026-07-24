"use client";

// CHENLULU Student ID:m25w0326
// Profile Page

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {

    const router = useRouter();

    const [user, setUser] = useState<any>(null);

    const [profile, setProfile] = useState({
        id: "",
        nickname: "",
        address: "",
        birthday: ""
    });

    const [editing, setEditing] = useState(false);

    useEffect(() => {
        checkLogin();
    }, []);

    async function checkLogin() {

        const response = await fetch("http://localhost:8085/login", {
            credentials: "include"
        });

        const result = await response.text();

        if (result !== "Login Success") {

            router.push("/login");
            return;

        }

        loadUser();

    }

    async function loadUser() {

        const response = await fetch("http://localhost:8085/user", {
            credentials: "include"
        });

        const data = await response.json();

        setUser(data);

        loadProfile(data.id);

    }

    async function loadProfile(userId: number) {

        const response = await fetch(
            "http://localhost:8085/profile/" + userId,
            {
                credentials: "include"
            }
        );

        const data = await response.json();

        setProfile(data);

    }

    async function saveProfile() {

        await fetch("http://localhost:8085/profile", {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify(profile)

        });

        alert("Profile Updated");

        setEditing(false);

    }

    if (!user) return <p>Loading...</p>;

    return (

        <div className="profile-container">

            <div className="profile-card">

                <div className="profile-logo">

                    👤

                </div>

                <h1>My Profile</h1>

                <p className="profile-subtitle">

                    Manage your account

                </p>

                <div className="profile-form">

                    <input
                        placeholder="Nickname"
                        value={profile.nickname}
                        disabled={!editing}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                nickname: e.target.value
                            })
                        }
                    />

                    <input
                        value={user.username}
                        disabled
                    />

                    <input
                        value={user.email}
                        disabled
                    />

                    <input
                        placeholder="Address"
                        value={profile.address}
                        disabled={!editing}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                address: e.target.value
                            })
                        }
                    />

                    <input
                        type="date"
                        value={profile.birthday}
                        disabled={!editing}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                birthday: e.target.value
                            })
                        }
                    />

                </div>

                <div className="profile-buttons">

                    {!editing ? (

                        <button
                            className="login-btn"
                            onClick={() => setEditing(true)}
                        >
                            Edit
                        </button>

                    ) : (

                        <button
                            className="login-btn"
                            onClick={saveProfile}
                        >
                            Save
                        </button>

                    )}

                    <button
                        className="register-btn"
                        onClick={() => router.push("/")}
                    >
                        Back Home
                    </button>

                </div>

            </div>

        </div>

    );

}