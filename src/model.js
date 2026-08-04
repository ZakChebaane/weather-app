const APIKey = "MDBETHJS3D2TVQQCV6B362Y46";
const URL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

export async function getWeatherData (location, isFahrenheit) {
    try {
        const response = await fetch(`${URL}${location}/?key=${APIKey}`);
        return (processWeatherData(await response.json(), location, isFahrenheit));
    } catch (error) {
        console.error(error);
    }
}
function processWeatherData (data, location, isFahrenheit) {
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
export function convertTemp (data, isFahrenheit) {
    let temp = data.temp;
    let minTemp = data.tempmin;
    let maxTemp = data.tempmax;
    if (isFahrenheit) {
        temp -= 32;
        temp /= 1.8;
        temp = Math.round(temp * 10) / 10;
        console.log(isFahrenheit)
    } else if (isFahrenheit === false) {
        temp += 32;
        temp *= 1.8;
        temp = Math.round(temp * 10) / 10;
        console.log(isFahrenheit)
    } else {
        console.error("isFahrenheit is neither True or False");
    }
    data.temp = temp;
    data.tempmin = minTemp;
    data.tempmax = maxTemp;
    data.isFahrenheit = !isFahrenheit;
    return data;
}