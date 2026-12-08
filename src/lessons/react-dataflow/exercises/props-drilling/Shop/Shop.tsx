import { useState } from "react";
import Badge from "@mui/material/Badge";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { category, products, type Cart, type Product } from "../products";
import { ProductList } from "../ProductList";
import { PromoCode } from "../PromoCode";
import "./Shop.scss";

export function Shop() {
    const [cart, setCart] = useState<Cart>([]);

    const addToCart = (product: Product) => {
        setCart((prev) => {
            const isInCart = prev.some((item) => item.id === product.id);

            if (!isInCart) {
                return [...prev, { ...product, quantity: 1 }];
            }

            return prev.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
        });
    };

    return (
        <div className="shop">
            <header className="shop__header">
                <Typography variant="h6" component="h3">Gadget store</Typography>
                <Badge badgeContent={11} color="primary" showZero>
                    <ShoppingCartIcon />
                </Badge>
            </header>

            <ProductList title={category} products={products} cart={cart} addToCart={addToCart} />

            <Divider sx={{ my: 4 }} />

            <PromoCode />

            <Button variant="contained" size="large" sx={{ mt: 4 }} disabled>
                Place order
            </Button>
        </div>
    );
}
