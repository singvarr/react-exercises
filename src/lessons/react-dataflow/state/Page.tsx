import { Exercise } from "../../../components/Exercise";
import { checklist } from "./checklist";
import PasswordExercise from "./PasswordExercise";

export default function Page() {
    return (
        <Exercise title="Password input" checklist={checklist}>
            <PasswordExercise />
        </Exercise>
    );
}
