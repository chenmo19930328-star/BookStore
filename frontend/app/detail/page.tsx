"use client";

// CHENLULU Student ID:m25w0326
// Detail Page

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Detail() {

    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const [user, setUser] = useState<any>(null);
    const [book, setBook] = useState<any>(null);
    const [cart, setCart] = useState<any[]>([]);

    useEffect(() => {
        checkLogin();
    }, []);

    useEffect(() => {
        if (id) loadBook();
    }, [id]);

    async function checkLogin() {

        const response = await fetch(
            "http://localhost:8085/login",
            { credentials: "include" }
        );

        if (await response.text() != "Login Success") {
            router.push("/login");
            return;
        }

        loadUser();
    }

    async function loadUser() {

        const response = await fetch(
            "http://localhost:8085/user",
            { credentials: "include" }
        );

        const data = await response.json();

        setUser(data);

        loadCart(data.id);
    }

    async function loadBook() {

        const response = await fetch(
            "http://localhost:8085/books/" + id
        );

        if (!response.ok) {

            alert(await response.text());

            router.push("/");

            return;

        }

        const data = await response.json();

        setBook(data);

    }

    async function loadCart(userId:number) {

        const response = await fetch(
            "http://localhost:8085/cart/" + userId,
            { credentials:"include" }
        );

        setCart(await response.json());
    }

    async function addCart() {

        if (!user) {
            router.push("/login");
            return;
        }

        await fetch(
            "http://localhost:8085/cart/" + user.id + "/" + id,
            {
                method:"POST",
                credentials:"include"
            }
        );

        loadCart(user.id);
    }

    async function removeCart(cartId:number) {

        await fetch(
            "http://localhost:8085/cart/" + cartId,
            {
                method:"DELETE",
                credentials:"include"
            }
        );

        loadCart(user.id);
    }

    if (!book) return <h2>Loading...</h2>;

    return (         <div className="detail">

            <div className="top-info">

                <div>
                    <p><strong>Name:</strong> CHENLULU</p>
                    <p><strong>ID:</strong> M25W0326</p>
                </div>

            </div>

            <h1 className="title">
                Book Details
            </h1>

            <div className="main-content">

                <div className="detail-card">

                    <div className="detail-content">

                        <img
                            src={`/images/${book.image}`}
                            alt={book.title}
                        />

                        <div className="detail-info">

                            <h2>{book.title}</h2>

                            <p><strong>Author:</strong> {book.author}</p>

                            <p><strong>Publisher:</strong> {book.publisher}</p>

                            <p><strong>Price:</strong> ¥{book.price}</p>

                            <p><strong>Stock:</strong> {book.stock}</p>

                            <div className="detail-buttons">

                                <button
                                    className="login-btn"
                                    onClick={addCart}
                                >
                                    Add to Cart
                                </button>

                                <button
                                    className="register-btn"
                                    onClick={() => router.push("/")}
                                >
                                    Back Home
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="cart-box">

                    <h2>Shopping Cart</h2>

                    {
                        cart.length == 0 ?

                            <p>Cart is Empty</p>

                            :

                            cart.map((item:any)=>(

                                <div
                                    className="cart-item"
                                    key={item.id}
                                >

                                    <img
                                        className="cart-image"
                                        src={`/images/${item.book.image}`}
                                        alt={item.book.title}
                                    />

                                    <div className="cart-info">

                                        <h4>{item.book.title}</h4>

                                        <p>¥{item.book.price}</p>

                                        <p>Quantity : {item.quantity}</p>

                                        <p>
                                            Total :
                                            ¥{item.subtotal}
                                        </p>

                                    </div>

                                    <button
                                        className="delete-btn"
                                        onClick={() => removeCart(item.id)}
                                    >
                                        Remove
                                    </button>

                                </div>

                            ))

                    }

                </div>

            </div>

        </div>

    );

}