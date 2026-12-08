import { useState } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { PasswordInput } from "../../../components/PasswordInput";

const constraints: string[] = [
    "Should be at least 8 characters",
    "Should contain at least 1 uppercase letter",
    "Should contain at least 1 special symbol"
];

export default function PasswordExercise() {
    const [password, setPassword] = useState("");

    return (
        <form onSubmit={(e) => e.preventDefault()}>
            {/* Input group: поле і кнопка стоять впритул, як input-group у Bootstrap */}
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
            </Stack>

            <ul>
                {constraints.map((c) => (
                    <li key={c}>{c}</li>
                ))}
            </ul>

            <Button type="submit" variant="contained">
                Submit
            </Button>
        </form>
    );
}
