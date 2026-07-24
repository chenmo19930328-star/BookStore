"use client";

// CHENLULU Student ID:m25w0326/
// Home Page
// Display all books and shopping cart

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();

    const [bookId, setBookId] = useState("");
    const [books, setBooks] = useState<any[]>([]);
    const [cart, setCart] = useState<any[]>([]);
    const [login, setLogin] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {

        checkLogin();

        loadBooks();

    }, []);
    function checkUser(): boolean {

        if (user == null) {
            router.push("/login");
            return false;
        }

        return true;

    }

// Load all books

    async function checkLogin() {

        const response = await fetch("http://localhost:8085/login", {credentials: "include"});

        const data = await response.text();

        if (data === "Login Success") {

            setLogin(true);

            const userResponse = await fetch(
                "http://localhost:8085/user",
                {
                    credentials: "include"
                }
            );

            const loginUser = await userResponse.json();

            setUser(loginUser);

            loadCart(loginUser.id);

        }

    }
    async function logout(){await fetch("http://localhost:8085/logout",

            {method:"POST", credentials:"include"}

        );

        setLogin(false);

        setUser(null);

        setCart([]);

        router.push("/login");

    }
    async function loadBooks() {
        const response = await fetch("http://localhost:8085/books");
        const data = await response.json();
        setBooks(data);
    }

// Load shopping cart

    async function loadCart(userId:number){

        const response = await fetch(
            "http://localhost:8085/cart/" + userId,
            {
                credentials:"include"
            }
        );

        const data = await response.json();

        setCart(Array.isArray(data) ? data : []);

    }
    // Add book to cart

    async function addCart(bookId: number) {

        if (user == null) {
            router.push("/login");
            return;
        }

        await fetch(
            `http://localhost:8085/cart/${user.id}/${bookId}`,
            {
                method: "POST",
                credentials: "include"
            }
        );

        loadCart(user.id);
    }

        // Remove one quantity from cart

        async function removeCart(id: number) {

        await fetch("http://localhost:8085/cart/" + id, {

            method: "DELETE"

        });

            loadCart(user.id);

    }
    async function checkout() {

        if (user == null) {
            router.push("/login");
            return;
        }

        const response = await fetch(
            "http://localhost:8085/orders/checkout/" + user.id,
            {
                method: "POST",
                credentials: "include"
            }
        );
        console.log(response.status);

        if (response.ok) {
            router.push("/orders");
        } else {
            alert("Checkout Failed.");
        }
    }

    return (
        <div className="home-page">

            <div className="top-info">

                <div>

                    <p><strong>Name:</strong> CHENLULU</p>

                    <p><strong>ID:</strong> M25W0326</p>

                </div>

                <div className="header-bar">

                    {login ? (
                        <>
                            <button onClick={() => router.push("/about")}>About</button>
                            <button onClick={() => router.push("/profile")}>Profile</button>
                            <button onClick={() => router.push("/orders")}>Orders</button>
                            <button onClick={logout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => router.push("/about")}>About</button>
                            <button onClick={() => router.push("/login")}>Login</button>
                            <button onClick={() => router.push("/register")}>Register</button>
                        </>
                    )}

                </div>

            </div>

            <h1 className="title">Book Store</h1>
            <div className="search-bar">
                <input
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                    placeholder="Enter Book ID"
                />

                <button
                    onClick={() => {

                        if (!checkUser()) return;

                        if (bookId.trim() === "") {
                            alert("Please enter Book ID.");
                            return;
                        }

                        router.push("/detail?id=" + bookId);

                    }}
                >
                    View Details
                </button>

                <button onClick={loadBooks}>
                    Show All Books
                </button>
            </div>

            <div className="main-content">
                <div className="book-grid">
                    {books.map((book: any) => (
                        <div
                            key={book.id}
                            className="book-card"
                        >
                            <img
                                src={`/images/${book.image}`}
                                alt={book.title}
                                className="book-image"
                            />

                            <h3>{book.title}</h3>
                            <p>Author: {book.author}</p>
                            <p>Price: ¥{book.price}</p>

                            <div className="book-buttons">
                                <button onClick={() => addCart(book.id)}>
                                    Add to Cart
                                </button>

                                <button
                                    onClick={() => {

                                        if (!checkUser()) return;

                                        router.push("/detail?id=" + book.id);

                                    }}
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-box">
                    <h2>Shopping Cart</h2>

                    {cart.map((item: any) => (
                        <div className="cart-item" key={item.id}>

                            <img
                                src={`/images/${item.book.image}`}
                                alt={item.book.title}
                                className="cart-image"
                            />

                            <div className="cart-info">
                                <p>{item.book.title}</p>
                                <p>¥{item.book.price}</p>
                                <p>× {item.quantity}</p>
                                <p>Total: ¥{item.subtotal}</p>
                            </div>

                            <button onClick={() => removeCart(item.id)}>
                                Remove
                            </button>

                        </div>
                    ))}
                    <button
                        className="checkout-button"
                        onClick={checkout}
                        disabled={cart.length === 0}
                    >
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}
