import React from 'react';
import { Volume2, VolumeX, Disc } from 'lucide-react';
import { FrequencyDial } from './FrequencyDial';
import { SignalVisualizer } from './SignalVisualizer';

interface RadioConsoleProps {
  frequency: number;
  minFreq: number;
  maxFreq: number;
  targetFreq: number;
  signalStrength: number;
  isRecovered: boolean;
  audioEnabled: boolean;
  secretOpen: boolean;
  recClickCount: number;
  secretUnlocked: boolean;
  onFrequencyChange: (nextFreq: number) => void;
  onToggleAudio: () => void;
  onRecIndicatorClick: () => void;
}

export const RadioConsole: React.FC<RadioConsoleProps> = ({
  frequency,
  minFreq,
  maxFreq,
  targetFreq,
  signalStrength,
  isRecovered,
  audioEnabled,
  secretOpen,
  recClickCount,
  secretUnlocked,
  onFrequencyChange,
  onToggleAudio,
  onRecIndicatorClick,
}) => {
  const pipsFilled = secretUnlocked ? 3 : recClickCount;

  return (
    <section
      aria-label="Abandoned Station Receiver Console"
      className="radio-chassis relative rounded-sm p-4 sm:p-6 lg:p-7"
    >
      {/* Corner Chassis Screws */}
      <span
        className="pointer-events-none absolute top-2.5 left-2.5 h-2 w-2 rounded-full border border-[rgba(241,230,214,0.25)] bg-[#12090c]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-2.5 right-2.5 h-2 w-2 rounded-full border border-[rgba(241,230,214,0.25)] bg-[#12090c]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-2 w-2 rounded-full border border-[rgba(241,230,214,0.25)] bg-[#12090c]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2 w-2 rounded-full border border-[rgba(241,230,214,0.25)] bg-[#12090c]"
        aria-hidden="true"
      />

      {/* Console Nameplate & Status Strip */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(241,230,214,0.14)] pb-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-display text-base font-bold tracking-[0.12em] text-[#f1e6d6] uppercase">
            MARCONI-TYPE RECEIVER · MODEL 04-A
          </span>
          <span className="font-mono-tech text-[11px] text-[#b9a99c]">
            MOD: FM-NARROW · BAND: VHF-LOW
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Optional Silent-by-Default Audio Switch */}
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            className={`inline-flex min-h-[40px] items-center gap-2 border px-3 py-1.5 font-mono-tech text-[11px] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0 ${
              audioEnabled
                ? 'border-[#9dff7a]/60 bg-[#9dff7a]/10 text-[#9dff7a]'
                : 'border-[rgba(241,230,214,0.22)] bg-[#180d11] text-[#b9a99c] hover:border-[#f1e6d6]/50 hover:text-[#f1e6d6]'
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#9dff7a]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#b9a99c]" aria-hidden="true" />
            )}
            <span>{audioEnabled ? 'Audio: On' : 'Enable Audio'}</span>
          </button>

          {/* Interactive 3-Click Recording Indicator Light */}
          <button
            type="button"
            onClick={onRecIndicatorClick}
            aria-expanded={secretOpen}
            aria-controls="secret-archive-panel"
            aria-label={
              secretUnlocked
                ? 'Recording indicator — toggle hidden archive entry 0404'
                : `Recording indicator — press 3 times to unlock hidden archive (${recClickCount} of 3)`
            }
            title={
              secretUnlocked
                ? 'Toggle Archive Entry 0404'
                : `Interactive REC light (${recClickCount}/3 clicks)`
            }
            className={`group inline-flex min-h-[40px] items-center gap-2.5 border px-3 py-1.5 font-mono-tech text-[11px] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c61] whitespace-nowrap shrink-0 ${
              secretOpen
                ? 'border-[#ff5c61] bg-[#ff5c61]/15 text-[#f1e6d6]'
                : 'border-[rgba(241,230,214,0.24)] bg-[#180d11] text-[#b9a99c] hover:border-[#ff5c61]/80 hover:text-[#f1e6d6]'
            }`}
          >
            <span
              className={`relative inline-flex h-3 w-3 items-center justify-center rounded-full ring-1 ring-[#ff5c61]/45 transition-transform group-hover:scale-110 ${
                isRecovered || secretUnlocked
                  ? 'bg-[#ff5c61] shadow-[0_0_8px_rgba(255,92,97,0.85)]'
                  : 'bg-[#ff5c61]/85 rec-standby-led'
              }`}
              aria-hidden="true"
            />
            <span>REC</span>

            {/* Subtle 3-pip tactile progress indicator showing interactivity */}
            <span
              className="flex items-center gap-1 border-l border-[rgba(241,230,214,0.16)] pl-2"
              aria-hidden="true"
            >
              {[1, 2, 3].map((step) => (
                <span
                  key={step}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    pipsFilled >= step
                      ? 'bg-[#ff5c61]'
                      : 'bg-[rgba(241,230,214,0.2)] group-hover:bg-[rgba(255,92,97,0.45)]'
                  }`}
                />
              ))}
            </span>
          </button>
        </div>
      </div>

      {/* Main Receiver Faceplate Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left/Top: Dial + Visualizer */}
        <div className="space-y-5 lg:col-span-9">
          {/* Status Banner inside Radio Faceplate */}
          <div className="flex flex-wrap items-center justify-between gap-2 border border-[rgba(241,230,214,0.12)] bg-[#150a0e] px-3.5 py-2.5">
            <div className="flex items-center gap-2.5 font-mono-tech text-xs">
              <span
                className={`font-semibold tracking-wider uppercase ${
                  isRecovered ? 'text-[#9dff7a]' : 'text-[#ff5c61]'
                }`}
              >
                {isRecovered
                  ? 'SIGNAL RECOVERED'
                  : 'SEARCHING FOR LAST TRANSMISSION'}
              </span>
            </div>
            <span className="font-mono-tech text-[11px] text-[#b9a99c]">
              {isRecovered
                ? 'LOCKED AT 40.4 MHz · CARRIER STABLE'
                : 'TUNE TO 40.4 MHz TO RECOVER RECORDING'}
            </span>
          </div>

          <FrequencyDial
            frequency={frequency}
            minFreq={minFreq}
            maxFreq={maxFreq}
            targetFreq={targetFreq}
            isRecovered={isRecovered}
            onChange={onFrequencyChange}
          />

          <SignalVisualizer
            signalStrength={signalStrength}
            isRecovered={isRecovered}
          />
        </div>

        {/* Right Side Hardware Column: Speaker Grille + Magnetic Tape Deck + Engraved Specs */}
        <div className="flex flex-col justify-between gap-4 border-t border-[rgba(241,230,214,0.12)] pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
          {/* Slotted Acoustic Speaker Grille */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-wider text-[#b9a99c] uppercase">
              <span>MONITOR SPEAKER</span>
              <span>8 Ω</span>
            </div>
            <div
              className="speaker-grille h-28 sm:h-32 w-full rounded-sm border border-[rgba(241,230,214,0.14)]"
              aria-hidden="true"
            />
          </div>

          {/* Magnetic Tape Reel Deck Visual */}
          <div className="instrument-recess rounded-sm p-3">
            <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] text-[#b9a99c] uppercase">
              <span>REEL-TO-REEL DECK</span>
              <span className={isRecovered ? 'text-[#9dff7a]' : 'text-[#b9a99c]'}>
                {isRecovered ? 'PLAYING' : 'STANDBY'}
              </span>
            </div>

            <div className="flex items-center justify-around py-2">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(241,230,214,0.26)] bg-[#12090c] ${
                  isRecovered ? 'tape-reel-spinning' : ''
                }`}
                aria-hidden="true"
              >
                <Disc className="h-7 w-7 text-[#b9a99c]/75" />
              </div>

              <div className="h-px flex-1 mx-2 bg-[rgba(241,230,214,0.2)]" aria-hidden="true" />

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(241,230,214,0.26)] bg-[#12090c] ${
                  isRecovered ? 'tape-reel-spinning' : ''
                }`}
                aria-hidden="true"
              >
                <Disc className="h-7 w-7 text-[#b9a99c]/75" />
              </div>
            </div>

            <div className="mt-2 border-t border-[rgba(241,230,214,0.1)] pt-2 font-mono-tech text-[10px] text-[#b9a99c]">
              <div>TAPE SPEED: 7.5 IPS</div>
              <div className="recording-annotation mt-0.5 text-[10px]">
                Note: Tap REC 3× for tape splice
              </div>
            </div>
          </div>

          {/* Technical Hardware Plate */}
          <div className="border border-[rgba(241,230,214,0.1)] bg-[#150a0e] p-2.5 font-mono-tech text-[10px] leading-relaxed text-[#b9a99c]">
            <div>STATION SECTOR: NORTH RIDGE</div>
            <div>CARRIER REF: 40.4 MHz</div>
            <div>CLOCK LOCK: 03:17 AM</div>
          </div>
        </div>
      </div>
    </section>
  );
};
