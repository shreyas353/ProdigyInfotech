// ✅ Replace with your real OpenWeatherMap API key
const apiKey = "a1efc170af4cea6ddb2350ecb51f7068"; // <--- Paste your key as a string
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const errorMessage = document.getElementById("errorMessage");

// Fetch weather by city
function getWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

// Fetch weather by coordinates
function getWeatherByLocation(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

// Fetch & display weather data
function fetchWeather(url) {
  weatherResult.innerHTML = "";
  errorMessage.textContent = "";

  fetch(url)
    .then((res) => {
      if (!res.ok) {
        return res.json().then((data) => {
          throw new Error(data.message || "Unable to fetch weather data.");
        });
      }
      return res.json();
    })
    .then((data) => {
      const { name, sys, weather, main } = data;
      const icon = weather[0].icon;
      const description = weather[0].description;
      const temperature = main.temp;

      weatherResult.innerHTML = `
        <h2>📍 ${name}, ${sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
        <p><strong>${description.toUpperCase()}</strong></p>
        <p>🌡 Temperature: ${temperature}°C</p>
      `;
    })
    .catch((err) => {
      errorMessage.innerHTML = `❌ ${err.message}. Please check the city name or API key.`;
    });
}

// Event listeners
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeatherByCity(city);
  } else {
    errorMessage.textContent = "Please enter a city name.";
  }
});

locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        getWeatherByLocation(position.coords.latitude, position.coords.longitude);
      },
      () => {
        errorMessage.textContent = "Location access denied.";
      }
    );
  } else {
    errorMessage.textContent = "Geolocation not supported.";
  }
});
