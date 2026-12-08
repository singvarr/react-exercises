import { useState } from "react";
import Badge from "@mui/material/Badge";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { products, type Cart } from "../products";
import { ProductList } from "../ProductList";
import { PromoCode } from "../PromoCode";
import "./Shop.scss";

/** Рівень 1: тут живе state кошика. */
export function Shop() {
    const [cart, setCart] = useState<Cart>({});

    const addToCart = (productId: number) => {
        setCart((prev) => ({ ...prev, [productId]: (prev[productId] ?? 0) + 1 }));
    };

    const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

    return (
        <div className="shop">
            <header className="shop__header">
                <Typography variant="h6" component="h3">Gadget store</Typography>
                <Badge badgeContent={totalItems} color="primary" showZero>
                    <ShoppingCartIcon />
                </Badge>
            </header>

            {/* ProductList сам кошик не використовує — лише передає його далі */}
            <ProductList products={products} cart={cart} addToCart={addToCart} />

            <Divider className="shop__divider" />

            <PromoCode />
        </div>
    );
}
