import clsx from "clsx";
import CheckIcon from "@mui/icons-material/Check";
import "./Checkmark.scss";

type CheckmarkProps = { checked: boolean; className?: string };

export function Checkmark({ checked, className }: CheckmarkProps) {
    return (
        <span className={clsx("checkmark", { "checkmark--checked": checked }, className)}>
            {checked && <CheckIcon fontSize="inherit" />}
        </span>
    );
}
