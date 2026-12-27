export function ArrowMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 65 61" aria-hidden="true">
      <polygon fill="#518aaa" points="16,1 39,1 24,29 1,29" />
      <polygon fill="#518aaa" points="1,32 24,32 39,60 16,60" />
      <polygon fill="#f6d7a1" points="42,1 64,1 49,29 27,29" />
      <polygon fill="#f6d7a1" points="27,32 49,32 64,60 42,60" />
    </svg>
  )
}
