import "./styles.css";
import {getWeatherData, convertTemp} from "./model.js";
import {bindEvent, loadData} from "./view.js";

function switchBtnFunc (data, isFahrenheit) {
    const newData = convertTemp(data, data.isFahrenheit);
    loadData(newData, switchBtnFunc);
}

bindEvent(getWeatherData, switchBtnFunc, true);
