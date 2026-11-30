import React from 'react';

interface TopStatusBarProps {
  frequency: number;
  isRecovered: boolean;
  isHome?: boolean;
  broadcastCount: number;
}

export const TopStatusBar: React.FC<TopStatusBarProps> = ({
  frequency,
  isRecovered,
  isHome = false,
  broadcastCount,
}) => {
  const statusLabel = isHome
    ? 'ON AIR'
    : isRecovered
      ? 'RECOVERED'
      : 'UNSTABLE';

  return (
    <header className="relative z-20 border-b border-[rgba(241,230,214,0.14)] bg-[#12090c]/95">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Station Identity */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href="/"
            className="font-display text-lg font-bold tracking-[0.08em] text-[#f1e6d6] uppercase transition-colors hover:text-[#9dff7a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0"
          >
            THE LAST TRANSMISSION
          </a>
          <span className="hidden sm:inline text-[#b9a99c]/40" aria-hidden="true">
            /
          </span>
          <span className="font-mono-tech text-xs tracking-[0.06em] text-[#b9a99c] whitespace-nowrap shrink-0">
            STATION ID: 04-A
          </span>
        </div>

        {/* Center: Live Frequency, Broadcast Counter & Frozen Clock */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech text-xs">
          <span className="text-[#b9a99c] whitespace-nowrap shrink-0">
            FREQ:{' '}
            <strong
              className={`font-medium ${
                isHome || isRecovered ? 'text-[#9dff7a]' : 'text-[#f1e6d6]'
              }`}
            >
              {isHome ? '40.4' : frequency.toFixed(1)} MHz
            </strong>
          </span>

          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                isHome || isRecovered
                  ? 'bg-[#9dff7a]'
                  : 'bg-[#ff5c61] rec-standby-led'
              }`}
              aria-hidden="true"
            />
            <span className="text-[#b9a99c]">
              STATUS:{' '}
              <strong
                className={`font-medium ${
                  isHome || isRecovered ? 'text-[#9dff7a]' : 'text-[#ff5c61]'
                }`}
              >
                {statusLabel}
              </strong>
            </span>
          </div>

          <span className="hidden md:inline text-[#b9a99c] whitespace-nowrap shrink-0">
            CLOCK: <strong className="font-medium text-[#f1e6d6]">03:17 AM</strong>
          </span>

          <span className="hidden lg:inline text-[#b9a99c] whitespace-nowrap shrink-0">
            BROADCAST:{' '}
            <strong className="font-medium text-[#f1e6d6]">
              #{String(broadcastCount).padStart(4, '0')}
            </strong>
          </span>
        </div>

        {/* Right: Permanent Unmistakable Return Home Link */}
        {!isHome && (
          <div className="shrink-0">
            <a
              href="/"
              className="inline-flex min-h-[36px] items-center gap-2 border border-[rgba(241,230,214,0.3)] bg-[#241619] px-3.5 py-1.5 font-mono-tech text-xs font-medium tracking-[0.06em] text-[#f1e6d6] uppercase transition-colors hover:border-[#9dff7a] hover:text-[#9dff7a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a] whitespace-nowrap shrink-0"
            >
              RETURN HOME
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
