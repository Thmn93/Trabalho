import { useEffect, useRef } from 'react';

export default function DigitalRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Caracteres para simular chuva digital
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');
    
    // Array de colunas com altura e velocidade aleatória
    const columns = Math.floor(canvas.width / 20);
    const drops = [];
    
    for (let i = 0; i < columns; i++) {
      drops[i] = {
        y: Math.random() * canvas.height,
        speed: Math.random() * 0.5 + 0.5,
        opacity: Math.random() * 0.3 + 0.2,
      };
    }

    const draw = () => {
      // Fade effect - deixa rastro suave
      ctx.fillStyle = 'rgba(10, 14, 39, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Verde neon
      ctx.fillStyle = '#00ff41';
      ctx.font = '16px "JetBrains Mono", monospace';
      ctx.globalAlpha = 0.6;

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.globalAlpha = drops[i].opacity;
        ctx.fillText(text, i * 20, drops[i].y);

        drops[i].y += drops[i].speed;

        // Reset position quando sai da tela
        if (drops[i].y > canvas.height) {
          drops[i].y = 0;
          drops[i].opacity = Math.random() * 0.3 + 0.2;
          drops[i].speed = Math.random() * 0.5 + 0.5;
        }
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    };

    draw();

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        opacity: 0.15,
        zIndex: 0,
      }}
    />
  );
}
