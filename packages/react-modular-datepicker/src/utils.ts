import dayjs from './dayjs';
import type { Calendar, DateObj, SelectionMode } from './types';

export function composeEventHandlers<E extends { defaultPrevented?: boolean } = React.SyntheticEvent>(
    ...fns: (((event: E, ...args: unknown[]) => void) | undefined)[]
) {
    return (event: E, ...args: unknown[]) =>
        fns.some(fn => {
            if (fn) {
                fn(event, ...args);
            }
            return event && event.defaultPrevented;
        });
}


export function subtractMonth({
    calendars,
    offset,
    minDate
}: {
    calendars: Calendar[],
    offset: number,
    minDate?: Date
}): number {
    const firstDay = calendars[0].firstDayOfMonth;
    const newDate = dayjs(firstDay).subtract(offset, 'month');

    if (minDate && newDate.isBefore(dayjs(minDate).startOf('month'))) {
        return dayjs(firstDay).startOf('month').diff(dayjs(minDate).startOf('month'), 'month');
    }
    return offset;
}

export function addMonth({
    calendars,
    offset,
    maxDate
}: {
    calendars: Calendar[],
    offset: number,
    maxDate?: Date
}): number {
    const lastDay = calendars[calendars.length - 1].firstDayOfMonth;
    const newDate = dayjs(lastDay).add(offset, 'month');

    if (maxDate && newDate.isAfter(dayjs(maxDate).startOf('month'))) {
        return dayjs(maxDate).startOf('month').diff(dayjs(lastDay).startOf('month'), 'month');
    }
    return offset;
}

export function getCalendars({
    date,
    selected,
    disabledDates,
    modifiers,
    monthsToDisplay,
    minDate,
    maxDate,
    offset,
    firstDayOfWeek,
    selectionMode,
    hoveredDate
}: {
    date: Date,
    selected?: Date | Date[] | { start?: Date, end?: Date } | null,
    disabledDates?: Date[],
    modifiers?: Record<string, (date: Date, month: number, year: number) => boolean>,
    monthsToDisplay: number,
    minDate?: Date,
    maxDate?: Date,
    offset: number,
    firstDayOfWeek: number,
    selectionMode: SelectionMode,
    hoveredDate?: Date
}): Calendar[] {
    const calendars: Calendar[] = [];
    const startDate = dayjs(date).startOf('month').add(offset, 'month');

    for (let i = 0; i < monthsToDisplay; i++) {
        const currentMonth = startDate.add(i, 'month');
        calendars.push(getMonthData({
            month: currentMonth.month(),
            year: currentMonth.year(),
            selectedDates: selected,
            disabledDates,
            modifiers,
            minDate,
            maxDate,
            firstDayOfWeek,
            selectionMode,
            hoveredDate
        }));
    }

    return calendars;
}

function getMonthData({
    month,
    year,
    selectedDates,
    disabledDates,
    modifiers,
    minDate,
    maxDate,
    firstDayOfWeek,
    selectionMode,
    hoveredDate
}: {
    month: number,
    year: number,
    selectedDates?: Date | Date[] | { start?: Date, end?: Date } | null,
    disabledDates?: Date[],
    modifiers?: Record<string, (date: Date, month: number, year: number) => boolean>,
    minDate?: Date,
    maxDate?: Date,
    firstDayOfWeek: number,
    selectionMode: 'single' | 'range' | 'multiple',
    hoveredDate?: Date
}): Calendar {
    const currentMonth = dayjs().startOf('year').year(year).month(month);
    month = currentMonth.month();
    year = currentMonth.year();

    const daysInMonth = currentMonth.daysInMonth();
    const dates: (DateObj | null)[] = [];

    for (let day = 1; day <= daysInMonth; day++) {
        const date = currentMonth.date(day).toDate();
        const dateObj = createDateObj(date, selectedDates, disabledDates, modifiers, minDate, maxDate, selectionMode, false, hoveredDate, month, year);
        dates.push(dateObj);
    }

    const firstDayOfMonth = currentMonth.startOf('month').toDate();
    const lastDayOfMonth = currentMonth.endOf('month').toDate();

    const frontWeekBuffer = fillFrontWeek({
        firstDayOfMonth,
        minDate,
        maxDate,
        selectedDates,
        disabledDates,
        modifiers,
        firstDayOfWeek,
        selectionMode,
        hoveredDate,
        month,
        year
    });

    const backWeekBuffer = fillBackWeek({
        lastDayOfMonth,
        minDate,
        maxDate,
        selectedDates,
        disabledDates,
        modifiers,
        firstDayOfWeek,
        selectionMode,
        hoveredDate,
        month,
        year
    });

    dates.unshift(...frontWeekBuffer);
    dates.push(...backWeekBuffer);

    const weeks = getWeeks(dates);

    return {
        firstDayOfMonth,
        lastDayOfMonth,
        month,
        year,
        weeks
    };
}

function createDateObj(
    date: Date,
    selectedDates: Date | Date[] | { start?: Date, end?: Date } | null | undefined,
    disabledDates: Date[] | undefined,
    modifiers: Record<string, (date: Date, month: number, year: number) => boolean> | undefined,
    minDate: Date | undefined,
    maxDate: Date | undefined,
    selectionMode: 'single' | 'range' | 'multiple',
    isOutside = false,
    hoveredDate?: Date,
    month?: number,
    year?: number
): DateObj {
    const { selected, isRangeStart, isRangeEnd, isRangeBetween, isRangeHovering, isRangeActive } = isOutside
        ? { selected: false, isRangeStart: false, isRangeEnd: false, isRangeBetween: false, isRangeHovering: false, isRangeActive: false }
        : isSelected(selectedDates, date, selectionMode, hoveredDate);
    const isToday = dayjs(date).isSame(dayjs(), 'day');
    const isPrevMonth = isOutside && dayjs(date).isBefore(dayjs(date).startOf('month'));
    const isNextMonth = isOutside && dayjs(date).isAfter(dayjs(date).endOf('month'));

    const defaultModifiers: Record<string, (d: Date, m: number, y: number) => boolean> = {
        'rmd-day-today': (d: Date) =>
            dayjs(d).isSame(dayjs(), 'day'),
        'rmd-day-outside': (d: Date, m: number) =>
            dayjs(d).month() !== m
    };
    const mergedModifiers: Record<string, (d: Date, m: number, y: number) => boolean> = { ...defaultModifiers, ...modifiers };

    const activeModifiers = Object.keys(mergedModifiers).filter(key =>
        mergedModifiers[key](date, month ?? dayjs(date).month(), year ?? dayjs(date).year())
    );

    if (isToday) activeModifiers.push('today');
    if (isOutside) activeModifiers.push('outside');
    if (isPrevMonth) activeModifiers.push('prev-month');
    if (isNextMonth) activeModifiers.push('next-month');

    return {
        date,
        selected,
        modifiers: activeModifiers,
        selectable: isSelectable(minDate, maxDate, disabledDates, date),
        today: isToday,
        prevMonth: isPrevMonth,
        nextMonth: isNextMonth,
        isRangeStart,
        isRangeEnd,
        isRangeBetween,
        isRangeHovering,
        isRangeActive
    };
}

function fillFrontWeek({
    firstDayOfMonth,
    minDate,
    maxDate,
    selectedDates,
    disabledDates,
    modifiers,
    firstDayOfWeek,
    selectionMode,
    hoveredDate,
    month,
    year
}: {
    firstDayOfMonth: Date,
    minDate?: Date,
    maxDate?: Date,
    selectedDates?: Date | Date[] | { start?: Date, end?: Date } | null,
    disabledDates?: Date[],
    modifiers?: Record<string, (date: Date, month: number, year: number) => boolean>,
    firstDayOfWeek: number,
    selectionMode: SelectionMode,
    hoveredDate?: Date,
    month: number,
    year: number
}): (DateObj | null)[] {
    const dates: (DateObj | null)[] = [];
    const firstDay = (firstDayOfMonth.getDay() + 7 - firstDayOfWeek) % 7;

    let current = dayjs(firstDayOfMonth).subtract(1, 'day');
    for (let i = 0; i < firstDay; i++) {
        const date = current.toDate();
        const dateObj = createDateObj(date, selectedDates, disabledDates, modifiers, minDate, maxDate, selectionMode, true, hoveredDate, month, year);
        dateObj.prevMonth = true;
        dates.unshift(dateObj);
        current = current.subtract(1, 'day');
    }

    return dates;
}

function fillBackWeek({
    lastDayOfMonth,
    minDate,
    maxDate,
    selectedDates,
    disabledDates,
    modifiers,
    firstDayOfWeek,
    selectionMode,
    hoveredDate,
    month,
    year
}: {
    lastDayOfMonth: Date,
    minDate?: Date,
    maxDate?: Date,
    selectedDates?: Date | Date[] | { start?: Date, end?: Date } | null,
    disabledDates?: Date[],
    modifiers?: Record<string, (date: Date, month: number, year: number) => boolean>,
    firstDayOfWeek: number,
    selectionMode: SelectionMode,
    hoveredDate?: Date,
    month: number,
    year: number
}): (DateObj | null)[] {
    const dates: (DateObj | null)[] = [];
    const lastDay = (lastDayOfMonth.getDay() + 7 - firstDayOfWeek) % 7;

    let current = dayjs(lastDayOfMonth).add(1, 'day');
    for (let i = 0; i < 6 - lastDay; i++) {
        const date = current.toDate();
        const dateObj = createDateObj(date, selectedDates, disabledDates, modifiers, minDate, maxDate, selectionMode, true, hoveredDate, month, year);
        dateObj.nextMonth = true;
        dates.push(dateObj);
        current = current.add(1, 'day');
    }

    return dates;
}

function getWeeks(dates: (DateObj | null)[]): (DateObj | null)[][] {
    const weeksLength = Math.ceil(dates.length / 7);
    const weeks: (DateObj | null)[][] = [];
    for (let i = 0; i < weeksLength; i++) {
        weeks[i] = [];
        for (let x = 0; x < 7; x++) {
            weeks[i].push(dates[i * 7 + x]);
        }
    }
    return weeks;
}

function isSelected(
    selectedDates: Date | Date[] | { start?: Date, end?: Date } | null | undefined,
    date: Date,
    selectionMode: 'single' | 'range' | 'multiple',
    hoveredDate?: Date
): { selected: boolean, isRangeStart?: boolean, isRangeEnd?: boolean, isRangeBetween?: boolean, isRangeHovering?: boolean, isRangeActive?: boolean } {
    if (!selectedDates && !hoveredDate) return { selected: false };

    const d = dayjs(date);

    if (selectionMode === 'single' && selectedDates instanceof Date) {
        return { selected: d.isSame(dayjs(selectedDates), 'day') };
    }

    if (selectionMode === 'multiple' && Array.isArray(selectedDates)) {
        return { selected: selectedDates.some(sd => d.isSame(dayjs(sd), 'day')) };
    }

    if (selectionMode === 'range') {
        const range = (selectedDates && typeof selectedDates === 'object' && !(selectedDates instanceof Date) && !Array.isArray(selectedDates)) ? (selectedDates as { start?: Date, end?: Date }) : { start: undefined, end: undefined };
        const { start, end } = range;

        let isStart = start ? d.isSame(dayjs(start), 'day') : false;
        let isEnd = end ? d.isSame(dayjs(end), 'day') : false;
        const isBetween = (start && end) ? (d.isAfter(dayjs(start), 'day') && d.isBefore(dayjs(end), 'day')) : false;

        let isHovering = false;
        if (start && !end && hoveredDate) {
            const h = dayjs(hoveredDate);
            const s = dayjs(start);
            if (h.isAfter(s, 'day')) {
                isHovering = (d.isAfter(s, 'day') && d.isBefore(h, 'day')) || d.isSame(h, 'day');
                if (d.isSame(h, 'day')) isEnd = true;
            } else if (h.isBefore(s, 'day')) {
                isHovering = (d.isAfter(h, 'day') && d.isBefore(s, 'day')) || d.isSame(h, 'day');
                if (d.isSame(h, 'day')) {
                    isStart = true;
                }
                if (d.isSame(s, 'day')) {
                    isStart = false;
                    isEnd = true;
                }
            }
        }

        const isRangeActive = !!(
            (start && end && !dayjs(start).isSame(dayjs(end), 'day')) ||
            (start && !end && hoveredDate && !dayjs(start).isSame(dayjs(hoveredDate), 'day'))
        );

        return {
            selected: isStart || isEnd || isBetween,
            isRangeStart: isStart,
            isRangeEnd: isEnd,
            isRangeBetween: isBetween,
            isRangeHovering: isHovering,
            isRangeActive
        };
    }

    if (Array.isArray(selectedDates) && selectedDates.length === 1 && selectionMode === 'single') {
        return { selected: d.isSame(dayjs(selectedDates[0]), 'day') };
    }

    return { selected: false };
}

function isSelectable(minDate: Date | undefined, maxDate: Date | undefined, disabledDates: Date[] | undefined, date: Date): boolean {
    const d = dayjs(date);
    const isMinDateInvalid = minDate && d.isBefore(dayjs(minDate), 'day');
    const isMaxDateInvalid = maxDate && d.isAfter(dayjs(maxDate), 'day');
    const isDisabled = disabledDates?.some(disabledDate => d.isSame(dayjs(disabledDate), 'day'));
    return !isMinDateInvalid && !isMaxDateInvalid && !isDisabled;
}

export function isBackDisabled({
    calendars,
    minDate
}: {
    calendars: Calendar[],
    minDate?: Date
}): boolean {
    if (!minDate) {
        return false;
    }
    const firstDay = calendars[0].firstDayOfMonth;
    return dayjs(firstDay).isSame(dayjs(minDate), 'month') || dayjs(firstDay).isBefore(dayjs(minDate), 'month');
}

export function isForwardDisabled({
    calendars,
    maxDate
}: {
    calendars: Calendar[],
    maxDate?: Date
}): boolean {
    if (!maxDate) {
        return false;
    }
    const lastDay = calendars[calendars.length - 1].firstDayOfMonth;
    return dayjs(lastDay).isSame(dayjs(maxDate), 'month') || dayjs(lastDay).isAfter(dayjs(maxDate), 'month');
}
