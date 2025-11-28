import { CartItem } from '../interfaces/cartItem';

export class Cart {
    private static items: CartItem[] = [];

    static addItem(item: CartItem): void {
        this.items.push(item);
        console.log(`"${item.name}" добавлен в корзину`);
    }

    static getItems(): CartItem[] {
        return this.items;
    }

    static displayCart(): void {
        console.log('\nСодержимое корзины:');
        if (this.items.length === 0) {
            console.log('Корзина пуста');
            return;
        }

        this.items.forEach((item, index) => {
            console.log(`${index + 1}. ${item.name} - ${item.price} руб.`);
        });

        const total = this.items.reduce((sum, item) => sum + item.price, 0);
        console.log(`\nИтого: ${total} руб.`);
    }
}