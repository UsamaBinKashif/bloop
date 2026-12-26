import { add, update } from "bloop-toast";

// Each demo only uses the public API of the library: add and update.
function task(start: string, end: string, ms: number, type: "success" | "error" = "success") {
  const id = add(start);
  setTimeout(() => update(id, end, type), ms);
}

export const demos = [
  { label: "Success", type: "success", run: () => add("Changes saved", "success") },
  { label: "Error", type: "error", run: () => add("Could not save changes", "error") },
  { label: "Warning", type: "warning", run: () => add("Storage almost full", "warning") },
  { label: "Loading", type: "loading", run: () => task("Uploading photo…", "Photo uploaded", 2200) },
];

export function runThree() {
  task("Uploading video…", "Video uploaded", 3600);
  task("Building report…", "Report ready", 1800);
  task("Sending invite…", "Invite failed", 2700, "error");
}

// What the mascot says when you poke it.
const pokes = [
  () => add("Boing!", "success"),
  () => add("Hey, I'm buttered, not bothered.", "warning"),
  () => add("Bloop bloop.", "success"),
  () => add("Crumbs! You found me.", "warning"),
  () => add("Yeet the toast!", "success"),
  () => task("Toasting…", "Golden and crispy.", 1400),
  () => task("Finding the jam…", "Jam not found.", 1400, "error"),
];
let next = 0;

export function poke() {
  pokes[next++ % pokes.length]();
}
