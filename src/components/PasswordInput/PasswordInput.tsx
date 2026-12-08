import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import "./PasswordInput.scss";

type PasswordInputProps = Omit<TextFieldProps, "type">;

/** Поле пароля з кнопкою-«оком» для показу/приховування значення. */
export function PasswordInput({ className, slotProps, size, ...props }: PasswordInputProps) {
    const [visible, setVisible] = useState(false);

    return (
        <TextField
            {...props}
            size={size}
            className={["password-input", className].filter(Boolean).join(" ")}
            type={visible ? "text" : "password"}
            slotProps={{
                ...slotProps,
                input: {
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label={visible ? "Hide password" : "Show password"}
                                onClick={() => setVisible((v) => !v)}
                                onMouseDown={(e) => e.preventDefault()} // не забирати фокус з поля
                                edge="end"
                                size={size}
                            >
                                {visible ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    )
                }
            }}
        />
    );
}
