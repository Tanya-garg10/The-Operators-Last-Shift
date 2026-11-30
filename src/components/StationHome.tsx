import React from 'react';
import { Radio, ArrowRight } from 'lucide-react';
import { TopStatusBar } from './TopStatusBar';

interface StationHomeProps {
  broadcastCount: number;
}

const SAMPLE_LOST_FREQUENCIES = [
  {
    path: '/broadcast/last-shift',
    label: 'Lost Broadcast Log',
    note: 'Single-segment nested archive route returning HTTP 404',
  },
  {
    path: '/nope',
    label: 'Uncharted Single Route',
    note: 'Direct missing route returning HTTP 404',
  },
  {
    path: '/deep/missing/route',
    label: 'Deep Ridge Relay',
    note: 'Multi-segment missing path returning HTTP 404',
  },
];

export const StationHome: React.FC<StationHomeProps> = ({ broadcastCount }) => {
  return (
    <div className="station-backdrop min-h-screen flex flex-col">
      <TopStatusBar
        frequency={40.4}
        isRecovered={true}
        isHome={true}
        broadcastCount={broadcastCount}
      />

      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Primary Station Narrative */}
          <div className="space-y-6 lg:col-span-7">
            <div className="font-mono-tech text-xs tracking-[0.08em] text-[#9dff7a] uppercase">
              HTTP 200 · STATION 04-A HOMEPAGE · ON AIR
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-[0.02em] text-[#f1e6d6] uppercase [text-wrap:balance]">
              THE OPERATOR&apos;S LAST SHIFT
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#b9a99c]">
              Static, distance, and one signal that still remembers the way back.
              Station 04-A is operating on emergency carrier{' '}
              <span className="font-mono-tech text-[#f1e6d6]">40.4 MHz</span>.
            </p>

            <div className="border-t border-[rgba(241,230,214,0.14)] pt-5 text-sm leading-relaxed text-[#b9a99c] max-w-xl">
              <p>
                Every nonexistent path on this domain resolves to a real{' '}
                <span className="font-mono-tech text-[#f1e6d6]">HTTP 404</span>{' '}
                transmission where visitors must tune the analog receiver back to{' '}
                <span className="font-mono-tech text-[#9dff7a]">40.4 MHz</span>{' '}
                to recover the operator&apos;s final recording.
              </p>
            </div>
          </div>

          {/* Interactive 404 Frequency Dispatch Panel */}
          <section
            aria-labelledby="lost-frequencies-heading"
            className="radio-chassis rounded-sm p-5 sm:p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[rgba(241,230,214,0.14)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <Radio className="h-4 w-4 text-[#ff5c61]" aria-hidden="true" />
                <h2
                  id="lost-frequencies-heading"
                  className="font-display text-lg font-bold tracking-[0.08em] text-[#f1e6d6] uppercase"
                >
                  ENTER A MISSING FREQUENCY
                </h2>
              </div>
              <span className="font-mono-tech text-[11px] text-[#b9a99c]">
                TEST 404
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#b9a99c]">
              Select any uncatalogued coordinate below to trigger a genuine HTTP 404
              response and enter the abandoned radio room.
            </p>

            <ul className="mt-4 divide-y divide-[rgba(241,230,214,0.1)] border-y border-[rgba(241,230,214,0.1)]">
              {SAMPLE_LOST_FREQUENCIES.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    className="group flex items-center justify-between gap-3 py-3.5 transition-colors hover:bg-[#180d11]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9dff7a]"
                  >
                    <div className="min-w-0">
                      <div className="font-mono-tech text-xs font-medium text-[#f1e6d6] group-hover:text-[#9dff7a] truncate">
                        {item.path}
                      </div>
                      <div className="mt-0.5 text-xs text-[#b9a99c]">
                        {item.label} · {item.note}
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#b9a99c] transition-transform group-hover:translate-x-0.5 group-hover:text-[#9dff7a]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="border-t border-[rgba(241,230,214,0.1)] py-4 text-center font-mono-tech text-[11px] text-[#b9a99c]/75">
        THE OPERATOR&apos;S LAST SHIFT · HAX.BABY 404 HACKATHON — TRANSMISSION #002
      </footer>
    </div>
  );
};
