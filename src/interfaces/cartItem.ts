export interface CartItem {
    id: number;
    name: string;
    price: number;
    getDescription(): string;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    addToCart(): void;
}