import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import type { Product } from "../products";
import "./ProductCard.scss";

type ProductCardProps = {
    product: Product;
    quantity: number;
    addToCart: (product: Product) => void;
};

/** Рівень 3: найглибший компонент, який нарешті використовує state з Shop. */
export function ProductCard({ product, quantity, addToCart }: ProductCardProps) {
    return (
        <Card
            variant="outlined"
            className="product-card"
            sx={{
                borderRadius: 3,
                pb: 0.5,
                transition: "box-shadow 0.2s ease",
                "&:hover": {
                    boxShadow: (theme) => `0 6px 20px ${alpha(theme.palette.primary.main, 0.45)}`
                }
            }}
        >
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
                    onClick={() => addToCart(product)}
                >
                    Add to cart
                </Button>
            </CardActions>
        </Card>
    );
}
