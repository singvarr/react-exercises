import { Exercise } from "../../../../components/Exercise";
import { LESSON_ID } from "../../index";
import { checklist } from "./checklist";
import { TwoStepLogin } from "./TwoStepLogin";

export default function Page() {
    return (
        <Exercise lessonId={LESSON_ID} exerciseName="two-step-login" title="Two-step login" checklist={checklist}>
            <TwoStepLogin />
        </Exercise>
    );
}
