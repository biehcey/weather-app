async function fetchWeather(cityName) {
    const key = "----";
    const url = `http://api.weatherapi.com/v1/current.json?key=${key}&q=${cityName}&aqi=no`;
    try {
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        //console.log(data);
        return [data.current.temp_c, data.current.feelslike_c];
    } catch (error) {
        console.error(error.message);
    }
}
//dom elements
const cityInput = document.querySelector(".city-input");
const searchButton = document.querySelector(".city-button");
const weatherOutput = document.querySelector(".temp-city");


function handleWeatherSearch(){
    const cityName = cityInput.value.trim();
    if(!cityName)
        return;
    fetchWeather(cityName).then((temps) => {
        if(temps){
            const [realTemp, feelsLike] = temps;
            weatherOutput.textContent = `${cityName} has ${realTemp}°C and feels like ${feelsLike}°C`;
        }
        else{
            weatherOutput.textContent = `Could not fetch weather for "${cityName}"`;
        }
    });
    cityInput.value = "";
}
searchButton.addEventListener("click", handleWeatherSearch);
cityInput.addEventListener("keydown", (event) => {
    if(event.key === "Enter") handleWeatherSearch();
});
