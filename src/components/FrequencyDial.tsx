import React, { useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface FrequencyDialProps {
  frequency: number;
  minFreq: number;
  maxFreq: number;
  targetFreq: number;
  isRecovered: boolean;
  onChange: (nextFreq: number) => void;
}

export const FrequencyDial: React.FC<FrequencyDialProps> = ({
  frequency,
  minFreq,
  maxFreq,
  targetFreq,
  isRecovered,
  onChange,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const knobDragStartRef = useRef<{ x: number; startFreq: number } | null>(null);

  const clampFreq = useCallback(
    (val: number) => {
      const clamped = Math.min(maxFreq, Math.max(minFreq, val));
      return Math.round(clamped * 10) / 10;
    },
    [maxFreq, minFreq],
  );

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const next = minFreq + ratio * (maxFreq - minFreq);
      onChange(clampFreq(next));
    },
    [clampFreq, maxFreq, minFreq, onChange],
  );

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    updateFromClientX(e.clientX);
  };

  const handleKnobPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    knobDragStartRef.current = { x: e.clientX, startFreq: frequency };
  };

  const handleKnobPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!knobDragStartRef.current) return;
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const deltaX = e.clientX - knobDragStartRef.current.x;
    const deltaFreq = (deltaX / 150) * (maxFreq - minFreq);
    onChange(clampFreq(knobDragStartRef.current.startFreq + deltaFreq));
  };

  const handleKnobPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    knobDragStartRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange(clampFreq(frequency + 0.1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange(clampFreq(frequency - 0.1));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      onChange(clampFreq(frequency + 0.5));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      onChange(clampFreq(frequency - 0.5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange(minFreq);
    } else if (e.key === 'End') {
      e.preventDefault();
      onChange(maxFreq);
    }
  };

  const progress = ((frequency - minFreq) / (maxFreq - minFreq)) * 100;
  const targetProgress = ((targetFreq - minFreq) / (maxFreq - minFreq)) * 100;
  const knobAngle = ((frequency - minFreq) / (maxFreq - minFreq)) * 270 - 135;

  // Fine graduation scale: 81 ticks (every 0.05 MHz across 38.0 - 42.0 MHz)
  const ticks = Array.from({ length: 81 }, (_, idx) => {
    const val = Math.round((minFreq + idx * 0.05) * 100) / 100;
    const isMajor = idx % 20 === 0; // 38, 39, 40, 41, 42
    const isHalf = idx % 10 === 0 && !isMajor; // .5 MHz
    const isTenth = idx % 2 === 0 && !isMajor && !isHalf; // .1 MHz
    return { val, isMajor, isHalf, isTenth, pct: (idx / 80) * 100 };
  });

  return (
    <div className="space-y-4">
      {/* Large Illuminated Analog Frequency Glass Window */}
      <div className="instrument-recess rounded-sm p-2 sm:p-2.5">
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Radio frequency tuning dial"
          aria-valuemin={minFreq}
          aria-valuemax={maxFreq}
          aria-valuenow={frequency}
          aria-valuetext={`${frequency.toFixed(1)} megahertz${
            isRecovered ? ', signal recovered' : ''
          }`}
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onKeyDown={handleKeyDown}
          className={`relative h-32 sm:h-40 w-full cursor-ew-resize select-none overflow-hidden rounded-[2px] border border-[rgba(241,230,214,0.2)] touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] ${
            isRecovered ? 'dial-glass-locked' : 'dial-glass'
          }`}
        >
          {/* Warm incandescent edge illumination */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f1e6d6]/[0.07] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f1e6d6]/[0.07] to-transparent"
            aria-hidden="true"
          />

          {/* Inner Scale Markings */}
          <div className="absolute inset-x-4 sm:inset-x-7 top-3 bottom-3">
            {/* Upper & lower scale rails */}
            <div
              className="absolute inset-x-0 top-1/2 h-px bg-[rgba(241,230,214,0.24)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-7 h-px bg-[rgba(241,230,214,0.08)]"
              aria-hidden="true"
            />

            {/* Target frequency subtle archival tick marker at 40.4 */}
            <div
              className="absolute top-1 bottom-1 w-px -translate-x-1/2 border-l border-dashed border-[#9dff7a]/55"
              style={{ left: `${targetProgress}%` }}
              aria-hidden="true"
            >
              <span className="absolute top-0 left-1/2 -translate-x-1/2 font-mono-tech text-[9px] tracking-wider text-[#9dff7a]/85">
                CH-04
              </span>
            </div>

            {/* Fine frequency graduation ticks */}
            {ticks.map((tick) => (
              <div
                key={tick.val}
                className="absolute top-1/2 -translate-x-1/2"
                style={{ left: `${tick.pct}%` }}
                aria-hidden="true"
              >
                <div
                  className={`mx-auto w-px ${
                    tick.isMajor
                      ? 'h-8 -mt-4 bg-[#f1e6d6]/85'
                      : tick.isHalf
                        ? 'h-5 -mt-2.5 bg-[#f1e6d6]/55'
                        : tick.isTenth
                          ? 'h-3 -mt-1.5 bg-[#b9a99c]/40'
                          : 'h-1.5 -mt-[3px] bg-[#b9a99c]/20'
                  }`}
                />
                {tick.isMajor && (
                  <span className="mt-2.5 block text-center font-mono-tech text-xs font-medium text-[#f1e6d6]/90">
                    {tick.val.toFixed(0)}
                  </span>
                )}
              </div>
            ))}

            {/* 40.4 MHz micro-marker label */}
            <div
              className="absolute bottom-0 -translate-x-1/2 font-mono-tech text-[10px] font-medium text-[#9dff7a]/90"
              style={{ left: `${targetProgress}%` }}
              aria-hidden="true"
            >
              40.4
            </div>

            {/* Physical Tuning Needle with Glass Shadow */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 transition-[left] duration-75 ease-out"
              style={{ left: `${progress}%` }}
              aria-hidden="true"
            >
              <div className="mx-auto h-2.5 w-2.5 rotate-45 bg-[#ff5c61] shadow-[0_0_8px_rgba(255,92,97,0.75)]" />
              <div className="mx-auto h-full w-[3px] bg-[#ff5c61] shadow-[2px_0_6px_rgba(0,0,0,0.85)]" />
            </div>
          </div>

          {/* Corner Scale Plate Labels */}
          <span
            className="pointer-events-none absolute top-2 left-3 font-mono-tech text-[10px] tracking-widest text-[#b9a99c]/75 uppercase"
            aria-hidden="true"
          >
            VHF-LO · MHz
          </span>
          <span
            className="pointer-events-none absolute top-2 right-3 font-mono-tech text-[10px] tracking-widest text-[#b9a99c]/75 uppercase"
            aria-hidden="true"
          >
            DRAG SCALE OR USE ARROWS
          </span>
        </div>
      </div>

      {/* Physical Tuning Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(241,230,214,0.12)] pt-4">
        {/* Accessible Tuning Stepper Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(clampFreq(frequency - 0.1))}
            disabled={frequency <= minFreq}
            aria-label="Tune down 0.1 megahertz"
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[rgba(241,230,214,0.24)] bg-[#180d11] px-3.5 py-2 font-mono-tech text-xs font-medium text-[#f1e6d6] transition-colors hover:border-[#f1e6d6]/55 hover:bg-[#2a191e] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>-0.1 MHz</span>
          </button>

          <button
            type="button"
            onClick={() => onChange(clampFreq(frequency + 0.1))}
            disabled={frequency >= maxFreq}
            aria-label="Tune up 0.1 megahertz"
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[rgba(241,230,214,0.24)] bg-[#180d11] px-3.5 py-2 font-mono-tech text-xs font-medium text-[#f1e6d6] transition-colors hover:border-[#f1e6d6]/55 hover:bg-[#2a191e] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0"
          >
            <span>+0.1 MHz</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Center Readout Display */}
        <div
          className={`flex items-baseline gap-2 border border-[rgba(241,230,214,0.16)] bg-[#12090c] px-4 py-2 ${
            !isRecovered ? 'signal-interference' : ''
          }`}
        >
          <span className="font-mono-tech text-[11px] text-[#b9a99c] uppercase">
            FREQ
          </span>
          <span
            className={`font-mono-tech text-2xl sm:text-3xl font-semibold tracking-tight ${
              isRecovered ? 'text-[#9dff7a]' : 'text-[#f1e6d6]'
            }`}
          >
            {frequency.toFixed(1)}
          </span>
          <span className="font-mono-tech text-xs text-[#b9a99c]">MHz</span>
        </div>

        {/* Tactile Knurled Rotary Tuning Knob */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="font-mono-tech text-[10px] tracking-wider text-[#b9a99c] uppercase">
              MAIN TUNING
            </div>
            <div className="font-mono-tech text-[10px] text-[#b9a99c]/70">
              DRAG KNOB
            </div>
          </div>

          <div
            onPointerDown={handleKnobPointerDown}
            onPointerMove={handleKnobPointerMove}
            onPointerUp={handleKnobPointerUp}
            onPointerCancel={handleKnobPointerUp}
            aria-hidden="true"
            title="Drag horizontally to rotate tuning dial"
            className="rotary-knob relative flex h-16 w-16 cursor-grab active:cursor-grabbing items-center justify-center rounded-full touch-none select-none"
          >
            {/* Outer knurl ring */}
            <div className="absolute inset-1 rounded-full border border-dashed border-[rgba(241,230,214,0.22)]" />
            <div className="absolute inset-2.5 rounded-full border border-[rgba(241,230,214,0.1)]" />
            {/* Rotating indicator notch */}
            <div
              className="relative h-12 w-12 rounded-full transition-transform duration-75"
              style={{ transform: `rotate(${knobAngle}deg)` }}
            >
              <div className="mx-auto mt-1 h-3.5 w-1 rounded-full bg-[#ff5c61] shadow-[0_0_6px_rgba(255,92,97,0.6)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
