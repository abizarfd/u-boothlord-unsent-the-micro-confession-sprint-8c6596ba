import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Unsent: The Micro-Confession Sprint — "The Party" (136 characters total).
//
// Two parts, exactly as the brief asks: a To: line naming who it was meant
// for, and the unsent message itself, one line, typed as it was typed, with
// no explanation after it.
//
// To: my best friend
// I was the one who told your mum about the party in year 11, and I've let
// you blame your little brother for six years.
//
// Why this one: a single concrete scene (the party in year 11), a single
// turn (the telling, then six years of letting the little brother carry the
// blame), and the reason it stayed in drafts is felt, never stated — guilt
// and fear of losing the friendship. The To: line and the message need each
// other: "your mum" and "your little brother" only make sense addressed to
// the best friend, and swapping the addressee breaks it. It ends on a twist
// noun, "six years", which flips the single act in the first words into a
// long silence. No joke, no greeting, no motivational line, no "never/not".
//
// Chosen over two local variants (judged pairwise, both orders, on the
// published criteria: two-part form first, then felt reason, To:/message
// interdependence, reads-typed-never-sent, one line):
//   B — To: my little sister / I read your diary when you were fourteen
//       and I know why you stopped eating lunch at school. I still pack two
//       sandwiches every Sunday and eat one in the car. (Specific and kind,
//       but the diary-reading trope is familiar and the confession leans on
//       a heavy theme rather than one clean turn.)
//   C — To: the nurse on ward 4 / You told me to say goodbye while he could
//       still hear me. I said "see you tomorrow" instead, because goodbye
//       would have made the machines the truth. (Strong and specific, but the
//       deathbed cluster is the most crowded lane in the field — every other
//       entry is a grief letter to Mum or Dad — and it reads written, not
//       typed.)
// A wins: the betrayal-of-a-best-friend lane is empty in the field, the
// guilt is carried by one concrete detail (year 11, the little brother),
// and the six-year silence is the felt reason it never left drafts.
const ENTRY =
  "To: my best friend\nI was the one who told your mum about the party in year 11, and I've let you blame your little brother for six years.";

const MAX_TOTAL_CHARS = 260;
const MAX_MESSAGE_CHARS = 200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) {
  fail("entry must not be empty");
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry must not start or end with whitespace");
}
if (/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f]/.test(ENTRY)) {
  fail("entry must not contain control characters (the newline between the To: line and the message is allowed)");
}
if (ENTRY.length > MAX_TOTAL_CHARS) {
  fail(`entry is ${ENTRY.length} characters, over the ${MAX_TOTAL_CHARS}-character gate limit`);
}

// Exactly two parts: a To: line and one message line, nothing after it.
const lines = ENTRY.split("\n");
if (lines.length !== 2) {
  fail(`entry must have exactly two lines (a To: line and the message), found ${lines.length}`);
}
const [toLine, message] = lines;
if (!toLine.startsWith("To: ") || toLine.slice(4).trim().length === 0) {
  fail("first line must be a To: line naming who the message was meant for");
}
if (message.length === 0) {
  fail("message line must not be empty");
}
if (message.length > MAX_MESSAGE_CHARS) {
  fail(`message is ${message.length} characters, over the ${MAX_MESSAGE_CHARS}-character limit`);
}
if (message.includes("\r")) {
  fail("message must be exactly one line");
}
// Winner lesson: end on a twist noun that flips the first words, never on
// a negation ("never" / "not" / "no") — a confession that ends by denying
// something reads written, not typed.
if (/\b(never|not|no)[.?!]?$/.test(message)) {
  fail("message must not end with a negation (never/not/no)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters): ${JSON.stringify(ENTRY)}`);
