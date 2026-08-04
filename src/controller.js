import "./styles.css";
import {getWeatherData} from "./model.js";
import {bindEvent} from "./view.js";

bindEvent(getWeatherData);
