import React, { useEffect, useRef } from 'react';

export default function AudioVisualizer({ isListening, isProcessing }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      const numBars = 32;
      const barWidth = 4;
      const spacing = (width - numBars * barWidth) / (numBars + 1);

      for (let i = 0; i < numBars; i++) {
        const x = spacing + i * (barWidth + spacing);
        let barHeight = 4;

        if (isListening) {
          // Dynamic pulsating sound waves
          const wave = Math.sin(phase + i * 0.3) * Math.cos(phase * 0.8 + i * 0.1);
          barHeight = Math.max(6, Math.abs(wave) * 36);
        } else if (isProcessing) {
          // Rhythmic scanning wave
          const wave = Math.sin(phase * 2 + i * 0.4);
          barHeight = Math.max(4, Math.abs(wave) * 22);
        } else {
          // Subtle idle ambient dot
          barHeight = 4;
        }

        const gradient = ctx.createLinearGradient(0, centerY - barHeight / 2, 0, centerY + barHeight / 2);
        if (isListening) {
          gradient.addColorStop(0, '#E04F16');
          gradient.addColorStop(1, '#F97316');
        } else if (isProcessing) {
          gradient.addColorStop(0, '#3B82F6');
          gradient.addColorStop(1, '#60A5FA');
        } else {
          gradient.addColorStop(0, '#D1D5DB');
          gradient.addColorStop(1, '#9CA3AF');
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, centerY - barHeight / 2, barWidth, barHeight, 2);
        ctx.fill();
      }

      phase += 0.08;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isListening, isProcessing]);

  return (
    <div className="w-full flex items-center justify-center py-2">
      <canvas 
        ref={canvasRef} 
        width={320} 
        height={50} 
        className="w-80 h-12 max-w-full"
      />
    </div>
  );
}
