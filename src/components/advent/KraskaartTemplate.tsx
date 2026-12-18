import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Kraskaart } from "@/content/types";
import { Title } from "./Shell";
import { Confetti } from "./Confetti";
import { erasedFraction } from "./scratch";

export function KraskaartTemplate({ inhoud }: { inhoud: Kraskaart }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) return;
    const tokens = getComputedStyle(canvas);
    context.globalCompositeOperation = "source-over";
    context.fillStyle = tokens.getPropertyValue("--secondary").trim();
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = tokens.getPropertyValue("--primary-glow").trim();
    context.font = "20px serif";
    context.textAlign = "center";
    for (let y = 25; y < canvas.height; y += 40) {
      for (let x = 20; x < canvas.width; x += 40) {
        context.fillText("♥", x + (y % 80 === 25 ? 0 : 16), y);
      }
    }
  }, [round]);

  function scratch(event: PointerEvent<HTMLCanvasElement>, start = false) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || open || (!start && !lastPoint.current)) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const point = {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
    };
    if (start) canvas.setPointerCapture(event.pointerId);
    const previous = start ? point : lastPoint.current ?? point;
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 38;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    context.beginPath();
    context.arc(point.x, point.y, 19, 0, Math.PI * 2);
    context.fill();
    lastPoint.current = point;
    setStarted(true);
  }

  function finish() {
    lastPoint.current = null;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || open) return;
    if (erasedFraction(context.getImageData(0, 0, canvas.width, canvas.height).data) >= 0.45) {
      setOpen(true);
    }
  }

  return (
    <div className="space-y-6 text-center">
      <Title>{inhoud.titel}</Title>
      <p className="text-muted-foreground">{inhoud.intro}</p>
      {open && <Confetti />}
      <section className="overflow-hidden rounded-2xl border border-accent bg-paper shadow-card">
        <div className="flex items-center justify-between border-b border-accent px-5 py-3 text-primary">
          <Sparkles className="size-4" aria-hidden />
          <span className="font-script text-2xl">Een gelukje voor jou</span>
          <Heart className="size-4" aria-hidden />
        </div>
        <div className="p-4">
          <div className="relative isolate min-h-72 overflow-hidden rounded-xl bg-card">
            <div aria-hidden={!open} className="flex min-h-72 flex-col items-center justify-center px-5 py-6">
              <span className="mb-3 text-5xl">{inhoud.verrassing.emoji}</span>
              <h2 className="mb-3 text-2xl font-semibold">{inhoud.verrassing.titel}</h2>
              <p className="leading-relaxed text-foreground/85">{inhoud.verrassing.beschrijving}</p>
            </div>
            {!open && <>
              <canvas
                ref={canvasRef}
                width={320}
                height={320}
                aria-label="Kraskaart"
                className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
                onPointerDown={(event) => scratch(event, true)}
                onPointerMove={(event) => scratch(event)}
                onPointerUp={finish}
                onPointerCancel={finish}
                onLostPointerCapture={finish}
              />
              {!started && <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-secondary-foreground">
                <Heart className="size-10 fill-secondary stroke-secondary-foreground" />
                <p className="font-script text-3xl">Kras mij open</p>
              </div>}
            </>}
          </div>
        </div>
        <p role="status" className="px-4 pb-4 font-script text-2xl text-primary">{open ? "Helemaal voor jou ♥" : "Met liefde ingepakt"}</p>
      </section>
      <Button variant="ghost" onClick={() => {
        if (!open) { lastPoint.current = null; setOpen(true); return; }
        lastPoint.current = null;
        setOpen(false);
        setStarted(false);
        setRound((value) => value + 1);
      }}>
        {open ? <RotateCcw aria-hidden /> : <Sparkles aria-hidden />}
        {open ? "Opnieuw krassen" : "Onthul zonder krassen"}
      </Button>
    </div>
  );
}