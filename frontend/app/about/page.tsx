"use client";

import { useRouter } from "next/navigation";

export default function AboutPage() {

    const router = useRouter();

    return (

        <div className="profile-container">

            <div className="profile-card">

                <h1>About Us</h1>

                <p className="profile-subtitle">

                    Book Store Information

                </p>

                <div className="profile-form">

                    <label>Website Overview</label>

                    <textarea
                        readOnly
                        rows={12}
                        value={`
                        
                        
   We are committed to offering affordable, high-quality books with a fast and convenient shopping experience, so you can enjoy the joy of reading.`}
                    />

                    <label>Phone：</label>

                    <input
                        type="text"
                        value="070-1234-5678"
                        readOnly
                    />

                    <label>Email：</label>

                    <input
                        type="text"
                        value="1234abc@gmail.com"
                        readOnly
                    />

                    <label>Address：</label>

                    <input
                        type="text"
                        value="The Kyoto College of Graduate Studies for Informatics"
                        readOnly
                    />

                </div>

                <div className="map-container">

                    <iframe
                        src="https://www.google.com/maps?q=The+Kyoto+College+of+Graduate+Studies+for+Informatics&output=embed"
                        width="100%"
                        height="350"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                    />

                </div>

                <div className="profile-buttons">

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