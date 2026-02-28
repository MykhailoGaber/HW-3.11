const weather = {
    temperature: false,
    humidity: "",
    windSpeed: 30,

    checkTemperature(amount) {
        if (amount > 0) {
            this.temperature = true;
            alert("температура вишче 0 градусів Цельсія");
        } else if (amount === 0) {
            alert("температура дорівнює 0 градусів Цельсія");
        } else if (amount < 0) {
            alert("температура нижче 0 градусів Цельсія");
        } else {
            alert("Ви вели не числр");
        }
    }
};

weather.checkTemperature(Number(prompt("Введіть температуру: ")));