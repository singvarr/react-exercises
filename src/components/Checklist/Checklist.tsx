import clsx from "clsx";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import { Checkmark } from "../Checkmark";

import "./Checklist.scss";

type ChecklistProps = { items: string[]; className?: string };

export function Checklist({ items, className }: ChecklistProps) {
    return (
        <FormGroup className={clsx("checklist", className)}>
            {items.map((item) => (
                <FormControlLabel
                    key={item}
                    className="checklist__item"
                    sx={{ alignItems: "flex-start" }}
                    label={item}
                    control={(
                        <Checkbox
                            sx={{ pt: "2px" }}
                            icon={<Checkmark checked={false} />}
                            checkedIcon={<Checkmark checked />}
                        />
                    )}
                />
            ))}
        </FormGroup>
    );
}
