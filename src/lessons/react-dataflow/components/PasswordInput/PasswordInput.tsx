// @ts-nocheck -- типи прибрано навмисно: додати їх — завдання вправи. Прибери цей рядок, коли почнеш.
import clsx from "clsx";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import "./PasswordInput.scss";

export function PasswordInput({
  className,
  slotProps,
  size,
  value,
  onChange,
  showPassword,
  onToggleVisibility,
  ...props
}) {
  return (
    <TextField
      {...props}
      size={size}
      className={clsx("password-input", className)}
      type={showPassword ? "text" : "password"}
      slotProps={{
        ...slotProps,
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onMouseDown={(e) => e.preventDefault()}
                onClick={onToggleVisibility}
                edge="end"
                size={size}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      onChange={onChange}
      value={value}
    />
  );
}
