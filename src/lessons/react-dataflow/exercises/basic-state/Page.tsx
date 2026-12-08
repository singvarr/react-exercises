import { Exercise } from "../../../../components/Exercise";
import { checklist } from "./checklist";
import { PasswordForm } from "../../components/PasswordForm";

export default function Page() {
    return (
        <Exercise title="Password input" checklist={checklist}>
            <PasswordForm />
        </Exercise>
    );
}
