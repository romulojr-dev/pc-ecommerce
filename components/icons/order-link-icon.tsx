// A receipt with a link badge (drawn for PC Silicon): guest checkout, where
// the order's private link stands in for an account. Black parts are
// currentColor, white parts the background color, like the other trust icons.
export function OrderLinkIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12 6.5h30a3 3 0 0 1 3 3v47l-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4v-47a3 3 0 0 1 3-3Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        className="fill-background"
      />
      <path
        d="M17.5 18h18M17.5 26h18M17.5 34h10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="46" cy="44" r="14" fill="currentColor" />
      <path
        d="M43 47.5l-1.6 1.6a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0M49 40.5l1.6-1.6a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0M42.5 48.5l7-7"
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-background"
      />
    </svg>
  )
}
