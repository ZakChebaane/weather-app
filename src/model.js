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
    };
    return weatherData;
}
export function convertTemp (data, isFahrenheit) {
    let temp = data.temp;
    let minTemp = data.tempmin;
    let maxTemp = data.tempmax;
    if (isFahrenheit) {
        temp -= 32;
        temp /= 1.8;
    } else if (!isFahrenheit) {
        temp += 32;
        temp *= 1.8;
    }
    data.temp = temp;
    data.tempmin = minTemp;
    data.tempmax = maxTemp;
    return data;
}