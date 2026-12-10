import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { FloatingHearts } from "./FloatingHearts";

export function DayShell({ dag, label, children }: { dag: number; label: string; children: ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <FloatingHearts />
      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-12 pt-6">
        <header className="mb-6 flex items-center justify-between">
          <Link to="/" className="rounded-full bg-card/80 px-4 py-2 text-sm font-semibold text-secondary-foreground shadow-card backdrop-blur-sm transition active:scale-95">
            ← Kalender
          </Link>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground">{label}</span>
        </header>
        <div className="mb-6 animate-fade-rise text-center">
          <p className="font-script text-2xl text-primary">december</p>
          <p className="font-display text-7xl font-semibold leading-none text-foreground">{dag}</p>
        </div>
        <div className="flex-1">{children}</div>
      </main>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl bg-card p-6 shadow-card ${className}`}>{children}</section>;
}

export function Title({ children }: { children: ReactNode }) {
  return <h1 className="mb-4 text-center text-3xl font-semibold leading-tight text-balance">{children}</h1>;
}
