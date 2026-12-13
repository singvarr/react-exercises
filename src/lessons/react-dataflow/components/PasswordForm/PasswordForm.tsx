// @ts-nocheck -- типи прибрано навмисно: додати їх — завдання вправи. Прибери цей рядок, коли почнеш.
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
// import DoneIcon from "@mui/icons-material/Done";
// import CloseIcon from "@mui/icons-material/Close";
import { PasswordInput } from "../PasswordInput";
import "./PasswordForm.scss";
import { useState } from "react";
const constraints = [
  "Should be at least 8 characters",
  "Should contain at least 1 uppercase letter",
  "Should contain at least 1 special symbol",
];

export function PasswordForm() {
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const handleToggleVisibility = () => {
    setShowPassword((prev) => !prev);
  };
  const handleResetPassword = () => {
    setPassword("");
    setShowPassword(false);
  };

  return (
    <form className="password-form" onSubmit={(e) => e.preventDefault()}>
      <Stack direction="row">
        <PasswordInput
          label="Password"
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderTopRightRadius: 0,
              borderBottomRightRadius: 0,
            },
          }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          showPassword={showPassword}
          onToggleVisibility={handleToggleVisibility}
        />
        <Button
          variant="outlined"
          size="small"
          sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, ml: "-1px" }}
          onClick={handleResetPassword}
        >
          Reset
        </Button>
        <Button type="submit" variant="contained" size="small" sx={{ ml: 1 }}>
          Submit
        </Button>
      </Stack>

      <ul className="password-form__rules">
        {constraints.map((c) => (
          <li key={c} className="password-form__rule">
            {c}
          </li>
        ))}
      </ul>
    </form>
  );
}
