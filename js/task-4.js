const movie = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8,

    rateCheck() {
        if (this.rating > 8) {
            return true;
        } else{
            return false;
        }
    }
};

console.log(`Назва: ${movie.title}`);
console.log(`Режисер: ${movie.director}`);
console.log(`Рік: ${movie.year}`);
console.log(`Рейтинг: ${movie.rating}`);

console.log("Рейтинг вище 8:", movie.rateCheck());