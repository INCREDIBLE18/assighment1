# Day Aggregator Solution

## Description
This project transforms a dictionary with date keys (YYYY-MM-DD format) and integer values into a new dictionary that aggregates values by day of the week.

## Features
- Groups values by day of the week (Mon-Sun)
- Sums all values for each day
- For missing days, calculates the average of adjacent days
- Handles negative values and edge cases

## Requirements
- Input must contain at least Monday and Sunday entries
- Date keys: range [1970-01-01..2100-01-01]
- Values: integers [-1,000,000..1,000,000]

## Usage

```javascript
const result = solution({
    '2020-01-01': 4,
    '2020-01-02': 4,
    '2020-01-03': 6,
    '2020-01-04': 8,
    '2020-01-05': 2,
    '2020-01-06': -6,
    '2020-01-07': 2,
    '2020-01-08': -2
});

console.log(result);
// Output: { Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 }
```

## Running

```bash
node assignment.js
```

## Test Cases

The solution includes tests for:
- Basic functionality with all days present
- Missing day interpolation
- Edge cases (only Mon and Sun)
- Multiple entries for same day
- Negative values
- Large values within range

## Algorithm

Time Complexity: O(n + k) where n = input entries, k = missing days  
Space Complexity: O(1) for fixed 7 days

The algorithm aggregates values by day of week, then interpolates missing days using adjacent day averages.
