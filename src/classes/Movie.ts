import { CartItem, Product } from '../interfaces/cartItem';
import { Cart } from './Cart';

export class Movie implements Product, CartItem {
    constructor(
        public id: number,
        public name: string,
        public price: number,
        public year: number,
        public tagline: string,
        public genre: string,
        public duration: number 
    ) { }

    getDescription(): string {
        return `
${this.name} (${this.year})

Слоган: "${this.tagline}"
Жанр: ${this.genre}
Время: ${this.duration}

Цена: ${this.price} руб.
        `.trim();
    }

    addToCart(): void {
        console.log(`Товар "${this.name}" добавлен в корзину`);
        Cart.addItem(this);
    }

    displayInfo(): void {
        console.log(this.getDescription());
    }
}
