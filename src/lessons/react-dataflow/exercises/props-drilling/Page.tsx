import { ThemeProvider } from "@mui/material/styles";
import { Exercise } from "../../../../components/Exercise";
import { checklist } from "./checklist";
import { Shop } from "./Shop";
import { theme } from "./theme";

export default function Page() {
    return (
        <Exercise title="Props drilling" checklist={checklist}>
            <ThemeProvider theme={theme}>
                <Shop />
            </ThemeProvider>
        </Exercise>
    );
}
