-- name:CHENLULU  id:m25w0326
DROP DATABASE IF EXISTS bookstore;

CREATE DATABASE bookstore;

USE bookstore;

DROP TABLE IF EXISTS order_item;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS profile;
DROP TABLE IF EXISTS user;
DROP TABLE IF EXISTS book;

-- Create Book Table
CREATE TABLE book (

    id INT AUTO_INCREMENT PRIMARY KEY,

    title VARCHAR(50) NOT NULL,

    author VARCHAR(100) NOT NULL,

    publisher VARCHAR(100) NOT NULL,

    price DECIMAL(10,2) NOT NULL,

    stock INT NOT NULL,

    image VARCHAR(100) NOT NULL

);

INSERT INTO book (title, author, publisher, price, stock, image)
VALUES
('one','Author One','Publisher One',100.00,20,'one.jpg'),
('two','Author Two','Publisher Two',120.00,15,'two.jpg'),
('three','Author Three','Publisher Three',140.00,18,'three.jpg'),
('four','Author Four','Publisher Four',160.00,10,'four.jpg'),
('five','Author Five','Publisher Five',180.00,30,'five.jpg'),
('six','Author Six','Publisher Six',200.00,12,'six.jpg');

-- User Table
CREATE TABLE user(

    id INT AUTO_INCREMENT PRIMARY KEY,

    username VARCHAR(50) NOT NULL UNIQUE,

    password VARCHAR(100) NOT NULL,

    email VARCHAR(100) NOT NULL,

    role VARCHAR(20) DEFAULT 'USER'

);

INSERT INTO user (username,password,email)
VALUES ('admin','123456','admin@test.com');

-- Profile Table
CREATE TABLE profile(

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL UNIQUE,

    nickname VARCHAR(100),

    address VARCHAR(255),

    birthday DATE,

    CONSTRAINT fk_profile_user
        FOREIGN KEY(user_id)
        REFERENCES user(id)
        ON DELETE CASCADE

);

INSERT INTO profile (user_id,nickname,address,birthday)
VALUES (1,'Administrator','Kyoto','2000-01-01');

-- Cart Table
CREATE TABLE cart(

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    book_id INT NOT NULL,

    quantity INT NOT NULL DEFAULT 1,

    subtotal DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_cart_user
        FOREIGN KEY(user_id)
        REFERENCES user(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_cart_book
        FOREIGN KEY(book_id)
        REFERENCES book(id)
        ON DELETE CASCADE

);

-- Orders Table
CREATE TABLE orders (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    total DECIMAL(10,2) NOT NULL,

    order_date DATETIME NOT NULL,

    CONSTRAINT fk_order_user
        FOREIGN KEY (user_id)
        REFERENCES user(id)
        ON DELETE CASCADE

);

-- Order Item Table
CREATE TABLE order_item (

    id INT AUTO_INCREMENT PRIMARY KEY,

    order_id INT NOT NULL,

    book_id INT NOT NULL,

    quantity INT NOT NULL,

    price DECIMAL(10,2) NOT NULL,

    subtotal DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_item_order
        FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_item_book
        FOREIGN KEY (book_id)
        REFERENCES book(id)
        ON DELETE CASCADE

);
