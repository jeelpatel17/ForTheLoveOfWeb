function suggestWakeUpTimes(bedtime, cycles) {
    // Assuming a sleep cycle is 90 minutes
    const sleepCycleDuration = 90;

    // Convert bedtime to minutes since midnight
    const bedtimeMinutes = convertToMinutes(bedtime);

    const suggestedTimes = [];

    for (let i = 1; i <= cycles; i++) {
        // Calculate the wake-up time after i complete sleep cycles
        const totalSleepDuration = i * sleepCycleDuration;
        const wakeTimeMinutes = bedtimeMinutes + totalSleepDuration;

        // Convert wake time from minutes since midnight to HH:MM format
        const wakeTimeHHMM = convertToHHMM(wakeTimeMinutes);

        suggestedTimes.push(wakeTimeHHMM);
    }

    return suggestedTimes;
}

function convertToMinutes(time) {
    // Split the time string into hours and minutes
    let parts = time.split(':');
    let hours = parseInt(parts[0]);
    let minutes = parseInt(parts[1]);

    // Convert hours and minutes to minutes since midnight
    return hours * 60 + minutes;
}

function convertToHHMM(minutes) {
    // Convert minutes since midnight to HH:MM format
    let hours = Math.floor(minutes / 60);
    let minutesPart = minutes % 60;
if (hours >= 24) {
        hours -= 24;
    }
    // Format hours and minutes to ensure leading zeros if necessary
    let hoursStr = hours.toString().padStart(2, '0');
    let minutesStr = minutesPart.toString().padStart(2, '0');

    return hoursStr + ':' + minutesStr;
}

// Example usage
let bedtime = "22:00"; // 10:00 PM
let cycles = 5; // Number of sleep cycles

let suggestedWakeUpTimes = suggestWakeUpTimes(bedtime, cycles);
console.log("Suggested wake-up times after", cycles, "cycles:", suggestedWakeUpTimes);
