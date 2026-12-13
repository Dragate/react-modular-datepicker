'use client';

import dayjs from 'dayjs';
import { useState } from 'react';
import { Calendar } from 'react-modular-datepicker';

type SelectionMode = 'range' | 'single' | 'multiple';
type DateRange = { start?: Date; end?: Date };

function getDefaultSelection(date: Date) {
  const month = dayjs(date);

  return {
    range: { start: month.date(10).toDate(), end: month.date(20).toDate() },
    single: month.date(12).toDate(),
    multiple: [month.date(8).toDate(), month.date(12).toDate(), month.date(18).toDate()],
  };
}

function formatDate(date: Date) {
  return dayjs(date).format('YYYY-MM-DD');
}

export default function Demo() {
  const [date, setDate] = useState(() => new Date());
  const [calendarKey, setCalendarKey] = useState(0);
  const [selectionMode, setSelectionMode] = useState<SelectionMode>('range');
  const [range, setRange] = useState<DateRange>(() => getDefaultSelection(new Date()).range);
  const [single, setSingle] = useState<Date | null>(() => getDefaultSelection(new Date()).single);
  const [multiple, setMultiple] = useState<Date[]>(() => getDefaultSelection(new Date()).multiple);

  const selected = selectionMode === 'range' ? range : selectionMode === 'single' ? single : multiple;

  function resetCalendar() {
    const today = new Date();
    const defaults = getDefaultSelection(today);

    setDate(today);
    setRange(defaults.range);
    setSingle(defaults.single);
    setMultiple(defaults.multiple);
    setSelectionMode('range');
    setCalendarKey((key) => key + 1);
  }

  const selectedSummary = selectionMode === 'range'
    ? range.start && range.end
      ? `${formatDate(range.start)} → ${formatDate(range.end)}`
      : range.start
        ? `${formatDate(range.start)} → ...`
        : 'Select a start date'
    : selectionMode === 'single'
      ? single
        ? formatDate(single)
        : 'No date selected'
      : `${multiple.length} ${multiple.length === 1 ? 'date' : 'dates'} selected`;

  return (
    <section aria-label="Interactive calendar demo" className="mx-auto w-full max-w-md rounded-2xl border border-fd-border bg-fd-card p-4 text-fd-foreground shadow-sm dark:bg-[#1b1b1f] sm:p-5 lg:max-w-none">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Selection mode" className="inline-flex items-center gap-1 rounded-lg bg-fd-muted/70 p-1 dark:bg-[#141417]">
          {(['range', 'single', 'multiple'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={selectionMode === mode}
              onClick={() => setSelectionMode(mode)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059] ${
                selectionMode === mode
                  ? 'bg-white text-fd-foreground shadow-sm dark:bg-[#2a2a31]'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={resetCalendar}
          className="cursor-pointer rounded-md px-2 py-1.5 text-xs font-medium text-fd-muted-foreground transition hover:bg-fd-accent hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]"
        >
          Reset today
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-xl border border-fd-border bg-white p-3 dark:bg-[#232328] sm:p-4">
        <Calendar
          key={calendarKey}
          date={date}
          selectionMode={selectionMode}
          selected={selected}
          classNames={{
            root: 'w-full bg-transparent p-0 shadow-none',
            calendarsContainer: 'w-full',
            calendarContainer: 'w-full min-w-0',
            header: 'border-fd-border',
            navButton: 'text-fd-foreground hover:bg-fd-accent',
            monthYearLabel: 'text-fd-foreground',
            monthYearButton: 'hover:bg-fd-accent',
            weekdayGrid: 'border-fd-border',
            weekday: 'text-fd-muted-foreground',
            daysGrid: 'bg-fd-border dark:bg-white/10',
            day: {
              unselected: 'bg-white text-fd-foreground hover:bg-[#c5a059]/25 dark:bg-[#232328]',
              disabled: 'bg-white text-fd-muted-foreground/40 dark:bg-[#232328]',
              empty: 'bg-white dark:bg-[#232328]',
              rangeBetween: 'bg-[#c5a059]/25 text-fd-foreground',
              rangeHovering: 'bg-[#c5a059]/25 text-fd-foreground',
            },
            monthsGrid: 'bg-transparent',
            monthButton: 'hover:bg-fd-accent',
            monthButtonUnselected: 'text-fd-foreground',
            yearsGrid: 'bg-transparent',
            yearButton: 'hover:bg-fd-accent',
            yearButtonUnselected: 'text-fd-foreground',
          }}
          onChange={(value) => {
            if (selectionMode === 'range') {
              if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
                setRange(value);
              }
            } else if (selectionMode === 'single') {
              setSingle(value instanceof Date ? value : null);
            } else if (Array.isArray(value)) {
              setMultiple(value);
            }
          }}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-fd-border pt-4 text-xs">
        <span className="font-medium text-fd-muted-foreground">Selected</span>
        <output aria-live="polite" aria-atomic="true" className="font-mono tabular-nums text-fd-foreground">
          {selectedSummary}
        </output>
      </div>
    </section>
  );
}
