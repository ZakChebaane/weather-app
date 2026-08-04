export function bindEvent (getWeatherData, switchBtnFunc) {
    const searchBtn = document.getElementById("locationFormBtn");
    searchBtn.addEventListener("click", async (e) => {
        const locationInput = document.getElementById("locationInput");
        loadData( await getWeatherData(locationInput.value.trim()), switchBtnFunc);
        locationInput.value = "";
    });
}
export function loadData (data, switchBtnFunc) {
    const container = document.getElementById("display");
    const locationDiv = document.createElement("div");
    const tempDiv = document.createElement("div");
    const tempMinDiv = document.createElement("div");
    const tempMaxDiv = document.createElement("div");
    const uvIndexDiv = document.createElement("div");
    const conditionsDiv = document.createElement("div");
    const switchBtn = document.createElement("button");
    switchBtn.id = "switch-btn";
    switchBtn.textContent = `${data.isFahrenheit ? "°C" : "°F"}`;
    container.textContent = "";
    locationDiv.textContent = `Location: ${data.location}`;
    tempDiv.textContent = `Temperature: ${data.temp}${data.isFahrenheit ? "°F" : "°C"}`;
    tempMinDiv.textContent = `Min Temperature: ${data.tempMin}${data.isFahrenheit ? "°F" : "°C"}`;
    tempMaxDiv.textContent = `Max Temperature: ${data.tempMax}${data.isFahrenheit ? "°F" : "°C"}`;
    uvIndexDiv.textContent = `UV Index: ${data.uvIndex}`;
    conditionsDiv.textContent = `Conditions: ${data.conditions}`;
    const divs = [locationDiv, tempDiv, tempMinDiv, tempMaxDiv, uvIndexDiv, conditionsDiv, switchBtn];
    divs.forEach((div) => {
        container.appendChild(div);
    });
    switchBtn.addEventListener("click", () => switchBtnFunc(data));
}