import React from 'react';
import { ArrowRight } from 'lucide-react';

interface RecoveryNavigationProps {
  pathname: string;
  frequency: number;
  isRecovered: boolean;
  broadcastCount: number;
}

function getRecoverySuggestion(pathname: string): string {
  const lower = pathname.toLowerCase();
  if (lower.includes('blog') || lower.includes('post') || lower.includes('article')) {
    return 'No dispatches or blog entries exist at this path. Return home to inspect active frequencies.';
  }
  if (lower.includes('project') || lower.includes('work') || lower.includes('archive')) {
    return 'This project archive route is off-air. Return home for active transmission logs.';
  }
  if (lower.includes('about') || lower.includes('contact') || lower.includes('team')) {
    return 'Personnel and station dossier pages are unavailable here. Return home to reorient.';
  }
  return 'This coordinate does not match any active broadcast in Station 04-A. Return home to regain your bearings.';
}

export const RecoveryNavigation: React.FC<RecoveryNavigationProps> = ({
  pathname,
  frequency,
  isRecovered,
  broadcastCount,
}) => {
  const displayPath = pathname || '/';
  const suggestion = getRecoverySuggestion(displayPath);

  return (
    <section
      aria-labelledby="recovery-heading"
      className="flex flex-1 flex-col justify-between gap-6 border border-[rgba(241,230,214,0.16)] bg-[#241619]/75 p-5 sm:p-7"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[rgba(241,230,214,0.12)] pb-3.5">
          <div>
            <h2
              id="recovery-heading"
              className="font-display text-xl font-bold tracking-[0.06em] text-[#f1e6d6] uppercase"
            >
              TRANSMISSION LOG
            </h2>
            <p className="mt-0.5 font-mono-tech text-xs text-[#b9a99c]">
              HTTP 404 · BROADCAST #{String(broadcastCount).padStart(4, '0')}
            </p>
          </div>

          <span className="page-lost-stamp px-2.5 py-1 font-display text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0">
            PAGE LOST
          </span>
        </div>

        {/* Structured Transmission Log Table */}
        <dl className="divide-y divide-[rgba(241,230,214,0.1)] border border-[rgba(241,230,214,0.14)] bg-[#12090c] px-3.5 font-mono-tech text-xs">
          <div className="flex items-start justify-between gap-3 py-2.5">
            <dt className="text-[#b9a99c] shrink-0">MISSING PATH</dt>
            <dd className="break-all text-right font-medium text-[#ff5c61]">
              {displayPath}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-[#b9a99c]">STATION ID</dt>
            <dd className="font-medium text-[#f1e6d6]">04-A</dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-[#b9a99c]">FREQUENCY</dt>
            <dd
              className={`font-medium ${
                isRecovered ? 'text-[#9dff7a]' : 'text-[#f1e6d6]'
              }`}
            >
              {frequency.toFixed(1)} MHz
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-[#b9a99c]">RECOVERY STATUS</dt>
            <dd
              className={`font-medium ${
                isRecovered ? 'text-[#9dff7a]' : 'text-[#ff5c61]'
              }`}
            >
              {isRecovered ? 'RECOVERED' : 'UNSTABLE · SEARCHING'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-[#b9a99c]">STATION CLOCK</dt>
            <dd className="font-medium text-[#f1e6d6]">03:17 AM (FROZEN)</dd>
          </div>
        </dl>

        <p className="text-sm leading-relaxed text-[#b9a99c]">{suggestion}</p>
      </div>

      {/* Permanent Unmistakable Escape Route */}
      <div className="space-y-3 border-t border-[rgba(241,230,214,0.12)] pt-5">
        <a
          href="/"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#f1e6d6] px-5 py-3 font-display text-base font-bold tracking-[0.08em] text-[#12090c] uppercase transition-colors hover:bg-[#9dff7a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a]"
        >
          <span>RETURN HOME</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <p className="text-center text-xs leading-relaxed text-[#b9a99c]">
          The signal ends here. Your journey doesn&apos;t have to.
        </p>
      </div>
    </section>
  );
};
