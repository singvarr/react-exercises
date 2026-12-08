import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import "./PromoCode.scss";

export function PromoCode() {
    return (
        <section className="promo-code">
            <Typography variant="subtitle1" component="h4" className="promo-code__title" sx={{ mb: 1 }}>
                Have promocode?
            </Typography>
            <form onSubmit={(e) => e.preventDefault()}>
                <Stack direction="row" spacing={1}>
                    <TextField size="small" label="Promocode" />
                    <Button type="submit" variant="outlined" size="small">
                        Apply
                    </Button>
                </Stack>
            </form>
        </section>
    );
}
