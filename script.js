const apiKey = "e5be8770a092e0f8e9eae5b5718d6030";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const forecastContainer = document.getElementById("forecastContainer");
const recentSearches = document.getElementById("recentSearches");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    getWeather(city);
    getForecast(city);
    saveSearch(city);

    cityInput.value = "";
});

async function getWeather(city) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {

        weatherCard.innerHTML =
            `<h3>${error.message}</h3>`;

        forecastContainer.innerHTML = "";
    }
}

function displayWeather(data) {

    const cityName = data.name;
    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;
    const weather = data.weather[0].main;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    weatherCard.innerHTML = `
        <h2>${cityName}</h2>

        <img
        src="https://openweathermap.org/img/wn/${icon}@2x.png"
        alt="weather icon">

        <h3>${temp} °C</h3>

        <p>${description}</p>

        <p>Humidity: ${humidity}%</p>

        <p>Wind Speed: ${wind} m/s</p>
    `;

    changeBackground(weather);
}

async function getForecast(city) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        displayForecast(data);

    } catch (error) {

        console.log(error);

    }
}

function displayForecast(data) {

    forecastContainer.innerHTML = "";

    const forecastData = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
    );

    forecastData.forEach(day => {

        const date = new Date(day.dt_txt);

        forecastContainer.innerHTML += `
            <div class="forecast-card">

                <h4>
                    ${date.toLocaleDateString()}
                </h4>

                <img
                src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">

                <p>${day.main.temp} °C</p>

                <p>${day.weather[0].main}</p>

            </div>
        `;
    });
}

function changeBackground(weather) {

    switch (weather) {

        case "Clear":
            document.body.style.background =
                "linear-gradient(to right,#f6d365,#fda085)";
            break;

        case "Clouds":
            document.body.style.background =
                "linear-gradient(to right,#bdc3c7,#2c3e50)";
            break;

        case "Rain":
            document.body.style.background =
                "linear-gradient(to right,#4b79a1,#283e51)";
            break;

        case "Thunderstorm":
            document.body.style.background =
                "linear-gradient(to right,#232526,#414345)";
            break;

        case "Snow":
            document.body.style.background =
                "linear-gradient(to right,#e6dada,#274046)";
            break;

        default:
            document.body.style.background =
                "#4facfe";
    }
}

function saveSearch(city) {

    let searches =
        JSON.parse(localStorage.getItem("cities")) || [];

    if (!searches.includes(city)) {

        searches.push(city);

        localStorage.setItem(
            "cities",
            JSON.stringify(searches)
        );
    }

    loadSearches();
}

function loadSearches() {

    const searches =
        JSON.parse(localStorage.getItem("cities")) || [];

    recentSearches.innerHTML = "<h3>Recent Searches</h3>";

    searches.forEach(city => {

        const btn =
            document.createElement("button");

        btn.innerText = city;

        btn.classList.add("recent-btn");

        btn.addEventListener("click", () => {

            getWeather(city);
            getForecast(city);

        });

        recentSearches.appendChild(btn);
    });
}

loadSearches();

getWeather("Pune");
getForecast("Pune");