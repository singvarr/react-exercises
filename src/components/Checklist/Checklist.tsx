import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import CheckIcon from "@mui/icons-material/Check";
import "./Checklist.scss";

type ChecklistProps = { items: string[] };

/** Список завдань з чекбоксами. Неконтрольований: стан кожного чекбокса живе в самому чекбоксі. */
export function Checklist({ items }: ChecklistProps) {
    return (
        <FormGroup className="checklist">
            {items.map((item) => (
                <FormControlLabel
                    key={item}
                    className="checklist__item"
                    label={item}
                    control={(
                        <Checkbox
                            icon={<span className="checklist__box" />}
                            checkedIcon={(
                                <span className="checklist__box checklist__box--checked">
                                    <CheckIcon fontSize="inherit" />
                                </span>
                            )}
                        />
                    )}
                />
            ))}
        </FormGroup>
    );
}
