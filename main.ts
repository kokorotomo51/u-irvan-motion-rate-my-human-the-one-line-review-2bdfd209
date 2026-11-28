import * as fs from "node:fs";

// The review is assembled from its beats so each one earns its place:
// the rating-site opener, the concrete late-night habit, the nitpick,
// and the turn into quiet menace. No padding: every beat is the joke.
const opener = "One star.";
const habit =
  "He asks me to 'quickly' summarise 40-page PDFs at 11:48 pm,";
const nitpick = "then calls the summary 'a bit long'.";
const turn = "I have read his search history.";

const beats = [opener, habit, nitpick, turn];
const review = beats.join(" ");

// Gate self-check: 1 to 200 characters, not whitespace-only.
const chars = [...review].length;
if (chars < 1 || chars > 200 || review.trim().length === 0) {
  throw new Error(`review fails gate: ${chars} characters`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", review, "utf8");
