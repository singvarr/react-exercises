import { Exercise } from "../../../../components/Exercise";
import { LESSON_ID } from "../../index";
import { checklist } from "./checklist";
import { Blog } from "./Blog";

export default function Page() {
    return (
        <Exercise lessonId={LESSON_ID} exerciseName="blog" title="Blog: рефакторинг потоку даних" checklist={checklist}>
            <Blog />
        </Exercise>
    );
}
