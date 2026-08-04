export function bindEvent (getWeatherData, switchBtnFunc, isFahrenheit) {
    const searchBtn = document.getElementById("locationFormBtn");
    searchBtn.addEventListener("click", async (e) => {
        const locationInput = document.getElementById("locationInput");
        loadData( await getWeatherData(locationInput.value.trim(), isFahrenheit), switchBtnFunc, isFahrenheit);
        locationInput.value = "";
    });
}
export function loadData (data, switchBtnFunc, isFahrenheit) {
    const container = document.getElementById("display");
    const locationDiv = document.createElement("div");
    const tempDiv = document.createElement("div");
    const tempMinDiv = document.createElement("div");
    const tempMaxDiv = document.createElement("div");
    const uvIndexDiv = document.createElement("div");
    const conditionsDiv = document.createElement("div");
    const switchBtn = document.createElement("button");
    switchBtn.id = "switch-btn";
    switchBtn.textContent = "Switch";
    container.textContent = "";
    locationDiv.textContent = `Location: ${data.location}`;
    tempDiv.textContent = `Temperature: ${data.temp}`;
    tempMinDiv.textContent = `Min Temperature: ${data.tempMin}`;
    tempMaxDiv.textContent = `Max Temperature: ${data.tempMax}`;
    uvIndexDiv.textContent = `UV Index: ${data.uvIndex}`;
    conditionsDiv.textContent = `Conditions: ${data.conditions}`;
    const divs = [locationDiv, tempDiv, tempMinDiv, tempMaxDiv, uvIndexDiv, conditionsDiv, switchBtn];
    divs.forEach((div) => {
        container.appendChild(div);
    });
    switchBtn.addEventListener("click", () => switchBtnFunc(data, isFahrenheit));
}