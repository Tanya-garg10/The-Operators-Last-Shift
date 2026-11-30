import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TopStatusBar } from './components/TopStatusBar';
import { RadioConsole } from './components/RadioConsole';
import { TransmissionPanel } from './components/TransmissionPanel';
import { SecretArchive } from './components/SecretArchive';
import { RecoveryNavigation } from './components/RecoveryNavigation';
import { StationHome } from './components/StationHome';
import { radioAudio } from './utils/radioAudio';

const MIN_FREQ = 38.0;
const MAX_FREQ = 42.0;
const INITIAL_FREQ = 39.8;
const TARGET_FREQ = 40.4;

function computeSignalStrength(freq: number): number {
  const diff = Math.abs(freq - TARGET_FREQ);
  if (diff < 0.05) return 1;
  const strength = Math.exp(-(diff * diff) / 0.22);
  return Math.max(0.06, Math.min(0.96, strength));
}

const DUST_PARTICLES = [
  { top: '14%', left: '12%', size: 2, variant: 'dust-mote-a', delay: '0s' },
  { top: '32%', left: '78%', size: 2, variant: 'dust-mote-b', delay: '-4s' },
  { top: '58%', left: '24%', size: 1.5, variant: 'dust-mote-b', delay: '-9s' },
  { top: '72%', left: '84%', size: 2, variant: 'dust-mote-a', delay: '-6s' },
  { top: '44%', left: '52%', size: 1.5, variant: 'dust-mote-a', delay: '-11s' },
];

export default function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isHome = pathname === '/';

  const [frequency, setFrequency] = useState<number>(INITIAL_FREQ);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [isVoicePlaying, setIsVoicePlaying] = useState<boolean>(false);
  const [recClickCount, setRecClickCount] = useState<number>(0);
  const [secretUnlocked, setSecretUnlocked] = useState<boolean>(false);
  const [secretOpen, setSecretOpen] = useState<boolean>(false);
  const [unlockSource, setUnlockSource] = useState<'rec' | 'key' | null>(null);
  const [broadcastCount, setBroadcastCount] = useState<number>(404);
  const [keyAnnouncement, setKeyAnnouncement] = useState<string>('');

  const wasRecoveredRef = useRef<boolean>(false);

  const isRecovered = Math.abs(frequency - TARGET_FREQ) < 0.05;
  const signalStrength = useMemo(() => computeSignalStrength(frequency), [frequency]);

  useEffect(() => {
    if (isRecovered && !wasRecoveredRef.current) {
      setBroadcastCount((prev) => prev + 1);
      if (audioEnabled) {
        radioAudio.playLockChime();
        radioAudio.speakTransmission(setIsVoicePlaying);
      }
    } else if (!isRecovered && wasRecoveredRef.current) {
      radioAudio.stopVoice();
      setIsVoicePlaying(false);
    }
    wasRecoveredRef.current = isRecovered;
  }, [isRecovered, audioEnabled]);

  useEffect(() => {
    radioAudio.update(signalStrength, isRecovered);
  }, [signalStrength, isRecovered, isVoicePlaying]);

  useEffect(() => {
    return () => {
      radioAudio.dispose();
    };
  }, []);

  // Hidden 'S' keyboard shortcut without interfering with typing or accessibility controls
  useEffect(() => {
    if (isHome) return;

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.key !== 's' && e.key !== 'S') return;

      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      setSecretUnlocked(true);
      setUnlockSource('key');
      setSecretOpen((prev) => {
        const next = !prev;
        setKeyAnnouncement(
          next
            ? 'Hidden archive entry 0404 opened via S key.'
            : 'Hidden archive entry 0404 closed.',
        );
        return next;
      });
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isHome]);

  const handleFrequencyChange = useCallback((nextFreq: number) => {
    const clamped = Math.min(MAX_FREQ, Math.max(MIN_FREQ, nextFreq));
    const rounded = Math.round(clamped * 10) / 10;
    setFrequency(rounded);
  }, []);

  const handleReset = useCallback(() => {
    radioAudio.stopVoice();
    setIsVoicePlaying(false);
    setFrequency(INITIAL_FREQ);
  }, []);

  const handleToggleAudio = useCallback(() => {
    const nextEnabled = radioAudio.toggle(signalStrength, isRecovered);
    setAudioEnabled(nextEnabled);
    if (!nextEnabled) {
      setIsVoicePlaying(false);
    } else if (isRecovered) {
      radioAudio.playLockChime();
      radioAudio.speakTransmission(setIsVoicePlaying);
    }
  }, [signalStrength, isRecovered]);

  const handlePlayVoice = useCallback(() => {
    if (!audioEnabled) {
      radioAudio.enable(signalStrength, isRecovered);
      setAudioEnabled(true);
    }
    radioAudio.speakTransmission(setIsVoicePlaying);
  }, [audioEnabled, signalStrength, isRecovered]);

  const handleStopVoice = useCallback(() => {
    radioAudio.stopVoice();
    setIsVoicePlaying(false);
  }, []);

  const handleReplayWithVoice = useCallback(() => {
    if (audioEnabled) {
      radioAudio.speakTransmission(setIsVoicePlaying);
    }
  }, [audioEnabled]);

  const handleRecIndicatorClick = useCallback(() => {
    if (secretUnlocked) {
      setSecretOpen((prev) => !prev);
      return;
    }

    setRecClickCount((prev) => {
      const next = prev + 1;
      if (next >= 3) {
        setSecretUnlocked(true);
        setUnlockSource('rec');
        setSecretOpen(true);
        setKeyAnnouncement('Archive entry 0404 unlocked after three clicks on recording indicator.');
        return 3;
      }
      setKeyAnnouncement(`Recording indicator pressed ${next} of 3 times.`);
      return next;
    });
  }, [secretUnlocked]);

  if (isHome) {
    return <StationHome broadcastCount={broadcastCount} />;
  }

  return (
    <div className="station-backdrop relative min-h-screen flex flex-col overflow-hidden text-[#f1e6d6]">
      {/* Lightweight Atmospheric Layers (non-interactive, reduced-motion safe) */}
      <div
        className="film-grain-overlay pointer-events-none fixed inset-0 z-10"
        aria-hidden="true"
      />
      <div
        className="ambient-scanlines pointer-events-none fixed inset-0 z-10"
        aria-hidden="true"
      />
      <div className="pointer-events-none fixed inset-0 z-10" aria-hidden="true">
        {DUST_PARTICLES.map((mote, index) => (
          <span
            key={index}
            className={`absolute rounded-full bg-[#f1e6d6]/30 ${mote.variant}`}
            style={{
              top: mote.top,
              left: mote.left,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
            }}
          />
        ))}
      </div>

      {/* Live region for 3-click REC and S-key announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {keyAnnouncement}
      </div>

      <TopStatusBar
        frequency={frequency}
        isRecovered={isRecovered}
        broadcastCount={broadcastCount}
      />

      <main className="relative z-20 mx-auto w-full max-w-[1320px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Station Discovery Headline & Dynamic Missing Frequency */}
        <header className="mb-8 grid grid-cols-1 gap-6 border-b border-[rgba(241,230,214,0.14)] pb-7 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono-tech text-xs tracking-[0.08em] text-[#ff5c61] uppercase">
                HTTP 404 · OFF-AIR ARCHIVE SECTOR
              </p>
              <span className="page-lost-stamp px-2 py-0.5 font-display text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0">
                PAGE LOST
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.02] tracking-[0.02em] text-[#f1e6d6] uppercase [text-wrap:balance]">
              THE STATION IS STILL ON AIR.
              <br />
              THE PAGE ISN&apos;T.
            </h1>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-[#b9a99c]">
              The address you followed has disappeared from the station archives.
              But someone left the receiver running.
            </p>
            <div className="border border-[rgba(241,230,214,0.14)] bg-[#180d11] px-3 py-2 font-mono-tech text-xs">
              <span className="text-[#b9a99c]">REQUESTED FREQUENCY: </span>
              <span className="break-all font-medium text-[#f1e6d6]">{pathname}</span>
            </div>
          </div>
        </header>

        {/* Central Focal Visual: Vintage Analog Radio Receiver */}
        <RadioConsole
          frequency={frequency}
          minFreq={MIN_FREQ}
          maxFreq={MAX_FREQ}
          targetFreq={TARGET_FREQ}
          signalStrength={signalStrength}
          isRecovered={isRecovered}
          audioEnabled={audioEnabled}
          secretOpen={secretOpen}
          recClickCount={recClickCount}
          secretUnlocked={secretUnlocked}
          onFrequencyChange={handleFrequencyChange}
          onToggleAudio={handleToggleAudio}
          onRecIndicatorClick={handleRecIndicatorClick}
        />

        {/* Lower Control Room Grid: Transmission Buffer + Secret Archive + Transmission Log */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="space-y-6 lg:col-span-7">
            <TransmissionPanel
              isRecovered={isRecovered}
              isVoicePlaying={isVoicePlaying}
              onReset={handleReset}
              onPlayVoice={handlePlayVoice}
              onStopVoice={handleStopVoice}
              onReplayWithVoice={handleReplayWithVoice}
            />

            <SecretArchive
              isOpen={secretOpen}
              unlockSource={unlockSource}
              onClose={() => setSecretOpen(false)}
            />
          </div>

          <div className="flex flex-col lg:col-span-5">
            <RecoveryNavigation
              pathname={pathname}
              frequency={frequency}
              isRecovered={isRecovered}
              broadcastCount={broadcastCount}
            />
          </div>
        </div>
      </main>

      <footer className="relative z-20 border-t border-[rgba(241,230,214,0.1)] py-4 text-center font-mono-tech text-[11px] text-[#b9a99c]/75 px-4">
        THE OPERATOR&apos;S LAST SHIFT · CLOCK FROZEN AT 03:17 AM · BROADCAST #{String(broadcastCount).padStart(4, '0')}
      </footer>
    </div>
  );
}
