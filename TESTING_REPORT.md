# Unit Testing & Quality Assurance Report

## Project
Vue Responsive Dashboard

## Testing Tools
- Vue Test Utils for mounting and interacting with Vue components.
- Vitest as the test runner and assertion framework.
- JSDOM as the browser-like test environment.

## Components and Test Cases

### StatCard
- Renders title, value and percentage change.
- Applies the negative trend class and downward indicator for negative data.

### Navbar
- Renders the dashboard heading.
- Emits `toggle-sidebar` when the menu button is clicked.

### Sidebar
- Applies the `open` class and displays the overlay when opened.
- Emits `close` from both the close button and overlay.

### ActivityList
- Renders supplied activity records.
- Handles an empty activity list without rendering activity items.

### UserTable
- Renders multiple user rows and correct status classes.
- Handles an empty users array.

### WeeklyOverview
- Creates one chart bar per supplied value.
- Handles an empty data set without generating invalid bar heights.

### Dashboard
- Verifies integration of four statistic cards and the chart, activity and table sections.

## Issue Identified and Fixed
During edge-case testing, the weekly chart was reviewed for an empty `values` array. Calling `Math.max(...[])` produces an invalid value, which could lead to invalid percentage calculations. The component was improved so an empty array uses `0` as the maximum and bar height calculations safely return `0%` when appropriate.

## Insights Gained
The tests show that component testing is most effective when both normal behavior and edge cases are included. Props, conditional classes and emitted events can be tested independently, while the Dashboard test provides confidence that the major components work together. Automated tests also make later changes safer because regressions can be detected quickly.

## Quality Assurance Process
1. Identify important components and user interactions.
2. Define expected output and events.
3. Write normal-case tests.
4. Add empty-data and state-based edge cases.
5. Run the complete test suite.
6. Fix issues revealed by the tests.
7. Re-run tests to confirm expected behavior.
