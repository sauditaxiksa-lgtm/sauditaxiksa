export function Stars({ n, label, size = 20 }: { n: number; label: string; size?: number }) {
  return (
    <span role="img" aria-label={label} className="inline-flex gap-0.5 text-brand">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(n) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.8l2.85 5.9 6.45.9-4.7 4.5 1.15 6.45L12 17.45l-5.75 3.1L7.4 14.1 2.7 9.6l6.45-.9z" />
        </svg>
      ))}
    </span>
  );
}
