export type Post = {
    id: number;
    title: string;
    author: string;
    date: string;
    text: string;
};

export const posts: Post[] = [
    {
        id: 1,
        title: "Why I stopped using useEffect for everything",
        author: "Olena",
        date: "2026-11-02",
        text:
            "For a long time every problem in my components looked like a nail and useEffect was my "
            + "hammer. Need to filter a list? Effect. Need to count something? Effect. Then I noticed "
            + "that half of my effects did nothing but copy one piece of state into another. Removing "
            + "them made the code shorter, faster and much easier to read. The rule of thumb is simple: "
            + "if you can calculate something from props or state during render, do not store it in "
            + "state."
    },
    {
        id: 2,
        title: "Lifting state up without pain",
        author: "Taras",
        date: "2026-11-10",
        text:
            "When two siblings need the same data, move the state to their closest common parent. That "
            + "is all lifting state up means. The tricky part is not to overdo it: state that only one "
            + "component cares about should stay in that component. Otherwise you end up passing props "
            + "through five layers of components that do not care about them at all."
    },
    {
        id: 3,
        title: "Controlled vs uncontrolled components",
        author: "Olena",
        date: "2026-11-18",
        text:
            "A controlled component receives its value from the parent and reports changes through a "
            + "callback. An uncontrolled component keeps its own state. Both are fine, but mixing them is"
            + " a recipe for bugs: if a component keeps a local copy of a value and also syncs it to the "
            + "parent, sooner or later the two copies will disagree."
    },
    {
        id: 4,
        title: "A short guide to React keys",
        author: "Max",
        date: "2026-12-01",
        text:
            "Keys help React understand which items in a list changed, were added or removed. Use "
            + "stable ids from your data. Using the array index as a key works only when the list never "
            + "reorders, never filters and never gets items inserted in the middle."
    }
];
