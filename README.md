# Book Store

**Student Name:** CHENLULU\
**Student ID:** m25w0326

## Project Overview

Book Store is a web application developed using Spring Boot and Next.js.
Users can register, log in, browse books, view book details, add books
to the shopping cart, place orders, manage their profiles, and view
order history.

## Technologies

### Backend

-   Spring Boot
-   Kotlin
-   Spring Security
-   Spring Data JPA (Hibernate)
-   MySQL

### Frontend

-   Next.js
-   React
-   TypeScript
-   CSS

## Requirements

-   Java 21
-   Node.js
-   MySQL 8.0+
-   Maven
-   IntelliJ IDEA

## Features

-   User Registration
-   User Login / Logout
-   Book List
-   Book Details
-   Shopping Cart
-   Checkout
-   Order History
-   Order Pagination
-   User Profile
-   About Page
-   Google Maps
-   Responsive Design
-   Spring Security
-   Exception Handling
-   Logging

## Database

1.  Create a MySQL database named **bookstore**.
2.  Import the `database.sql` file.
3.  Update the database configuration in
    `src/main/resources/application.properties` if necessary.

Example:

``` properties
spring.datasource.url=jdbc:mysql://localhost:3306/bookstore
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

## How to Run

### Backend

1.  Open the backend project in IntelliJ IDEA.
2.  Import Maven dependencies.
3.  Import `database.sql` into MySQL.
4.  Run `BookstoreBackendApplicationKt`.

Backend URL:

    http://localhost:8085

### Frontend

Open the frontend project and run:

``` bash
npm install
npm run dev
```

Frontend URL:

    http://localhost:3000

## Test Account

Username:

    admin

Password:

    123456

You can also register a new account.

## Project Structure

``` text
BookStore/
│
├── backend/
├── frontend/
├── database.sql
├── README.md
└── screenshots/
```

## Screenshots

Example pages included in this project:

-   Home
-   Login
-   Register
-   Book Detail
-   Shopping Cart
-   Orders
-   Profile
-   About
