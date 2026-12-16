import { useEffect, useRef } from "react";

export function WaterAtmosphere({ density = 34 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    const styles = getComputedStyle(document.documentElement);
    const aqua = styles.getPropertyValue("--aqua").trim();
    const highlight = styles.getPropertyValue("--on-dark").trim();
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    const count = window.innerWidth < 768 ? Math.round(density * 0.45) : density;
    const particles = Array.from({ length: count }, (_, index) => ({
      x: ((index * 47) % 101) / 101,
      y: ((index * 73) % 97) / 97,
      radius: 0.5 + ((index * 13) % 8) / 5,
      speed: 0.00008 + ((index * 7) % 9) * 0.000012,
      drift: ((index % 5) - 2) * 0.00003,
      alpha: 0.12 + (index % 6) * 0.055,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      if (!visible && !reduced) { animationFrame = requestAnimationFrame(draw); return; }
      context.clearRect(0, 0, width, height);
      for (const particle of particles) {
        if (!reduced) {
          particle.y -= particle.speed * 16;
          particle.x += particle.drift * 16;
          if (particle.y < -0.03) particle.y = 1.03;
          if (particle.x < 0) particle.x = 1;
          if (particle.x > 1) particle.x = 0;
        }
        const x = particle.x * width;
        const y = particle.y * height;
        const glow = context.createRadialGradient(x, y, 0, x, y, particle.radius * 3);
        glow.addColorStop(0, `color-mix(in oklab, ${highlight} ${particle.alpha * 100}%, transparent)`);
        glow.addColorStop(0.45, `color-mix(in oklab, ${aqua} ${particle.alpha * 50}%, transparent)`);
        glow.addColorStop(1, "transparent");
        context.fillStyle = glow;
        context.beginPath();
        context.arc(x, y, particle.radius * 3, 0, Math.PI * 2);
        context.fill();
      }

      if (!reduced) animationFrame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; });
    visibility.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
      visibility.disconnect();
    };
  }, [density]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true" />;
}
