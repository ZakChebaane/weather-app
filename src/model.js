const APIKey = "MDBETHJS3D2TVQQCV6B362Y46";
const URL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

export async function getWeatherData (location) {
    try {
        const response = await fetch(`${URL}${location}/?key=${APIKey}`);
        return (processWeatherData(await response.json(), location));
    } catch (error) {
        console.error(error);
    }
}
function processWeatherData (data, location) {
    const todayData = data.days[0];
    const weatherData = {
        "location": location,
        "temp": todayData.temp,
        "tempMin": todayData.tempmin,
        "tempMax": todayData.tempmax,
        "uvIndex": todayData.uvindex,
        "conditions": todayData.conditions,
        "isFahrenheit": true,
    };
    // TODO: this is only run when you press the search button, you need to make it update isFahrenheit when you press the switch button
    return weatherData;
}
export function convertTemp (data) {
    let temp = data.temp;
    let minTemp = data.tempMin;
    let maxTemp = data.tempMax;
    let temps = [temp, minTemp, maxTemp];
    if (data.isFahrenheit) {
        for (let i = 0; i < temps.length; i++) {
            temps[i] -= 32;
            temps[i] /= 1.8;
            temps[i] = Math.round(temps[i] * 10) / 10;
        }
    } else if (data.isFahrenheit === false) {
        for (let i = 0; i < temps.length; i++) {
            temps[i] *= 1.8;
            temps[i] += 32;
            temps[i] = Math.round(temps[i] * 10) / 10;
        };
    } else {
        console.error("isFahrenheit is neither True or False");
    }
    data.temp = temps[0];
    data.tempMin = temps[1];
    data.tempMax = temps[2];
    data.isFahrenheit = !data.isFahrenheit;
    return data;
}