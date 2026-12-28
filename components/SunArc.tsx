/** Reading progress as the sun crossing the sky; it sets when you finish. Pure CSS scroll timeline. */
export function SunArc() {
  return (
    <div className="sun-arc" aria-hidden="true">
      <svg viewBox="0 0 60 34">
        <path className="track" d="M4 30 A 26 26 0 0 1 56 30" />
        <path className="horizon" d="M0 31.5H60" />
        <circle className="dot" r="4.2" />
      </svg>
    </div>
  );
}
