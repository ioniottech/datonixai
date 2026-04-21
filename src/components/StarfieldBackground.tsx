import { useEffect, useRef } from "react";

const StarfieldBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const stars: { x: number; y: number; z: number; size: number }[] = [];
    const STAR_COUNT = 200;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 2,
        size: Math.random() * 1.5 + 0.5,
      });
    }

    const connections: { from: number; to: number; opacity: number }[] = [];
    for (let i = 0; i < 30; i++) {
      const from = Math.floor(Math.random() * STAR_COUNT);
      let to = Math.floor(Math.random() * STAR_COUNT);
      while (to === from) to = Math.floor(Math.random() * STAR_COUNT);
      connections.push({ from, to, opacity: Math.random() * 0.15 + 0.02 });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.y -= star.z * 0.15;
        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width;
        }
        const flicker = 0.5 + Math.sin(Date.now() * 0.003 + star.x) * 0.5;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(153, 41, 234, ${0.15 * flicker})`;
        ctx.fill();
      });

      connections.forEach(({ from, to, opacity }) => {
        const a = stars[from];
        const b = stars[to];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 200) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(153, 41, 234, ${opacity * (1 - dist / 200)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ opacity: 0.1, zIndex: 0 }}
    />
  );
};

export default StarfieldBackground;
