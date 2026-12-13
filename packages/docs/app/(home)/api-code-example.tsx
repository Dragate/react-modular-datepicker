'use client';

import { useState } from 'react';

const examples = {
  calendar: `import { Calendar } from 'react-modular-datepicker';
import 'react-modular-datepicker/dist/index.css';

<Calendar
  selectionMode="range"
  onChange={setRange}
/>`,
  hook: `import { useDates } from 'react-modular-datepicker';

const { calendars, getDateProps } = useDates({
  selectionMode: 'range',
  selected: range,
  onChange: setRange,
});`,
} as const;

type Example = keyof typeof examples;

export default function ApiCodeExample() {
  const [example, setExample] = useState<Example>('calendar');

  return (
    <div className="overflow-hidden rounded-xl border border-fd-border bg-[#171717]">
      <div role="group" aria-label="Code example" className="flex items-center gap-1 border-b border-white/10 px-3 py-2">
        {(['calendar', 'hook'] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={example === value}
            onClick={() => setExample(value)}
            className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb760] ${
              example === value
                ? 'bg-white/10 text-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {value === 'calendar' ? '<Calendar />' : 'useDates()'}
          </button>
        ))}
      </div>
      <pre
        tabIndex={0}
        aria-label={example === 'calendar' ? 'Calendar component example' : 'useDates hook example'}
        className="overflow-x-auto p-4 text-xs leading-6 text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dfb760] sm:text-[13px]"
      ><code>{examples[example]}</code></pre>
    </div>
  );
}
