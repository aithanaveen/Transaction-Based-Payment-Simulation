function makePayment() {
    const amount = document.getElementById("amount").value;

    fetch("/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            userId: 1,
            merchantId: 1,
            amount: amount
        })
    })
    .then(res => res.text())
    .then(data => {
        document.getElementById("message").innerText = data;
    });
}

function loadTransactions() {
    fetch("/transactions")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("transactionList");
            list.innerHTML = "";
            data.forEach(tx => {
                const li = document.createElement("li");
                li.textContent = `User: ${tx.user_id} | Merchant: ${tx.merchant_id} | Amount: ${tx.amount} | Status: ${tx.status}`;
                list.appendChild(li);
            });
        });
}
