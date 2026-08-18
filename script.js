const searchEl = document.querySelector(".search-box");
const inputEl = document.querySelector("input");
const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const weatherEl = document.querySelector(".description");
const humidityEl = document.querySelector(".humidity");
const windSpeedEl = document.querySelector(".wind-speed");
const weatherIconEl = document.querySelector(".weather-icon");
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function clickHandler(event) {
  event.preventDefault();
  const clickedBtn = event.target.closest("button");
  if (!clickedBtn) return;
  const inputValueEl = inputEl.value;
  const city = inputValueEl.trim();
  if (!city) return;
  getData(
    `${BASE_URL}?q=${city}&appid=50079f2e3bdd6861b752b96ac0249792&units=metric`,
  );
  inputEl.value = ""
}

async function getData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Response status : ${response.status}`);
    }
    const result = await response.json();
    renderHTML(
      result.name,
      result.sys.country,
      result.main.temp,
      result.main.humidity,
      result.weather[0].description,
      result.wind.speed,
      result.weather[0].icon,
    );
  } catch (error) {
    cityEl.textContent = "";
    tempEl.textContent = "";
    weatherEl.textContent = "";
    humidityEl.textContent = "--";
    windSpeedEl.textContent = "--";
    inputEl.value = ""
    alert("We couldn't find your city");
  }
}

function renderHTML(name, country, temp, humidity, weather, speed, icon) {
  cityEl.textContent = `${name}, ${country}`;
  tempEl.textContent = `${temp.toFixed()}°C`;
  weatherEl.textContent = `${weather}`;
  humidityEl.textContent = `${humidity}%`;
  windSpeedEl.textContent = `${Math.round(speed)} km/h`;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

searchEl.addEventListener("click", clickHandler);
