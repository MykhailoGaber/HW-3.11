const user = {
    name: "Михайло",
    email: "test@gmail.com",
    password: "123",

    loginCheck(inputEmail, inputPassword) {
        if (inputEmail === this.email && inputPassword === this.password) {
            alert(`Вхід успішний! Вітаємо, ${this.name}`);
        } else {
            alert("Помилка неправильний email або пароль");
        }
    }
};

const email = prompt("Введіть email:");
const pass = prompt("Введіть пароль:");

user.loginCheck(email, pass);