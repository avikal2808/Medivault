'use client';

import React, { useRef, useEffect, useCallback } from 'react';

const Snowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = useCallback((ctx: CanvasRenderingContext2D, snowflakes: any[]) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.fillStyle = 'white';
    ctx.beginPath();
    for (const snowflake of snowflakes) {
      ctx.moveTo(snowflake.x, snowflake.y);
      ctx.arc(snowflake.x, snowflake.y, snowflake.size, 0, Math.PI * 2);
    }
    ctx.fill();
  }, []);

  const update = useCallback((canvas: HTMLCanvasElement, snowflakes: any[]) => {
    for (const snowflake of snowflakes) {
      snowflake.y += snowflake.speed;
      if (snowflake.y > canvas.height) {
        snowflake.y = -5;
        snowflake.x = Math.random() * canvas.width;
      }
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let snowflakes: any[] = [];
    
    const CANVAS_HEIGHT_RATIO = 0.5;

    const setup = () => {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = window.innerHeight * CANVAS_HEIGHT_RATIO * dpr;

        const SNOWFLAKE_AMOUNT = window.innerWidth < 768 ? 25 : 50;
        const SNOWFLAKE_SIZE = { min: 1 * dpr, max: 4 * dpr };
        const SNOWFLAKE_SPEED = { min: 0.2 * dpr, max: 1.2 * dpr };

        snowflakes = Array.from({ length: SNOWFLAKE_AMOUNT }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * (SNOWFLAKE_SIZE.max - SNOWFLAKE_SIZE.min) + SNOWFLAKE_SIZE.min,
            speed: Math.random() * (SNOWFLAKE_SPEED.max - SNOWFLAKE_SPEED.min) + SNOWFLAKE_SPEED.min,
        }));
    };
    
    const loop = () => {
        update(canvas, snowflakes);
        draw(ctx, snowflakes);
        animationFrameId = requestAnimationFrame(loop);
    };
    
    const handleResize = () => {
        cancelAnimationFrame(animationFrameId);
        setup();
        loop();
    };

    const handleVisibilityChange = () => {
        if (document.hidden) {
            cancelAnimationFrame(animationFrameId);
        } else {
            loop();
        }
    };

    setup();
    loop();

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, [draw, update]);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none" />;
};

export default Snowfall;
