import { ThemeProvider } from "@mui/material/styles";
import { Exercise } from "../../../../components/Exercise";
import { LESSON_ID } from "../../index";
import { checklist } from "./checklist";
import { Shop } from "./Shop";
import { theme } from "./theme";

export default function Page() {
    return (
        <Exercise lessonId={LESSON_ID} exerciseName="props-drilling" title="Props drilling" checklist={checklist}>
            <ThemeProvider theme={theme}>
                <Shop />
            </ThemeProvider>
        </Exercise>
    );
}
