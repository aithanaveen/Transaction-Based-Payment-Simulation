const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "2648", // change if needed
    database: "payment_system"
});

db.connect(err => {
    if (err) {
        console.log("DB Connection Failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// PAYMENT TRANSACTION API
app.post("/pay", (req, res) => {
    const { userId, merchantId, amount } = req.body;

    db.beginTransaction(err => {
        if (err) return res.status(500).send("Transaction start failed");

        // Deduct from user
        db.query(
            "UPDATE users SET balance = balance - ? WHERE id = ? AND balance >= ?",
            [amount, userId, amount],
            (err, result) => {

                if (err || result.affectedRows === 0) {
                    return db.rollback(() => {
                        res.status(400).send("Insufficient Balance");
                    });
                }

                // Add to merchant
                db.query(
                    "UPDATE merchants SET balance = balance + ? WHERE id = ?",
                    [amount, merchantId],
                    (err) => {

                        if (err) {
                            return db.rollback(() => {
                                res.status(500).send("Merchant Update Failed");
                            });
                        }

                        // Insert transaction record
                        db.query(
                            "INSERT INTO transactions (user_id, merchant_id, amount, status) VALUES (?, ?, ?, ?)",
                            [userId, merchantId, amount, "SUCCESS"],
                            (err) => {

                                if (err) {
                                    return db.rollback(() => {
                                        res.status(500).send("Transaction Log Failed");
                                    });
                                }

                                db.commit(err => {
                                    if (err) {
                                        return db.rollback(() => {
                                            res.status(500).send("Commit Failed");
                                        });
                                    }

                                    res.send("Payment Successful!");
                                });
                            }
                        );
                    }
                );
            }
        );
    });
});

// Get all transactions
app.get("/transactions", (req, res) => {
    db.query("SELECT * FROM transactions", (err, results) => {
        if (err) res.status(500).send("Error fetching transactions");
        else res.json(results);
    });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
