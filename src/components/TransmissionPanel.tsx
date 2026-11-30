import React, { useEffect, useState } from 'react';
import { RotateCcw, Play, FileText, Volume2, Square } from 'lucide-react';

interface TransmissionPanelProps {
  isRecovered: boolean;
  isVoicePlaying: boolean;
  onReset: () => void;
  onPlayVoice: () => void;
  onStopVoice: () => void;
  onReplayWithVoice: () => void;
}

const FULL_TRANSMISSION_TEXT = [
  'IF YOU CAN HEAR THIS,',
  'THE STATION IS GONE.',
  '',
  'BUT THE WAY HOME',
  'IS STILL OPEN.',
  '',
  'I LEFT THE LIGHT ON.',
  'FOLLOW THE SIGNAL.',
].join('\n');

export const TransmissionPanel: React.FC<TransmissionPanelProps> = ({
  isRecovered,
  isVoicePlaying,
  onReset,
  onPlayVoice,
  onStopVoice,
  onReplayWithVoice,
}) => {
  const [showAccessibleTranscript, setShowAccessibleTranscript] = useState(false);
  const [typedCount, setTypedCount] = useState(FULL_TRANSMISSION_TEXT.length);
  const [replayEpoch, setReplayEpoch] = useState(0);

  const isVisible = isRecovered || showAccessibleTranscript;

  useEffect(() => {
    if (!isRecovered) {
      setTypedCount(FULL_TRANSMISSION_TEXT.length);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedCount(FULL_TRANSMISSION_TEXT.length);
      return;
    }

    setTypedCount(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= FULL_TRANSMISSION_TEXT.length) {
        window.clearInterval(interval);
      }
    }, 34);

    return () => window.clearInterval(interval);
  }, [isRecovered, replayEpoch]);

  const handleReplay = () => {
    setReplayEpoch((prev) => prev + 1);
    onReplayWithVoice();
  };

  const isTyping = isRecovered && typedCount < FULL_TRANSMISSION_TEXT.length;
  const displayedText = isRecovered
    ? FULL_TRANSMISSION_TEXT.slice(0, typedCount)
    : FULL_TRANSMISSION_TEXT;

  return (
    <section
      aria-labelledby="transmission-heading"
      className="border border-[rgba(241,230,214,0.16)] bg-[#241619]/75 p-5 sm:p-7"
    >
      {/* Accessible Status Announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {isRecovered
          ? `Signal recovered at 40.4 megahertz. Final transmission: ${FULL_TRANSMISSION_TEXT.replace(/\n+/g, ' ')}`
          : 'Receiver searching for last transmission at 40.4 megahertz.'}
      </div>

      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(241,230,214,0.12)] pb-3.5">
        <div>
          <h2
            id="transmission-heading"
            className="font-display text-xl font-bold tracking-[0.06em] text-[#f1e6d6] uppercase"
          >
            RECOVERED TRANSMISSION BUFFER
          </h2>
          <p className="mt-0.5 font-mono-tech text-xs text-[#b9a99c]">
            {isRecovered
              ? isVoicePlaying
                ? '40.4 MHz carrier locked — playing operator voice recording'
                : '40.4 MHz carrier locked — magnetic tape transcript active'
              : 'Waiting for 40.4 MHz lock, or open the plain-text transcript'}
          </p>
        </div>

        {!isRecovered && (
          <button
            type="button"
            onClick={() => setShowAccessibleTranscript((prev) => !prev)}
            aria-expanded={showAccessibleTranscript}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(241,230,214,0.22)] bg-[#180d11] px-3.5 py-2 font-mono-tech text-xs text-[#f1e6d6] transition-colors hover:border-[#9dff7a] hover:text-[#9dff7a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>
              {showAccessibleTranscript ? 'Hide Transcript' : 'Read Transcript'}
            </span>
          </button>
        )}
      </div>

      {/* Transmission Message Body */}
      {isVisible ? (
        <div className="transmission-reveal mt-5 space-y-6">
          {/* Screen-reader complete text available immediately regardless of typewriter animation */}
          <p className="sr-only">{FULL_TRANSMISSION_TEXT}</p>

          <blockquote
            aria-hidden="true"
            className="min-h-[11.5rem] whitespace-pre-line font-display text-2xl sm:text-3xl font-bold leading-snug tracking-[0.03em] text-[#f1e6d6]"
          >
            {displayedText}
            {isTyping && <span className="typewriter-caret" />}
          </blockquote>

          {/* Recording Metadata Grid */}
          <dl className="grid grid-cols-1 gap-3 border-t border-[rgba(241,230,214,0.12)] pt-4 font-mono-tech text-xs sm:grid-cols-3">
            <div>
              <dt className="text-[#b9a99c]">LAST RECORDING</dt>
              <dd className="mt-0.5 font-medium text-[#f1e6d6]">03:17 AM</dd>
            </div>
            <div>
              <dt className="text-[#b9a99c]">OPERATOR</dt>
              <dd className="mt-0.5 font-medium text-[#f1e6d6]">UNKNOWN</dd>
            </div>
            <div>
              <dt className="text-[#b9a99c]">SIGNAL</dt>
              <dd className="mt-0.5 font-medium text-[#9dff7a]">
                {isRecovered ? 'RECOVERED' : 'TRANSCRIPT'}
              </dd>
            </div>
          </dl>

          {/* Controls */}
          {isRecovered && (
            <div className="flex flex-wrap items-center gap-3 border-t border-[rgba(241,230,214,0.12)] pt-4">
              <button
                type="button"
                onClick={isVoicePlaying ? onStopVoice : onPlayVoice}
                className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 font-mono-tech text-xs uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0 ${
                  isVoicePlaying
                    ? 'border-[#9dff7a] bg-[#9dff7a]/15 text-[#9dff7a]'
                    : 'border-[#9dff7a]/60 bg-[#180d11] text-[#9dff7a] hover:bg-[#9dff7a]/15'
                }`}
              >
                {isVoicePlaying ? (
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isVoicePlaying ? 'Stop Voice' : 'Listen to Voice'}</span>
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(241,230,214,0.25)] bg-[#180d11] px-4 py-2 font-mono-tech text-xs text-[#f1e6d6] uppercase transition-colors hover:border-[#9dff7a] hover:text-[#9dff7a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Tape</span>
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(241,230,214,0.2)] bg-transparent px-4 py-2 font-mono-tech text-xs text-[#b9a99c] uppercase transition-colors hover:border-[#ff5c61] hover:text-[#ff5c61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c61] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Receiver</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-5 py-4 text-sm leading-relaxed text-[#b9a99c]">
          <p>
            Static obscures the magnetic spool at{' '}
            <span className="font-mono-tech text-[#f1e6d6]">39.8 MHz</span>. Sweep
            the receiver dial toward{' '}
            <span className="font-mono-tech text-[#9dff7a]">40.4 MHz</span> to
            stabilize the operator&apos;s final recording, or select{' '}
            <span className="font-mono-tech text-[#f1e6d6]">Read Transcript</span>{' '}
            above to view the recovered text directly.
          </p>
        </div>
      )}
    </section>
  );
};
