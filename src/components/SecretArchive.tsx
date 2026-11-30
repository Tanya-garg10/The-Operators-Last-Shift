import React from 'react';
import { X } from 'lucide-react';

interface SecretArchiveProps {
  isOpen: boolean;
  unlockSource: 'rec' | 'key' | null;
  onClose: () => void;
}

export const SecretArchive: React.FC<SecretArchiveProps> = ({
  isOpen,
  unlockSource,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <aside
      id="secret-archive-panel"
      aria-labelledby="secret-archive-title"
      className="transmission-reveal border border-[#ff5c61]/55 bg-[#1a0c10] p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#ff5c61]/25 pb-3">
        <div>
          <p className="recording-annotation text-xs tracking-wide">
            {unlockSource === 'key'
              ? 'Operator override [S] · Uncatalogued reel'
              : 'Red-ink tape log · Uncatalogued reel'}
          </p>
          <h2
            id="secret-archive-title"
            className="mt-1 font-display text-lg font-bold tracking-[0.08em] text-[#f1e6d6] uppercase"
          >
            ARCHIVE ENTRY 0404
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Archive Entry 0404"
          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[rgba(241,230,214,0.2)] bg-[#12090c] text-[#b9a99c] transition-colors hover:border-[#ff5c61] hover:text-[#f1e6d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c61]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 font-mono-tech text-sm leading-relaxed text-[#f1e6d6]">
        ARCHIVE ENTRY 0404:
        <br />
        THE LAST OPERATOR NEVER LEFT.
        <br />
        THEY WERE WAITING FOR SOMEONE TO FIND THE FREQUENCY.
      </p>

      <p className="recording-annotation mt-3 text-xs">
        Handwritten margin note: &ldquo;Clock stopped at 03:17 AM — Tape splice verified.&rdquo;
      </p>
    </aside>
  );
};
