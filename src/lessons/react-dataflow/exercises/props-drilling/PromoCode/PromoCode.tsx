import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "./PromoCode.scss";

/**
 * Згортуваний блок промокоду. Неконтрольований: Accordion сам тримає стан відкриття
 * (у MUI Collapse завжди потребує `in` зі state, тому беремо Accordion, який побудований на Collapse).
 */
export function PromoCode() {
    return (
        <Accordion className="promo-code" disableGutters elevation={0} square>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} className="promo-code__summary">
                Have promocode?
            </AccordionSummary>
            <AccordionDetails className="promo-code__details">
                <form onSubmit={(e) => e.preventDefault()}>
                    <Stack direction="row" spacing={1}>
                        <TextField size="small" label="Promocode" />
                        <Button type="submit" variant="outlined" size="small">
                            Apply
                        </Button>
                    </Stack>
                </form>
            </AccordionDetails>
        </Accordion>
    );
}
