const settingBtn = document.getElementById("setting-btn");
const settingMenu = document.getElementById("setting-menu");

settingBtn.addEventListener("click", () => {
    console.log("SettingMenu Clicked");
    if (settingMenu.style.display === "block") {
        settingMenu.style.display = "none";
    } else {
        settingMenu.style.display = "block";
    }
});

const theme = document.getElementById("theme");

document.body.classList.add("dark");

theme.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark");
    document.body.classList.toggle("dark", !isDark);
    document.body.classList.toggle("light", isDark);
});

const input = document.getElementById("location-input");

getWeather("Raebareli");
input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        city = input.value;
        city = city.charAt(0).toUpperCase() + city.slice(1);
        console.log("Searching for location:", city);
        getWeather(city);
        input.value = "";
    }
});




function getWeather(city) {
    const apiKey = "65b21f53044ac5a6186b1c59ff559c9b";
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            const cityElement = document.querySelector("h1");
            cityElement.innerText = city;

            const currTemp = document.getElementById("curr-temp");
            currTemp.innerText = (data.list[0].main.temp) + "°";

            let minTemp = Infinity;
            let maxTemp = -Infinity;

            for (let i = 0; i < 8; i++) {
                minTemp = Math.min(minTemp, data.list[i].main.temp_min);
                maxTemp = Math.max(maxTemp, data.list[i].main.temp_max);
            }

            document.getElementById("min-temp-value").innerText =
                Math.round(minTemp) + "°";

            document.getElementById("max-temp-value").innerText =
                Math.round(maxTemp) + "°";



        }).catch(err => console.log(err));
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            const feelsLike = document.getElementById("curr-weather");
            feelsLike.innerText = data.weather[0].main;
            document.getElementById("feels-like").innerText =
                data.main.feels_like + "°";

            document.getElementById("humidity").innerText =
                data.main.humidity + "%";

            document.getElementById("pressure").innerText =
                data.main.pressure + " hPa";

            document.getElementById("wind").innerText =
                data.wind.speed + " m/s";

            document.getElementById("sunrise").innerText =
                new Date(data.sys.sunrise * 1000).toLocaleTimeString();

            document.getElementById("sunset").innerText =
                new Date(data.sys.sunset * 1000).toLocaleTimeString();

            document.getElementById("gusts").innerText =
                data.wind.gust + " m/s";
            document.getElementById("visibility").innerText =
                (data.visibility / 1000) + " km";
        });
}

