import { Movie } from './classes/Movie';
import { Cart } from './classes/Cart';

const movie1 = new Movie(
    1,
    "Мстители",
    299,
    2012,
    "Avengers Assemble!",
    "фантастика, боевик, приключения",
    137
);

const movie2 = new Movie(
    2,
    "Начало",
    249,
    2010,
    "Твой разум - место преступления",
    "фантастика, боевик, триллер",
    148 
);

console.log('Фильмы');
movie1.displayInfo();
console.log('');
movie2.displayInfo();

console.log('\nТестирование корзины');
movie1.addToCart();
movie2.addToCart();

Cart.displayCart();

console.log('\nПроверка');
const cartItems = Cart.getItems();
console.log("В корзине " + cartItems.length + " товаров:");
for (const item of cartItems) {
    console.log("- " + item.name + " (ID: " + item.id + ") - " + item.price + " руб.");
}