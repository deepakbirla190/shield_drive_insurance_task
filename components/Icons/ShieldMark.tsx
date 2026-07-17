function ShieldMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path
        d="M24 4l16 6v11c0 10.5-6.8 18.6-16 21-9.2-2.4-16-10.5-16-21V10l16-6z"
        fill="#FFB020"
      />
      <path
        d="M24 8.5l12 4.5v8.3c0 8.2-5.2 14.5-12 16.4-6.8-1.9-12-8.2-12-16.4V13l12-4.5z"
        fill="#0B1E33"
      />
      <path
        d="M17 24l5 5 9-10"
        stroke="#FFB020"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export default ShieldMark