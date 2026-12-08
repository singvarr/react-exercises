export type Product = {
    id: number;
    title: string;
    price: number;
};

export const products: Product[] = [
    { id: 1, title: "Wireless headphones", price: 79 },
    { id: 2, title: "Mechanical keyboard", price: 120 },
    { id: 3, title: "USB-C charger", price: 25 },
    { id: 4, title: "Laptop stand", price: 45 }
];

export type Cart = Record<number, number>;
