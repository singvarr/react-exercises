import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
// import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import type { Cart, Product } from "../products";
import { ProductCard } from "../ProductCard";
import "./ProductList.scss";

type ProductListProps = {
    title: string;
    products: Product[];
    cart: Cart;
    addToCart: (product: Product) => void;
};

export function ProductList({ title, products, cart, addToCart }: ProductListProps) {
    return (
        <section className="product-list">
            <header className="product-list__header">
                <Typography variant="subtitle1" component="h4" className="product-list__title">
                    {title}
                </Typography>
                <Button size="small" endIcon={<ArrowUpwardIcon />}>
                    Name
                </Button>
            </header>

            {products.length === 0 ? (
                <Typography color="text.secondary" className="product-list__empty">
                    No products in this category yet
                </Typography>
            ) : (
                <>
                    <div className="product-list__grid">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                quantity={cart.find((item) => item.id === product.id)?.quantity ?? 0}
                                addToCart={addToCart}
                            />
                        ))}
                    </div>

                    <footer className="product-list__footer">
                        <Typography variant="body2" color="text.secondary">
                            Found {products.length} products in this category
                        </Typography>
                        <Link href="#" variant="body2" onClick={(e) => e.preventDefault()}>
                            Load more
                        </Link>
                    </footer>
                </>
            )}
        </section>
    );
}
