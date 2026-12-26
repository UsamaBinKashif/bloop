type Listener = () => void;

type Toast = {
  id: string,
  message: string,
  type: "loading" | "success" | "error" | "warning"
}


let toasts: Array<Toast> = []
let count = 0;
const listeners = new Set<Listener>();

function emit(): void {
  for (const listener of listeners) {
    listener()
  }
}

// One pending close timer per toast id.
const timers = new Map<string, ReturnType<typeof setTimeout>>();

function startTimer(id: string, type: Toast["type"]): void {
  clearTimeout(timers.get(id));   // cancel the old timer, if there is one
  if (type === "loading" || type === "error") return;   // these stay on screen
  timers.set(id, setTimeout(() => dismiss(id), 4000));
}

export function add(message: string, type: Toast["type"] = "loading"): string {
  count++;
  const id = String(count);
  const toast: Toast = { id, message, type };
  toasts = [...toasts, toast];
  startTimer(id, type);
  emit();
  return id;
}

export function update(id: string, message: string, type: Toast["type"]): void {
  toasts = toasts.map((toast) => {
    if (toast.id !== id) return toast;
    return { ...toast, message, type };
  });
  startTimer(id, type);
  emit();
}

export function dismiss(id: string): void {
  toasts = toasts.filter((toast) => toast.id !== id);
  emit();
}

export function getToasts(): Array<Toast> {
  return toasts;
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);        // join the list now

  return () => {
    listeners.delete(listener);   // leave the list later
  };
}