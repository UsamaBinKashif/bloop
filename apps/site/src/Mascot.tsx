// Original bloop mascot: a slice of toast. The pupils follow the pointer (see useAnimations).
export function Mascot({ className = "" }: { className?: string }) {
  return (
    <svg className={`mascot ${className}`} viewBox="0 0 220 220" aria-hidden="true">
      <path
        d="M110 18C58 18 22 42 22 76c0 18 10 28 18 34v70c0 13 9 22 22 22h96c13 0 22-9 22-22v-70c8-6 18-16 18-34 0-34-36-58-88-58z"
        fill="#fff"
        stroke="#1a1410"
        strokeWidth="7"
      />
      <circle cx="82" cy="108" r="19" fill="#fff" stroke="#1a1410" strokeWidth="5" />
      <circle cx="138" cy="108" r="19" fill="#fff" stroke="#1a1410" strokeWidth="5" />
      <circle className="pupil" cx="82" cy="108" r="8" fill="#1a1410" />
      <circle className="pupil" cx="138" cy="108" r="8" fill="#1a1410" />
      <path d="M84 147q26 26 52 0" fill="none" stroke="#1a1410" strokeWidth="7" strokeLinecap="round" />
      <circle cx="60" cy="140" r="10" fill="#f25c05" opacity=".55" />
      <circle cx="160" cy="140" r="10" fill="#f25c05" opacity=".55" />
    </svg>
  );
}
