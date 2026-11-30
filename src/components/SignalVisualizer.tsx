import React, { useEffect, useRef } from 'react';

interface SignalVisualizerProps {
  signalStrength: number; // 0 to 1
  isRecovered: boolean;
}

export const SignalVisualizer: React.FC<SignalVisualizerProps> = ({
  signalStrength,
  isRecovered,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animFrameId = 0;
    let phase = 0;

    const drawFrame = (isStaticSnapshot: boolean) => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const width = rect.width;
      const height = rect.height;
      const midY = height / 2;

      // Clear CRT screen
      ctx.fillStyle = '#0e0709';
      ctx.fillRect(0, 0, width, height);

      // Subtle oscilloscope graticule grid
      ctx.strokeStyle = 'rgba(241, 230, 214, 0.06)';
      ctx.lineWidth = 1;
      const cols = 8;
      const rows = 4;
      for (let i = 1; i < cols; i += 1) {
        const x = (width / cols) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let j = 1; j < rows; j += 1) {
        const y = (height / rows) * j;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw waveform
      ctx.beginPath();
      ctx.lineWidth = isRecovered ? 2 : 1.5;
      ctx.strokeStyle = isRecovered
        ? '#9dff7a'
        : signalStrength > 0.65
          ? '#d6e39b'
          : '#ff5c61';

      const noiseAmp = isRecovered ? 0.5 : (1 - signalStrength) * 17 + 1.5;
      const carrierAmp = isRecovered ? height * 0.28 : signalStrength * (height * 0.24) + 2;
      const carrierFreq = isRecovered ? 0.045 : 0.03 + signalStrength * 0.015;

      for (let x = 0; x <= width; x += 2) {
        const deterministicSeed = Math.sin(x * 0.37 + phase * 3.1) * Math.cos(x * 0.19 - phase * 1.9);
        const jitter = isStaticSnapshot
          ? deterministicSeed * noiseAmp
          : (Math.random() - 0.5) * 2 * noiseAmp;

        const carrier =
          Math.sin(x * carrierFreq + phase) * carrierAmp +
          (isRecovered ? Math.sin(x * carrierFreq * 2 + phase * 1.5) * 3 : 0);

        const y = midY + carrier + jitter;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      ctx.restore();

      if (!isStaticSnapshot && !prefersReducedMotion) {
        phase += isRecovered ? 0.065 : 0.14;
        animFrameId = window.requestAnimationFrame(() => drawFrame(false));
      }
    };

    drawFrame(prefersReducedMotion);

    return () => {
      if (animFrameId) {
        window.cancelAnimationFrame(animFrameId);
      }
    };
  }, [signalStrength, isRecovered]);

  // Signal VU meter needle angle: -52deg (weak) to +52deg (100% locked)
  const meterAngle = -52 + signalStrength * 104;
  const signalPct = Math.round(signalStrength * 100);
  const dbValue = (-24 + signalStrength * 27).toFixed(1);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
      {/* CRT Oscilloscope Waveform */}
      <div className="instrument-recess relative overflow-hidden rounded-sm p-2 sm:col-span-8">
        <div className="mb-1.5 flex items-center justify-between font-mono-tech text-[10px] tracking-wider text-[#b9a99c] uppercase">
          <span>CARRIER OSCILLOSCOPE</span>
          <span className={isRecovered ? 'text-[#9dff7a]' : 'text-[#ff5c61]'}>
            {isRecovered ? 'WAVEFORM COHERENT' : 'NOISE FLOOR HIGH'}
          </span>
        </div>
        <div className="relative h-24 w-full overflow-hidden border border-[rgba(241,230,214,0.14)] bg-[#0e0709]">
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            aria-hidden="true"
          />
          <div className="crt-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
        </div>
      </div>

      {/* Analog Signal Strength VU Meter */}
      <div className="instrument-recess flex flex-col justify-between rounded-sm p-2.5 sm:col-span-4">
        <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-wider text-[#b9a99c] uppercase">
          <span>SIGNAL VU</span>
          <span className="text-[#f1e6d6]">{signalPct}%</span>
        </div>

        <div className="relative my-1 flex flex-col items-center">
          <svg
            viewBox="0 0 160 88"
            className="h-20 w-full max-w-[160px]"
            aria-hidden="true"
          >
            {/* Meter face */}
            <rect
              x="4"
              y="4"
              width="152"
              height="80"
              rx="2"
              fill="#17100e"
              stroke="rgba(241,230,214,0.18)"
              strokeWidth="1"
            />
            {/* Scale arc */}
            <path
              d="M 24 68 A 62 62 0 0 1 136 68"
              fill="none"
              stroke="rgba(241,230,214,0.3)"
              strokeWidth="1.5"
            />
            {/* Optimal green zone arc */}
            <path
              d="M 106 32 A 62 62 0 0 1 136 68"
              fill="none"
              stroke="#9dff7a"
              strokeWidth="2.5"
              strokeOpacity="0.8"
            />
            {/* Scale ticks */}
            <text x="20" y="54" fill="#b9a99c" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              -20
            </text>
            <text x="74" y="24" fill="#b9a99c" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              0
            </text>
            <text x="125" y="54" fill="#9dff7a" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              +3
            </text>

            {/* Pivot needle */}
            <g
              transform={`translate(80, 78) rotate(${meterAngle})`}
              className="transition-transform duration-150 ease-out"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-58"
                stroke={isRecovered ? '#9dff7a' : '#ff5c61'}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
            <circle cx="80" cy="78" r="5" fill="#241619" stroke="#f1e6d6" strokeWidth="1" />
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-[rgba(241,230,214,0.1)] pt-1.5 font-mono-tech text-[10px] text-[#b9a99c]">
          <span>GAIN: {Number(dbValue) > 0 ? `+${dbValue}` : dbValue} dB</span>
          <span className={isRecovered ? 'text-[#9dff7a]' : 'text-[#b9a99c]'}>
            {isRecovered ? 'LOCKED' : 'DRIFTING'}
          </span>
        </div>
      </div>
    </div>
  );
};
