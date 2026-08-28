# Vue Responsive Dashboard

A responsive dashboard built with Vue 3 and Vite. This project includes a unit testing suite for important UI components and dashboard functionality.

## Technologies
- Vue 3
- Vite
- Vitest
- Vue Test Utils
- JSDOM

## Installation

```bash
npm install
```

## Run the Application

```bash
npm run dev
```

## Run Unit Tests

Watch mode:

```bash
npm run test
```

Run all tests once:

```bash
npm run test:run
```

## Tested Components
- `StatCard` – prop rendering and positive/negative trends.
- `Navbar` – rendering and sidebar toggle event.
- `Sidebar` – open state, overlay and close events.
- `ActivityList` – activity rendering and empty data.
- `UserTable` – user rows, status classes and empty data.
- `WeeklyOverview` – chart rendering and empty data handling.
- `Dashboard` – integration of the major dashboard sections.

## Test Structure

```text
tests/
└── unit/
    ├── ActivityList.spec.js
    ├── Dashboard.spec.js
    ├── Navbar.spec.js
    ├── Sidebar.spec.js
    ├── StatCard.spec.js
    ├── UserTable.spec.js
    └── WeeklyOverview.spec.js
```

## Quality Assurance

The test suite covers rendering, props, emitted events, conditional classes, integration and edge cases. An empty chart-data edge case was also identified and handled safely in `WeeklyOverview.vue`.

See `TESTING_REPORT.md` for the detailed testing summary, issues identified and lessons learned.
