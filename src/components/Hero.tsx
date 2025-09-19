"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz{}[]()+-*/_=<>|&$#@!?';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array.from({ length: columns }, () => Math.random() * -100);

    let lastTime = 0;
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;
    let raf = 0;

    const draw = (time: number) => {
      if (time - lastTime < frameInterval) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastTime = time;

      ctx.fillStyle = "rgba(0,0,0,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff41";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        if (Math.random() > 0.98) {
          ctx.shadowColor = "#00ff41";
          ctx.shadowBlur = 10;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillText(ch, x, y);

        if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-background flex items-center justify-center overflow-hidden" role="banner">
      <MatrixRain />

      {/* Enhanced gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background/90" />

      {/* Centered content container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Main headline - properly centered and aligned */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-display font-bold text-foreground leading-none tracking-tight">
              Business at{" "}
              <span className="text-matrix-500 block sm:inline">
                Machine Speed
              </span>
            </h1>

            <p className="text-2xl sm:text-3xl lg:text-4xl font-display font-medium text-foreground/90 leading-tight">
              Human Intelligence
            </p>
          </div>

          {/* Description paragraph */}
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-xl sm:text-2xl font-body text-foreground/85 leading-relaxed">
              AI agents that handle complex conversations. Workflow automation that never sleeps.
              Codegen-first applications. Data engines that turn information into decisions.
            </p>

            <p className="text-lg sm:text-xl font-body text-matrix-400 font-medium">
              Zero upfront. Share the upside. Built in weeks, not months.
            </p>
          </div>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              href="/agents"
              className="inline-flex items-center px-6 py-4 rounded-lg bg-matrix-500 hover:bg-matrix-400 text-black font-semibold text-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-matrix-500 focus:ring-offset-2 focus:ring-offset-background"
            >
              See the Agents →
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-4 rounded-lg border-2 border-matrix-500/60 text-foreground hover:bg-matrix-500/10 hover:border-matrix-500 font-semibold text-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-matrix-500 focus:ring-offset-2 focus:ring-offset-background"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
