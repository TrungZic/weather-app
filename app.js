const API_KEY = "1b43fbc276802f8eb560f8572fbe7d56";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");
const unitSelect = document.getElementById("unitSelect");

const weatherBox = document.getElementById("weatherBox");
const errorMsg = document.getElementById("errorMsg");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const description = document.getElementById("description");
const temp = document.getElementById("temp");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

async function getWeatherByCity(city, units = "metric") {
  try {
    errorMsg.classList.add("hidden");
    const res = await fetch(
      `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${units}&lang=vi`
    );
    if (!res.ok) {
      if (res.status === 404) throw new Error("Không tìm thấy thành phố này.");
      throw new Error("Có lỗi xảy ra. Mã lỗi: " + res.status);
    }
    const data = await res.json();
    showWeather(data, units);
  } catch (err) {
    showError(err.message);
  }
}

async function getWeatherByLocation(lat, lon, units = "metric") {
  try {
    const res = await fetch(
      `${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}&lang=vi`
    );
    const data = await res.json();
    showWeather(data, units);
  } catch (err) {
    showError("Không thể lấy dữ liệu thời tiết!");
  }
}

function showWeather(data, units) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  description.textContent = data.weather[0].description;
  temp.textContent = `${Math.round(data.main.temp)} ${units === "metric" ? "°C" : "°F"}`;
  feelsLike.textContent = `${Math.round(data.main.feels_like)} ${units === "metric" ? "°C" : "°F"}`;
  humidity.textContent = data.main.humidity;
  wind.textContent = data.wind.speed;
  weatherIcon.src = `https://openweathermap.org/img/w/${data.weather[0].icon}.png`;
  weatherBox.classList.remove("hidden");
}

function showError(message) {
  weatherBox.classList.add("hidden");
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}

// Sự kiện
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeatherByCity(city, unitSelect.value);
  else showError("Vui lòng nhập tên thành phố!");
});

geoBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        getWeatherByLocation(pos.coords.latitude, pos.coords.longitude, unitSelect.value);
      },
      () => showError("Không thể lấy vị trí của bạn!")
    );
  } else {
    showError("Trình duyệt không hỗ trợ định vị!");
  }
});

// Nhấn Enter để tìm
cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchBtn.click();
});
