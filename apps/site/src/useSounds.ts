import { useEffect } from "react";
import { play, type Sound } from "./sound";

export function useSounds() {
  useEffect(() => {
    // Every button, link and question bloops.
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest("button, a, summary")) play("click");
    };
    document.addEventListener("click", onClick);

    // A toast that appears, or changes type, plays the sound of its type.
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        const nodes = record.type === "attributes" ? [record.target] : [...record.addedNodes];
        for (const node of nodes) {
          if (node instanceof HTMLLIElement && node.dataset.type) play(node.dataset.type as Sound);
        }
      }
    });
    observer.observe(document.querySelector(".toasts")!, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-type"],
    });

    return () => {
      document.removeEventListener("click", onClick);
      observer.disconnect();
    };
  }, []);
}
