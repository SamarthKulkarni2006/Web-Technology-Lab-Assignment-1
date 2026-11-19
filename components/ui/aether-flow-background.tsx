import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  light: boolean;
};

/** A subtle, monochrome particle network used behind each portfolio page. */
export function AetherFlowBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const pointer = { x: -1000, y: -1000 };
    const connectionDistance = 165;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(190, Math.max(45, Math.floor((width * height) / 10500)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.72,
        vy: (Math.random() - 0.5) * 0.72,
        radius: 1.8 + Math.random() * 2,
        light: Math.random() > 0.78,
      }));
    };

    const movePointer = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (reducedMotion) draw();
    };
    const clearPointer = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      if (pointer.x > 0 && pointer.y > 0) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 150);
        glow.addColorStop(0, "rgba(255, 255, 255, 0.48)");
        glow.addColorStop(0.35, "rgba(155, 155, 155, 0.18)");
        glow.addColorStop(1, "rgba(155, 155, 155, 0)");
        context.fillStyle = glow;
        context.beginPath();
        context.arc(pointer.x, pointer.y, 150, 0, Math.PI * 2);
        context.fill();

        const pulse = 17 + Math.sin(performance.now() / 180) * 3;
        context.beginPath();
        context.arc(pointer.x, pointer.y, pulse, 0, Math.PI * 2);
        context.strokeStyle = "rgba(75, 75, 75, 0.58)";
        context.lineWidth = 1.2;
        context.stroke();
      }

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        const dxPointer = particle.x - pointer.x;
        const dyPointer = particle.y - pointer.y;
        const pointerDistance = Math.hypot(dxPointer, dyPointer);

        if (pointerDistance > 0 && pointerDistance < 125) {
          const push = ((125 - pointerDistance) / 125) * 0.025;
          particle.vx += (dxPointer / pointerDistance) * push;
          particle.vy += (dyPointer / pointerDistance) * push;
        }

        particle.vx = Math.max(-0.42, Math.min(0.42, particle.vx * 0.995));
        particle.vy = Math.max(-0.42, Math.min(0.42, particle.vy * 0.995));
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        particle.x = Math.max(0, Math.min(width, particle.x));
        particle.y = Math.max(0, Math.min(height, particle.y));

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.light ? "rgba(255, 255, 255, 0.96)" : "rgba(90, 90, 90, 0.76)";
        context.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= connectionDistance) continue;

          const opacity = (1 - distance / connectionDistance) * 0.58;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(112, 112, 112, ${opacity})`;
          context.lineWidth = 0.8;
          context.stroke();
        }
      }

      if (!reducedMotion) frameId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", movePointer, { passive: true });
    window.addEventListener("pointerleave", clearPointer);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("pointerleave", clearPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="aether-flow-background" aria-hidden="true" />;
}
