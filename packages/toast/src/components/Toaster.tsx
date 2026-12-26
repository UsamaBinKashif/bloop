import { useSyncExternalStore } from "react";
import { subscribe, getToasts, dismiss } from "../store";

export function Toaster() {
  // subscribe: tells React when to redraw
  // getToasts: tells React what to show (the third one is used in server rendering)
  const toasts = useSyncExternalStore(subscribe, getToasts, getToasts);

  return (
    <ul>
      {toasts.map((toast) => (
        <li key={toast.id} data-type={toast.type}>
          {toast.message}
          <button onClick={() => dismiss(toast.id)} aria-label="Close">×</button>
        </li>
      ))}
    </ul>
  );
}
