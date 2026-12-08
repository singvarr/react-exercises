import { Exercise } from "../../../../components/Exercise";
import { checklist } from "./checklist";
import { TwoStepLogin } from "./TwoStepLogin";

export default function Page() {
    return (
        <Exercise title="Two-step login" checklist={checklist}>
            <TwoStepLogin />
        </Exercise>
    );
}
