export function bindEvent (func) {
    const searchBtn = document.getElementById("locationFormBtn");
    searchBtn.addEventListener("click", async (e) => {
        const locationInput = document.getElementById("locationInput");
        loadData( await func(locationInput.value.trim()));
        locationInput.value = "";
    });
}
export function loadData (data) {
    const container = document.getElementById("display");
    const locationDiv = document.createElement("div");
    const tempDiv = document.createElement("div");
    const tempMinDiv = document.createElement("div");
    const tempMaxDiv = document.createElement("div");
    const uvIndexDiv = document.createElement("div");
    const conditionsDiv = document.createElement("div");
    container.textContent = "";
    locationDiv.textContent = `Location: ${data.location}`;
    tempDiv.textContent = `Temperature: ${data.temp}`;
    tempMinDiv.textContent = `Min Temperature: ${data.tempMin}`;
    tempMaxDiv.textContent = `Max Temperature: ${data.tempMax}`;
    uvIndexDiv.textContent = `UV Index: ${data.uvIndex}`;
    conditionsDiv.textContent = `Conditions: ${data.conditions}`;
    const divs = [locationDiv, tempDiv, tempMinDiv, tempMaxDiv, uvIndexDiv, conditionsDiv];
    divs.forEach((div) => {
        container.appendChild(div);
    });
}