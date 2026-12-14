import { Exercise } from "../../../../components/Exercise";
import { checklist } from "./checklist";
import { Blog } from "./Blog";

export default function Page() {
    return (
        <Exercise title="Blog: рефакторинг потоку даних" checklist={checklist}>
            <Blog />
        </Exercise>
    );
}
