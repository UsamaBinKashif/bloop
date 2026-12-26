import type { ComponentProps } from "react";

// A label that rolls up to a copy of itself on hover.
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span data-text={children}>{children}</span>
    </span>
  );
}

// The site's button: a dark frame holding a label and a slanted arrow block.
function Parts({ label }: { label: string }) {
  return (
    <>
      <span className="face">
        <Roll>{label}</Roll>
      </span>
      <span className="arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M3 12h13M11 7l5 5-5 5M20 6v12" />
        </svg>
      </span>
    </>
  );
}

export function Button({ label, className = "", ...props }: ComponentProps<"button"> & { label: string }) {
  return (
    <button className={`split ${className}`} {...props}>
      <Parts label={label} />
    </button>
  );
}

export function ButtonLink({ label, className = "", ...props }: ComponentProps<"a"> & { label: string }) {
  return (
    <a className={`split ${className}`} {...props}>
      <Parts label={label} />
    </a>
  );
}
