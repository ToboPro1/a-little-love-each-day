const PIECES = Array.from({ length: 28 }, (_, i) => ({
  dx: `${((i * 37) % 60) - 30}vw`,
  left: `${(i * 53) % 100}%`,
  delay: `${(i % 7) * 0.08}s`,
  char: ["♥", "✦", "❄", "♥"][i % 4],
  color: ["text-primary", "text-accent", "text-primary-glow", "text-secondary-foreground"][i % 4],
}));

export function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0">
      {PIECES.map((p, i) => (
        <span
          key={i}
          className={`absolute top-0 text-xl ${p.color}`}
          style={{ left: p.left, ["--dx" as string]: p.dx, animation: `confetti-fall 2.4s ease-out ${p.delay} both` }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}
