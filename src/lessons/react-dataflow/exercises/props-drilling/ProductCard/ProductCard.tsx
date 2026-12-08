import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import type { Product } from "../products";
import "./ProductCard.scss";

type ProductCardProps = {
    product: Product;
    quantity: number;
    addToCart: (productId: number) => void;
};

/** Рівень 3: найглибший компонент, який нарешті використовує state з Shop. */
export function ProductCard({ product, quantity, addToCart }: ProductCardProps) {
    return (
        <Card variant="outlined" className="product-card">
            <CardContent>
                <Typography component="h4" className="product-card__title">{product.title}</Typography>
                <Typography color="text.secondary">${product.price}</Typography>
                <Typography variant="body2" className="product-card__quantity">In cart: {quantity}</Typography>
            </CardContent>
            <CardActions>
                <Button
                    size="small"
                    variant="contained"
                    startIcon={<AddShoppingCartIcon />}
                    onClick={() => addToCart(product.id)}
                >
                    Add to cart
                </Button>
            </CardActions>
        </Card>
    );
}
