import { Exercise } from "../../../../components/Exercise";
import { checklist } from "./checklist";
import { Shop } from "./Shop";

export default function Page() {
    return (
        <Exercise title="Props drilling" checklist={checklist}>
            <Shop />
        </Exercise>
    );
}
