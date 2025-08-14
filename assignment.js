const { solution } = require('./solution');
const { runTests } = require('./test');

console.log('=== EXAMPLE USAGE ===');
const example1 = {
    '2020-01-01': 4,
    '2020-01-02': 4,
    '2020-01-03': 6,
    '2020-01-04': 8,
    '2020-01-05': 2,
    '2020-01-06': -6,
    '2020-01-07': 2,
    '2020-01-08': -2
};

console.log('Input:', example1);
console.log('Output:', solution(example1));

console.log('\n=== MISSING DAYS EXAMPLE ===');
const example2 = {
    '2020-01-01': 6,
    '2020-01-04': 12,
    '2020-01-05': 14,
    '2020-01-06': 2,
    '2020-01-07': 4
};

console.log('Input:', example2);
console.log('Output:', solution(example2));

console.log('\n');
runTests();
