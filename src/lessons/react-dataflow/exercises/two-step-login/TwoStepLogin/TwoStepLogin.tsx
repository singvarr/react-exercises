import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { AccountVerification } from "../AccountVerification";
import { PasswordForm } from "../../../components/PasswordForm";
import "./TwoStepLogin.scss";

export function TwoStepLogin() {
    return (
        <div className="two-step-login">
            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography component="span">Step 1: Password</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <PasswordForm />
                </AccordionDetails>
            </Accordion>

            <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography component="span">Step 2: Account verification</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <AccountVerification />
                </AccordionDetails>
            </Accordion>
        </div>
    );
}
