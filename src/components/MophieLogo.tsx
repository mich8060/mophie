type MophieLogoProps = {
  className?: string
}

/** Wordmark placeholder — swap asset for official logo if needed. */
export function MophieLogo({ className = 'h-7 w-auto text-white' }: MophieLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 150 22"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <text
        fill="currentColor"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontSize="18"
        x="0"
        y="17"
      >
        <tspan fontWeight="600" letterSpacing="-0.04em">
          mophie
        </tspan>
        <tspan fontWeight="200" letterSpacing="-0.02em">
          {' '}
          refresh
        </tspan>
      </text>
    </svg>
  )
}
