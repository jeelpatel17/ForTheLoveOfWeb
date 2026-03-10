import { useState } from "react";
import "./App.css";

let times = [];
for (let i = 1; i <= 12; i++) {
  times.push(i);
  times.push(i);
}

for (let i = 0; i < times.length; i++) {
  i % 2 === 0 ? (times[i] = times[i] + ":00") : (times[i] = times[i] + ":30");
}

function App() {
  const [stimes, setStimes] = useState([
    {
      time: "",
      cycles: "",
      hours: "",
    },
  ]);

  function suggestWakeUpTimes() {
    setStimes([
      {
        time: "",
        cycles: "",
        hours: "",
      },
    ]);
    let bedtime = document.getElementById("time").value;
    // Assuming a sleep cycle is 90 minutes
    const sleepCycleDuration = 90;

    // Convert bedtime to minutes since midnight
    const bedtimeMinutes = convertToMinutes(bedtime);

    for (let i = 3; i <= 7; i++) {
      // Calculate the wake-up time after i complete sleep cycles
      const totalSleepDuration = i * sleepCycleDuration;
      const wakeTimeMinutes = bedtimeMinutes + totalSleepDuration;

      // Convert wake time from minutes since midnight to HH:MM format
      const wakeTimeHHMM = convertToHHMM(wakeTimeMinutes);

      setStimes((setStimes) => [
        ...setStimes,
        { time: wakeTimeHHMM, cycles: i, hours: 2 },
      ]);
    }
    console.log(stimes);
  }

  function convertToMinutes(time) {
    let parts = time.split(":"),
      hours = parseInt(parts[0]),
      minutes = parseInt(parts[1]);

    // Convert hours and minutes to minutes since midnight
    return hours * 60 + minutes;
  }

  function convertToHHMM(minutes) {
    let hours = Math.floor(minutes / 60);
    let minutesPart = minutes % 60;
    if (hours >= 12) {
      hours -= 12;
    }
    let hoursStr = hours.toString().padStart(2, "0"),
      minutesStr = minutesPart.toString().padStart(2, "0");

    return hoursStr + ":" + minutesStr;
  }
  suggestWakeUpTimes
  return (
    <div className="App d-flex justify-content-center align-items-center row align-content-center">
      <header className="App-header text-center">
        <h1>REM Sleep Calculator</h1>
        <p>
          by <a href="/">Jeel Patel</a>
        </p>
      </header>
      <div className="container w-25">
        {/* <select>
          <option value={"gobed"}>I plan to go bed at</option>
          <option value={"wakeup"}>I plan to wake up at</option>
        </select> */}
        <select
          id="time"
          class="form-select"
          aria-label="Default select example"
        >
          {[...Array(24)].map((e, i) => (
            <option value={times[i]}>{times[i]}</option>
          ))}
        </select>
        <br />
        <button
          type="button"
          class="btn btn-outline-primary"
          onClick={suggestWakeUpTimes}
        >
          Calculate
        </button>
      </div>
      <div
        id="results"
        className="row row-cols-md-5 g-3 d-flex flex-wrap justify-content-center"
      >
        {stimes.map((elem, key) => {
          return (
            <div className="card" key={key}>
              <div className="card-body">
                <h3 className="card-title">{elem}</h3>
                <p className="card-text">card text</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
