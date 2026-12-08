// @ts-nocheck -- типи прибрано навмисно: додати їх — завдання вправи. Прибери цей рядок, коли почнеш.
import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
// import DoneIcon from "@mui/icons-material/Done";
// import CloseIcon from "@mui/icons-material/Close";
import { PasswordInput } from "../PasswordInput";
import "./PasswordForm.scss";

const constraints = [
    "Should be at least 8 characters",
    "Should contain at least 1 uppercase letter",
    "Should contain at least 1 special symbol"
];

export function PasswordForm() {
    const [password, setPassword] = useState("");

    return (
        <form className="password-form" onSubmit={(e) => e.preventDefault()}>
            <Stack direction="row">
                <PasswordInput
                    label="Password"
                    size="small"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ "& .MuiOutlinedInput-root": { borderTopRightRadius: 0, borderBottomRightRadius: 0 } }}
                />
                <Button
                    variant="outlined"
                    size="small"
                    onClick={() => setPassword("")}
                    sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, ml: "-1px" }}
                >
                    Reset
                </Button>
                <Button type="submit" variant="contained" size="small" sx={{ ml: 1 }}>
                    Submit
                </Button>
            </Stack>

            <ul className="password-form__rules">
                {constraints.map((c) => (
                    <li key={c} className="password-form__rule">{c}</li>
                ))}
            </ul>
        </form>
    );
}
