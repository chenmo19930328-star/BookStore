"use client";

// CHENLULU Student ID:m25w0326
// Orders Page

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function OrdersPage() {

    const router = useRouter();

    const [user, setUser] = useState<any>(null);
    const [orders, setOrders] = useState<any[]>([]);

    // Pagination
    const [page, setPage] = useState(1);
    const ordersPerPage = 3;

    useEffect(() => {
        checkLogin();
    }, []);

    // Check Login

    async function checkLogin() {

        const response = await fetch(
            "http://localhost:8085/login",
            {
                credentials: "include"
            }
        );

        const result = await response.text();

        if (result !== "Login Success") {
            router.push("/login");
            return;
        }

        loadUser();

    }

    // Load User

    async function loadUser() {

        const response = await fetch(
            "http://localhost:8085/user",
            {
                credentials: "include"
            }
        );

        const data = await response.json();

        if (data == null) {
            router.push("/login");
            return;
        }

        setUser(data);

        loadOrders(data.id);

    }

    // Load Orders

    async function loadOrders(userId: number) {

        const response = await fetch(
            "http://localhost:8085/orders/" + userId,
            {
                credentials: "include"
            }
        );

        const data = await response.json();

        setOrders(Array.isArray(data) ? data : []);

        setPage(1);

    }

    // Delete Order

    async function deleteOrder(id: number) {

        if (!confirm("Delete this order?")) return;

        await fetch(
            "http://localhost:8085/orders/" + id,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        loadOrders(user.id);

    }

    if (!user) return <p>Loading...</p>;

    // Pagination
    const totalPages = Math.ceil(orders.length / ordersPerPage);

    const startIndex = (page - 1) * ordersPerPage;

    const currentOrders = orders.slice(
        startIndex,
        startIndex + ordersPerPage
    );

    return (

        <div className="orders-container">

            <h1 className="orders-title">My Orders</h1>

            {orders.length === 0 && <h2>No Orders</h2>}

            {currentOrders.map((order: any) => (

                <div
                    className="order-card"
                    key={order.id}
                >

                    <div className="order-header">

                        <div>Order #{order.id}</div>

                        <div>{order.orderDate.substring(0, 10)}</div>

                        <div>Total : ¥{order.total}</div>

                        <button
                            className="delete-button"
                            onClick={() => deleteOrder(order.id)}
                        >
                            Delete
                        </button>

                    </div>

                    <table className="order-table">

                        <thead>

                        <tr>

                            <th>Book</th>

                            <th>Cover</th>

                            <th>Price</th>

                            <th>Quantity</th>

                            <th>Subtotal</th>

                        </tr>

                        </thead>

                        <tbody>

                        {order.items.map((item: any) => (

                            <tr key={item.id}>

                                <td>{item.book.title}</td>

                                <td>

                                    <img
                                        src={`/images/${item.book.image}`}
                                        alt={item.book.title}
                                        className="order-image"
                                    />

                                </td>

                                <td>¥{item.price}</td>

                                <td>{item.quantity}</td>

                                <td>¥{item.subtotal}</td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            ))}

            {orders.length > ordersPerPage && (

                <div className="page-buttons">

                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {page} / {totalPages}
                    </span>

                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>

                </div>

            )}

            <div className="orders-footer">

                <button
                    onClick={() => router.push("/")}
                >
                    Back Home
                </button>

            </div>

        </div>

    );

}