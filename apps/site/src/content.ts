export const features = [
  {
    title: "One toast per task",
    text: "Every call to add() returns its own id. Update or dismiss one toast without touching the others.",
  },
  {
    title: "Updates in place",
    text: "A loading toast becomes success or error where it already sits. No duplicate appears.",
  },
  {
    title: "Errors stay visible",
    text: "Success and warning close after four seconds. Loading and error stay until updated or closed.",
  },
  {
    title: "No runtime dependencies",
    text: "React 18 or newer is the only requirement. The library is written in TypeScript.",
  },
];

export const faqs = [
  {
    q: "How do I show a toast?",
    a: 'Render <Toaster /> once. Then call add("Saved", "success") from anywhere.',
  },
  {
    q: "How do I turn loading into success?",
    a: "add() returns an id. Pass it to update() with the new message and type.",
  },
  {
    q: "Why did my toast not close by itself?",
    a: "Loading and error toasts stay on screen. Update them or press the close button.",
  },
  {
    q: "Which type is the default?",
    a: "loading. Pass a second argument to add() for any other type.",
  },
  {
    q: "Is it on npm?",
    a: "Not yet. The library is still being built.",
  },
];

export const usage = `import { Toaster, add, update } from "bloop-toast";

function upload() {
  const id = add("Uploading…");
  send().then(
    () => update(id, "Uploaded", "success"),
    () => update(id, "Upload failed", "error"),
  );
}

export function App() {
  return (
    <>
      <button onClick={upload}>Upload</button>
      <Toaster />
    </>
  );
}`;
