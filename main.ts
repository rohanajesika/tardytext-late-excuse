import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const listing = [
  "TardyText — boss-ready late excuses in 10 seconds.",
  "• Pick your delay, tap once, send a calm text with your ETA",
  "• Today's excuse: 'Sorry, my houseplants unionised and picketed the front door.'",
  "• Fresh excuses daily — no cringe, no panic, no goose alibis",
  "Download TardyText and arrive legendary. ★★★★★ from the chronically late",
].join("\n");

function validate(text: string): void {
  if (text.length < 1 || text.length > 500) {
    throw new Error(`listing must be 1-500 characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("listing must not be blank or padded");
  }
  if (!text.includes("Download")) {
    throw new Error("listing must contain the word Download");
  }
  for (const line of text.split("\n")) {
    if (line.length === 0 || line !== line.trimEnd()) {
      throw new Error("every listing line must be non-empty, no trailing space");
    }
  }
}

validate(listing);

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, listing, "utf8");
console.log(`wrote ${listing.length} characters to ${outPath}`);
