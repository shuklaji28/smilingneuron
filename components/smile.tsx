export function Smile({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="45" />
      <ellipse cx="36" cy="39" rx="4" ry="8" fill="currentColor" stroke="none" />
      <ellipse cx="64" cy="39" rx="4" ry="8" fill="currentColor" stroke="none" />
      <path d="M25 58c7 22 43 22 50 0" />
    </svg>
  )
}
