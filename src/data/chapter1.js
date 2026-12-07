import parseChapter from "./parseChapter";
import text from "./chapter1.txt?raw";

// The story itself lives in chapter1.txt. Edit that file, not this one.
export default parseChapter(text, { title: "The Man in Black", label: "Chapter 1" });
