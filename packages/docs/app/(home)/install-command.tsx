'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const commands = {
  npm: 'npm install react-modular-datepicker',
  pnpm: 'pnpm add react-modular-datepicker',
  bun: 'bun add react-modular-datepicker',
} as const;

type PackageManager = keyof typeof commands;

export default function InstallCommand() {
  const [packageManager, setPackageManager] = useState<PackageManager>('npm');
  const [copied, setCopied] = useState(false);
  const command = commands[packageManager];

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <div role="group" aria-label="Package manager" className="flex items-center gap-1 rounded-lg bg-fd-muted/70 p-1">
          {(Object.keys(commands) as PackageManager[]).map((manager) => (
            <button
              key={manager}
              type="button"
              aria-pressed={packageManager === manager}
              onClick={() => {
                setPackageManager(manager);
                setCopied(false);
              }}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059] ${
                packageManager === manager
                  ? 'bg-fd-background text-fd-foreground shadow-sm'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {manager}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-fd-border bg-fd-muted/40 py-2 pl-3 pr-2">
        <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-xs text-fd-foreground sm:text-sm">
          <span aria-hidden="true" className="mr-2 text-[#9a752f] dark:text-[#dfb760]">$</span>
          {command}
        </code>
        <button
          type="button"
          onClick={copyCommand}
          aria-label={copied ? 'Copied install command' : 'Copy install command'}
          title={copied ? 'Copied' : 'Copy install command'}
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-fd-border bg-fd-background text-fd-muted-foreground transition hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]"
        >
          {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
        </button>
      </div>
      <span aria-live="polite" aria-atomic="true" className="sr-only">{copied ? 'Install command copied.' : ''}</span>
    </div>
  );
}
