import "./CurrentWeather.css";
import { weather } from "./weatherData";

import {
    WiDayCloudy,
    WiHumidity,
    WiStrongWind,
    WiBarometer,
    WiDaySunny
} from "react-icons/wi";

import { FaLocationDot } from "react-icons/fa6";
import { MdVisibility } from "react-icons/md";

export default function CurrentWeather(){

    return(

<section className="current-weather">

<div className="weather-wrapper">

<div className="left-card">

<div className="location">

<FaLocationDot/>

<span>

{weather.city}, {weather.state}

</span>

</div>

<div className="main-weather">

<WiDayCloudy className="weather-icon"/>

<div>

<h1>{weather.temperature}°C</h1>

<p>{weather.condition}</p>

</div>

</div>

<div className="weather-badge">

Today's Weather

</div>

</div>

<div className="right-card">

<h2>

Know Today's Weather

</h2>

<p>

Get live weather updates, rainfall prediction,
humidity, wind speed and agriculture advisory.

</p>

<div className="metric-grid">

<div>

<WiDaySunny/>

<h4>Feels Like</h4>

<span>{weather.feelsLike}°C</span>

</div>

<div>

<WiHumidity/>

<h4>Humidity</h4>

<span>{weather.humidity}%</span>

</div>

<div>

<WiStrongWind/>

<h4>Wind</h4>

<span>{weather.wind} km/h</span>

</div>

<div>

<WiBarometer/>

<h4>Pressure</h4>

<span>{weather.pressure}</span>

</div>

<div>

<MdVisibility/>

<h4>Visibility</h4>

<span>{weather.visibility} km</span>

</div>

<div>

<WiDaySunny/>

<h4>UV</h4>

<span>{weather.uv}</span>

</div>

</div>

</div>

</div>

</section>

    )

}