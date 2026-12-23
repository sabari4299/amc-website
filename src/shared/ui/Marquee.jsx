// Endless horizontal scroller. `gap` is a CSS length, `speed` is seconds per loop.
export default function Marquee({ children, className = "", gap = "4rem", speed = 40 }) {
  return (
    <div className={`marquee ${className}`} style={{ "--gap": gap }}>
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
