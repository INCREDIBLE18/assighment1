function solution(D) {
    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    let totals = {};
    let hasValues = {};
    
    weekdays.forEach(day => {
        totals[day] = 0;
        hasValues[day] = false;
    });
    
    Object.entries(D).forEach(([dateString, val]) => {
        let date = new Date(dateString);
        let dayIdx = (date.getDay() + 6) % 7;
        let dayName = weekdays[dayIdx];
        
        totals[dayName] += val;
        hasValues[dayName] = true;
    });
    
    let missingDays = weekdays.filter(day => !hasValues[day]);
    
    missingDays.forEach(day => {
        let idx = weekdays.indexOf(day);
        let prevIdx = (idx - 1 + 7) % 7;
        let nextIdx = (idx + 1) % 7;
        
        while (!hasValues[weekdays[prevIdx]] && prevIdx !== idx) {
            prevIdx = (prevIdx - 1 + 7) % 7;
        }
        
        while (!hasValues[weekdays[nextIdx]] && nextIdx !== idx) {
            nextIdx = (nextIdx + 1) % 7;
        }
        
        let prev = totals[weekdays[prevIdx]];
        let next = totals[weekdays[nextIdx]];
        totals[day] = Math.round((prev + next) / 2);
    });
    
    return totals;
}

module.exports = { solution };
