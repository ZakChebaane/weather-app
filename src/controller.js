import "./styles.css";
import {getWeatherData, convertTemp} from "./model.js";
import {bindEvent, loadData} from "./view.js";

function switchBtnFunc (data) {
    const newData = convertTemp(data, true);
    loadData(newData, switchBtnFunc);
}

bindEvent(getWeatherData, switchBtnFunc);
