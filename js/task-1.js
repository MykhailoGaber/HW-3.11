const bankAccount = {
    ownerName: "Михайло",
    accountNumber: "12345",
    balance: 1000,

    deposit() {
        const amount = Number(prompt("Скільки додати?"));
        if (amount > 0) {
            this.balance += amount;
            alert("Поповнено! Баланс: " + this.balance);
        }
    },

    withdraw() {
        const amount = Number(prompt("Скільки зняти?"));
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            alert("Знято! Залишок: " + this.balance);
        } else {
            alert("Помилка: недостатньо коштів");
        }
    }
};

const choice = confirm("Бажаєте поповнити рахунок?");

if (choice === true) {
    bankAccount.deposit();
} else {
    bankAccount.withdraw();
}