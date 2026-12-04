const url = "https://api.open-meteo.com/v1/forecast?latitude=32.52515&longitude=-93.74895&hourly=temperature_2m&current=temperature_2m,wind_speed_10m,is_day,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit";

const button = document.getElementById("check-btn");
const weatherArea = document.getElementById("weather");

async function getWeather() {
  weatherArea.textContent = "";
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
  console.log("Wind:", data.current.wind_speed_10m);

  // Temp
  const temp = document.createElement("p");
  temp.className = "fs-4";
  temp.textContent = "Temperature: " + data.current.temperature_2m + " " + data.current_units.temperature_2m;

  weatherArea.appendChild(temp);

  // Wind speed
  const wind = document.createElement("p");
  wind.className = "fs-4";
  wind.textContent = "Wind: " + data.current.wind_speed_10m + " " + data.current_units.wind_speed_10m;

  weatherArea.appendChild(wind);

  // Time
  const time = document.createElement("p");
  time.className = "fs-4";
  time.textContent = "Time: " + data.current.time;

  weatherArea.appendChild(time);
}

button.addEventListener("click", getWeather);