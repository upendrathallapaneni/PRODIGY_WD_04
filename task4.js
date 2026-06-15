// --- CONFIGURATION ---
// Go to openweathermap.org, sign up for a free account, and get an API key.
// Replace the string below with your actual 32-character API key string.
const API_KEY = "YOUR_OPENWEATHER_API_KEY";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// --- DOM ELEMENT SELECTORS ---
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const geoBtn = document.getElementById('geoBtn');
const weatherInfo = document.getElementById('weatherInfo');
const errorMsg = document.getElementById('errorMsg');

const cityName = document.getElementById('cityName');
const dateTime = document.getElementById('dateTime');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');

// --- EVENT LISTENERS ---
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) fetchWeatherByCity(city);
});

// Allow triggering search by clicking the Enter Key natively inside the input field
cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) fetchWeatherByCity(city);
    }
});

geoBtn.addEventListener('click', getUserLocation);

// --- CORE FUNCTIONS ---

// Method 1: Fetch data based on string city search values
async function fetchWeatherByCity(city) {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    await callWeatherAPI(url);
}

// Method 2: Request device hardware locations securely
function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async(position) => {
                const { latitude, longitude } = position.coords;
                const url = `${BASE_URL}?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`;
                await callWeatherAPI(url);
            },
            () => {
                showError("Location access denied. Please type a city name.");
            }
        );
    } else {
        showError("Geolocation is not supported by this browser.");
    }
}

// Primary Abstract Fetch Execution Block
async function callWeatherAPI(url) {
    try {
        // Reset state layout frames
        errorMsg.style.display = 'none';

        const response = await fetch(url);
        if (!response.ok) throw new Error("City data profile missing");

        const data = await response.json();
        renderWeatherData(data);
    } catch (error) {
        showError("Could not retrieve weather metadata. Try checking your spelling or API key configuration.");
    }
}

// Map parameters and inject them dynamically inside target DOM containers
function renderWeatherData(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temperature.textContent = Math.round(data.main.temp);
    description.textContent = data.weather[0].description;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    pressure.textContent = `${data.main.pressure} hPa`;

    // Wire OpenWeatherMap asset servers to our display icon placeholder
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // Set dynamic human-readable time strings
    dateTime.textContent = getCurrentFormattedDate();

    // Smooth transition visibility adjustments
    weatherInfo.style.display = 'block';
}

function showError(message) {
    weatherInfo.style.display = 'none';
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
}

// Helper to formulate real-time display strings
function getCurrentFormattedDate() {
    const options = { weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: true };
    return new Date().toLocaleDateString('en-US', options);
}