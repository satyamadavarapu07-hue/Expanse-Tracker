let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
    const text = document.getElementById("text").value;
    const amount = document.getElementById("amount").value;

    if (text === "" || amount === "") {
        alert("Please enter values");
        return;
    }

    const transaction = {
        id: Date.now(),
        text: text,
        amount: +amount
    };

    transactions.push(transaction);
    updateLocalStorage();
    render();
}

function render() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;
    let balance = 0;

    transactions.forEach(t => {

        const li = document.createElement("li");
        li.innerHTML = `  ${t.text} <span>₹${t.amount}</span> 
        <button onclick="deleteTransaction(${t.id})">X</button>
    `;

        list.appendChild(li);

        if (t.amount > 0) {
            income += t.amount;
        } else {
            expense += t.amount;
        }

        balance += t.amount;
    });

    document.getElementById("income").innerText = "₹" + income;
    document.getElementById("expense").innerText = "₹" + Math.abs(expense);
    document.getElementById("balance").innerText = "Balance: ₹" + balance;
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    render();
}

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

render();