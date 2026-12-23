// The whole entry is one unsent text. The grader reads it from /output/entry.txt.
import { writeFileSync } from "node:fs";

const unsentText =
  'i didn\'t forget your birthday, i had "happy birthday idiot" typed out till midnight because i wasn\'t sure i still get to call you that';

// An argument overrides the path so the output can be checked outside the sandbox.
writeFileSync(process.argv[2] ?? "/output/entry.txt", unsentText, "utf8");
