import type { CalendarClassNames } from './classNames';

export type SelectionMode = 'single' | 'range' | 'multiple';

export interface DateObj {
  date: Date;
  selected: boolean;
  selectable: boolean;
  today: boolean;
  prevMonth: boolean;
  nextMonth: boolean;
  isRangeStart?: boolean;
  isRangeEnd?: boolean;
  isRangeBetween?: boolean;
  isRangeHovering?: boolean;
  isRangeActive?: boolean;
  modifiers?: string[];
}

export interface Calendar {
  firstDayOfMonth: Date;
  lastDayOfMonth: Date;
  month: number;
  year: number;
  weeks: (DateObj | null)[][];
}

export type { CalendarClassNames };
