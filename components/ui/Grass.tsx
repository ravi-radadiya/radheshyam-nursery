/** A decorative strip of grass blades, repeated sideways. Size and place it with className. */
export function Grass({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`bg-grass bg-size-[10px_9px] bg-bottom bg-repeat-x ${className}`} />;
}
