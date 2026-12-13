import dayjs from './dayjs';

export interface Translations {
  months: string[];
  weekdays: string[];
  back: string;
  forward: string;
  selectMonth?: string;
  selectYear?: string;
}

export function getDefaults(locale?: string): Translations {
  const localeDayjs = locale ? dayjs().locale(locale) : dayjs();
  const localeData = localeDayjs.localeData();

  return {
    months: localeData.months(),
    weekdays: localeData.weekdaysShort().map(day => day.toUpperCase()),
    back: 'Previous month',
    forward: 'Next month',
    selectMonth: 'Select month',
    selectYear: 'Select year'
  };
}

export function getTranslations(
    locale?: string,
    custom?: Partial<Translations>
): Translations {
  const base = getDefaults(locale);
  return { ...base, ...custom };
}
