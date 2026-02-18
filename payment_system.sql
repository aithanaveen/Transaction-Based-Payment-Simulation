CREATE DATABASE payment_system;
USE payment_system;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    balance DECIMAL(10,2)
);

CREATE TABLE merchants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    balance DECIMAL(10,2)
);

INSERT INTO users (name, balance)
VALUES ('Naveen', 5000.00);

INSERT INTO merchants (name, balance)
VALUES ('Amazon Store', 10000.00);

SELECT * FROM users;
SELECT * FROM merchants;

USE payment_system;
DESC transactions;

DROP TABLE IF EXISTS transactions;

CREATE TABLE transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    merchant_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
