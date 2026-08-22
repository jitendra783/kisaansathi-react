import "./AirQuality.css";

import { airQuality } from "./airQualityData";

import {
    WiDust,
    WiSmoke,
    WiStrongWind
} from "react-icons/wi";

import {
    FaLeaf,
    FaLungs
} from "react-icons/fa";

export default function AirQuality(){

return(

<section className="aqi-section">

<div className="aqi-header">

<span className="aqi-tag">

🌿 Air Quality

</span>

<h2>

Air Quality Index (AQI)

</h2>

<p>

Monitor pollution levels to plan outdoor farming activities.

</p>

</div>

<div className="aqi-container">

<div className="aqi-left">

<div
className="aqi-circle"
style={{
borderColor:airQuality.color
}}
>

<h1>{airQuality.aqi}</h1>

<span>{airQuality.category}</span>

</div>

<p>

{airQuality.description}

</p>

</div>

<div className="aqi-right">

<div className="pollution-card">

<WiDust/>

<div>

<h4>PM2.5</h4>

<span>{airQuality.pm25} µg/m³</span>

</div>

</div>

<div className="pollution-card">

<WiSmoke/>

<div>

<h4>PM10</h4>

<span>{airQuality.pm10} µg/m³</span>

</div>

</div>

<div className="pollution-card">

<FaLungs/>

<div>

<h4>NO₂</h4>

<span>{airQuality.no2} µg/m³</span>

</div>

</div>

<div className="pollution-card">

<WiStrongWind/>

<div>

<h4>O₃</h4>

<span>{airQuality.o3} µg/m³</span>

</div>

</div>

</div>

</div>

<div className="aqi-advisory">

<FaLeaf/>

<div>

<h3>Farming Recommendation</h3>

<p>

Excellent air quality today. Safe for irrigation,
crop inspection, fertilizer application and
field work.

</p>

</div>

</div>

</section>

)

}