import { Exercise } from "../../../../components/Exercise";
import { LESSON_ID } from "../../index";
import { checklist } from "./checklist";
import { PasswordForm } from "../../components/PasswordForm";

export default function Page() {
    return (
        <Exercise lessonId={LESSON_ID} exerciseName="basic-state" title="Password input" checklist={checklist}>
            <PasswordForm />
        </Exercise>
    );
}
