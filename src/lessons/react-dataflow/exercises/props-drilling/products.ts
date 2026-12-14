export type Product = {
    id: number;
    title: string;
    price: number;
};

export const category = "Audio";

export const products: Product[] = [
    { id: 1, title: "Wireless headphones", price: 79 },
    { id: 2, title: "Bluetooth speaker", price: 59 },
    { id: 3, title: "Wireless earbuds", price: 49 },
    { id: 4, title: "USB microphone", price: 89 },
    { id: 5, title: "Soundbar", price: 149 },
    { id: 6, title: "Headphone amplifier", price: 65 }
];

export interface CartItem extends Product {
    quantity: number;
}

export type Cart = CartItem[];

export const PROMO_CODE = "SECRET";
