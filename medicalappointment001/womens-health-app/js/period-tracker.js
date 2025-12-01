// This file contains the logic for the period tracker, including calculating the next period and ovulation window based on user input.

document.addEventListener('DOMContentLoaded', function() {
    const lastPeriodInput = document.getElementById('last-period');
    const calculateButton = document.getElementById('calculate');
    const nextPeriodOutput = document.getElementById('next-period');
    const ovulationWindowOutput = document.getElementById('ovulation-window');

    calculateButton.addEventListener('click', function() {
        const lastPeriodDate = new Date(lastPeriodInput.value);
        if (!isNaN(lastPeriodDate)) {
            const cycleLength = 28; // Average cycle length
            const nextPeriodDate = new Date(lastPeriodDate);
            nextPeriodDate.setDate(lastPeriodDate.getDate() + cycleLength);

            const ovulationDate = new Date(lastPeriodDate);
            ovulationDate.setDate(lastPeriodDate.getDate() + cycleLength - 14);

            nextPeriodOutput.textContent = `Estimated Next Period: ${nextPeriodDate.toLocaleDateString()}`;
            ovulationWindowOutput.textContent = `Approximate Ovulation Window: ${ovulationDate.toLocaleDateString()} - ${new Date(ovulationDate.getTime() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString()}`;
            
            // Store the last period date in local storage
            localStorage.setItem('lastPeriodDate', lastPeriodInput.value);
        } else {
            alert('Please enter a valid date.');
        }
    });

    // Load last period date from local storage if available
    const storedLastPeriodDate = localStorage.getItem('lastPeriodDate');
    if (storedLastPeriodDate) {
        lastPeriodInput.value = storedLastPeriodDate;
    }
});