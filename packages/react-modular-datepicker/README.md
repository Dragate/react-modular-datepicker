# react-modular-datepicker

[![npm version](https://badgen.net/npm/v/react-modular-datepicker?color=212121)](https://www.npmjs.com/package/react-modular-datepicker)
[![license](https://badgen.net/npm/license/react-modular-datepicker?color=212121)](https://github.com/Dragate/react-modular-datepicker/blob/main/LICENSE)

A modular, lightweight, and type-safe React datepicker library. Whether you need a fully-featured calendar component or a headless hook to build your own UI, `react-modular-datepicker` has you covered.

<p align="center">
  <img src="https://react-modular-datepicker.vercel.app/opengraph-image" alt="react-modular-datepicker preview" width="800" />
</p>

## Features

- 🏗️ **Headless & Modular**: Use the `useDates` hook for complete control over your UI, or the `Calendar` component for a ready-to-use setup.
- 🪶 **Lightweight**: Small footprint keeps date selection lean in React apps.
- 🛡️ **Type-safe**: Written in TypeScript for a great developer experience.
- 🎨 **Fully Customizable**: Style everything via Tailwind CSS or custom class names.
- 🌍 **Localized**: Custom translations and control over the first day of the week.
- ⚡ **Feature-rich**: Single, multiple, and range selection modes, min/max dates, disabled dates, and more.

---

## Installation

```bash
npm install react-modular-datepicker
# or
pnpm add react-modular-datepicker
# or
yarn add react-modular-datepicker
```

> **Note**: Day.js is installed automatically as a dependency. The component accepts and returns native JavaScript `Date` values.

Import the named exports you use from `react-modular-datepicker`. Bundlers that support ESM tree-shaking can omit unused components and utilities. The stylesheet is separate; import it when using the styled components.

---

## Quick Start

### `Calendar` Component

```tsx
import { Calendar } from 'react-modular-datepicker';
import 'react-modular-datepicker/dist/index.css';

export function App() {
  return <Calendar onChange={(date) => console.log(date)} />;
}
```

### `useDates` Hook (Headless)

```tsx
import { useDates } from 'react-modular-datepicker';

export function CustomCalendar() {
  const { calendars, getDateProps, getBackProps, getForwardProps } = useDates({
    selectionMode: 'single',
  });

  const calendar = calendars[0];
  if (!calendar) return null;

  return (
    <div>
      <div className="flex justify-between">
        <button {...getBackProps({ calendars })}>Prev</button>
        <span>{calendar.year} - {calendar.month + 1}</span>
        <button {...getForwardProps({ calendars })}>Next</button>
      </div>
      <div className="grid grid-cols-7">
        {calendar.weeks.flat().map((dateObj, i) => (
          dateObj ? (
            <button key={i} {...getDateProps({ dateObj })}>
              {dateObj.date.getDate()}
            </button>
          ) : <div key={i} />
        ))}
      </div>
    </div>
  );
}
```

---

## Contributing

See the [contributing guide](https://github.com/Dragate/react-modular-datepicker/blob/main/.github/CONTRIBUTING.md) for project setup, development commands, testing, and contribution guidelines.

---

## License

MIT
