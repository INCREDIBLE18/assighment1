const { solution } = require('./solution');

function runTests() {
    console.log('Running tests...\n');
    
    function test1() {
        const input = {
            '2020-01-01': 4,
            '2020-01-02': 4,
            '2020-01-03': 6,
            '2020-01-04': 8,
            '2020-01-05': 2,
            '2020-01-06': -6,
            '2020-01-07': 2,
            '2020-01-08': -2
        };
        
        const expected = {
            'Mon': -6,
            'Tue': 2,
            'Wed': 2,
            'Thu': 4,
            'Fri': 6,
            'Sat': 8,
            'Sun': 2
        };
        
        const result = solution(input);
        console.log('Test 1 - Basic functionality:');
        console.log('Result:', result);
        console.log('Passed:', JSON.stringify(result) === JSON.stringify(expected));
        console.log('');
        return JSON.stringify(result) === JSON.stringify(expected);
    }
    
    function test2() {
        const input = {
            '2020-01-06': 2,
            '2020-01-07': 4,
            '2020-01-08': 6,
            '2020-01-11': 12,
            '2020-01-12': 14
        };
        
        const result = solution(input);
        console.log('Test 2 - Missing days:');
        console.log('Result:', result);
        
        const hasThursday = result.hasOwnProperty('Thu');
        const hasFriday = result.hasOwnProperty('Fri');
        console.log('Has Thursday and Friday:', hasThursday && hasFriday);
        console.log('');
        return hasThursday && hasFriday;
    }
    
    function test3() {
        const input = {
            '2020-01-06': 10,
            '2020-01-12': 30
        };
        
        const result = solution(input);
        console.log('Test 3 - Min requirements (Mon & Sun only):');
        console.log('Result:', result);
        
        const allDaysPresent = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            .every(day => result.hasOwnProperty(day));
        console.log('All days present:', allDaysPresent);
        console.log('');
        return allDaysPresent;
    }
    
    function test4() {
        const input = {
            '2020-01-06': 5,
            '2020-01-13': 3,
            '2020-01-07': 10,
            '2020-01-08': 2,
            '2020-01-09': 4,
            '2020-01-10': 6,
            '2020-01-11': 8,
            '2020-01-12': 1
        };
        
        const expected = {
            'Mon': 8,
            'Tue': 10,
            'Wed': 2,
            'Thu': 4,
            'Fri': 6,
            'Sat': 8,
            'Sun': 1
        };
        
        const result = solution(input);
        console.log('Test 4 - Multiple same days:');
        console.log('Result:', result);
        console.log('Passed:', JSON.stringify(result) === JSON.stringify(expected));
        console.log('');
        return JSON.stringify(result) === JSON.stringify(expected);
    }
    
    function test5() {
        const input = {
            '2020-01-06': -10,
            '2020-01-07': 20,
            '2020-01-08': -5,
            '2020-01-09': 15,
            '2020-01-10': -8,
            '2020-01-11': 25,
            '2020-01-12': -12
        };
        
        const result = solution(input);
        console.log('Test 5 - Negative values:');
        console.log('Result:', result);
        
        const mondayCorrect = result['Mon'] === -10;
        const tuesdayCorrect = result['Tue'] === 20;
        console.log('Values correct:', mondayCorrect && tuesdayCorrect);
        console.log('');
        return mondayCorrect && tuesdayCorrect;
    }
    
    function test6() {
        const input = {
            '2020-01-06': 999999,
            '2020-01-07': -1000000,
            '2020-01-08': 500000,
            '2020-01-09': -250000,
            '2020-01-10': 0,
            '2020-01-11': 750000,
            '2020-01-12': -500000
        };
        
        const result = solution(input);
        console.log('Test 6 - Large values:');
        console.log('Result (truncated):', {
            Mon: result.Mon,
            Tue: result.Tue,
            Fri: result.Fri
        });
        
        const valuesCorrect = result['Mon'] === 999999 && 
                             result['Tue'] === -1000000 &&
                             result['Fri'] === 0;
        console.log('Large values OK:', valuesCorrect);
        console.log('');
        return valuesCorrect;
    }
    
    const results = [
        test1(),
        test2(),
        test3(),
        test4(),
        test5(),
        test6()
    ];
    
    const passed = results.filter(Boolean).length;
    const total = results.length;
    
    console.log(`\nResults: ${passed}/${total} tests passed`);
    
    if (passed === total) {
        console.log('All tests passed!');
    } else {
        console.log('Some tests failed.');
    }
    
    return passed === total;
}

module.exports = { runTests };

if (require.main === module) {
    runTests();
}
