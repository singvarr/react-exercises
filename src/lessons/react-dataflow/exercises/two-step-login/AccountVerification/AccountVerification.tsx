import { useRef } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import "./AccountVerification.scss";

const CODE_LENGTH = 4;

export function AccountVerification() {
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
    const submitRef = useRef<HTMLButtonElement | null>(null);

    const focusNext = (index: number) => {
        const isLast = index >= CODE_LENGTH - 1;

        if (isLast) {
            submitRef.current?.focus();
            return;
        }

        inputsRef.current[index + 1]?.focus();
    };

    return (
        <form className="account-verification" onSubmit={(e) => e.preventDefault()}>
            <Typography variant="subtitle1" component="h3" className="account-verification__title">
                Please, enter 4-digit code sent via SMS
            </Typography>

            <Stack direction="row" spacing={1} className="account-verification__code">
                {Array.from({ length: CODE_LENGTH }, (_, i) => (
                    <TextField
                        key={i}
                        size="small"
                        className="account-verification__digit"
                        inputRef={(el: HTMLInputElement | null) => {
                            inputsRef.current[i] = el;
                        }}
                        slotProps={{
                            htmlInput: {
                                "maxLength": 1,
                                "inputMode": "numeric",
                                "aria-label": `Digit ${i + 1}`
                            }
                        }}
                    />
                ))}
            </Stack>

            <Button ref={submitRef} type="submit" variant="contained" size="small" className="account-verification__submit">
                Submit
            </Button>
        </form>
    );
}
