import type { Cart, Product } from "../products";
import { ProductCard } from "../ProductCard";
import "./ProductList.scss";

type ProductListProps = {
    products: Product[];
    cart: Cart;
    addToCart: (productId: number) => void;
};

/** Рівень 2: проміжний компонент. cart і addToCart йому не потрібні — він їх просто «прокидає». */
export function ProductList({ products, cart, addToCart }: ProductListProps) {
    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    quantity={cart[product.id] ?? 0}
                    addToCart={addToCart}
                />
            ))}
        </div>
    );
}
