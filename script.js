const url = "https://api.open-meteo.com/v1/forecast?latitude=32.52515&longitude=-93.74895&current=precipitation,temperature_2m,wind_speed_10m,is_day&timezone=America%2FChicago&temperature_unit=fahrenheit";
const button = document.getElementById("check-btn");
const weatherArea = document.getElementById("weather");

async function getWeather() {
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
  console.log("Wind:", data.current.wind_speed_10m);

  // Temp 
  const temp = document.createElement("p");
  temp.className = "fs-4";
  temp.textContent = "Temperature: " + data.current.temperature_2m + " " + data.current_units.temperature_2m;
  
  weatherArea.appendChild(temp);
  weather.textContent = "Temperature: " + data.current.temperature_2m + " " +
  data.current_units.temperature_2m + ". Wind: " + data.current.wind_speed_10m + " " +
  data.current_units.wind_speed_10m;
  
}
button.addEventListener("click", getWeather);
