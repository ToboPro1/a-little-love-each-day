const HEARTS = [
  { left: "8%", delay: "0s", dur: "14s", size: "1rem" },
  { left: "22%", delay: "5s", dur: "18s", size: "0.8rem" },
  { left: "41%", delay: "2s", dur: "16s", size: "1.2rem" },
  { left: "63%", delay: "8s", dur: "15s", size: "0.9rem" },
  { left: "80%", delay: "3s", dur: "19s", size: "1.1rem" },
  { left: "92%", delay: "11s", dur: "17s", size: "0.7rem" },
];

export function FloatingHearts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {HEARTS.map((h, i) => (
        <span
          key={i}
          className="absolute bottom-0 text-primary/30"
          style={{ left: h.left, fontSize: h.size, animation: `float-up ${h.dur} linear ${h.delay} infinite` }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
