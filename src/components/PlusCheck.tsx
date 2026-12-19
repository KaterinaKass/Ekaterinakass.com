/** Плюс, который при выборе сменяется галочкой. Толщина и скругления — как у стрелок слайдера. */
export function PlusCheck({ on, className = "size-4" }: { on: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <path d={on ? "M3 8.5l3.25 3.25L13 5" : "M8 3v10M3 8h10"} />
    </svg>
  );
}
