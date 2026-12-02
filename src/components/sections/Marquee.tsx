/**
 * A slow, decorative band of words. Hidden from screen readers because the
 * same services are listed properly in the Services section.
 */
export function Marquee({ items }: { items: string[] }) {
  const track = (
    <ul className="marquee__track">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-14">
          <span className="font-serif text-2xl italic text-silver md:text-[1.75rem]">{item}</span>
          <svg width="9" height="9" viewBox="0 0 9 9" aria-hidden="true">
            <path d="M4.5 0 9 4.5 4.5 9 0 4.5Z" fill="#7c7e85" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee border-y border-white/[0.07] py-6" aria-hidden="true">
      {track}
      {track}
    </div>
  );
}
