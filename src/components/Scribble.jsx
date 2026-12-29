// Hand-drawn squiggle that draws itself under section headings as they scroll into view.
export default function Scribble({ dark = false }) {
  return (
    <svg className="scrib" aria-hidden="true" width="190" height="22" viewBox="0 0 190 22">
      <path
        d="M3 14 C 30 4, 52 20, 80 10 S 130 4, 186 12"
        fill="none"
        stroke={dark ? 'var(--accent-on-dark)' : 'var(--accent-ink)'}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="400"
        strokeDashoffset="0"
      />
    </svg>
  );
}
