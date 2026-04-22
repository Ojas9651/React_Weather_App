import { useContext } from "react";
import { WeatherContext } from "./WeatherContext" 

import CloudQueueIcon from '@mui/icons-material/CloudQueue';

const Weather = () => {

    const { data } = useContext(WeatherContext);

    return (
        <>
            {data && Object.keys(data).length == 2 ? (
            <div id="weather-box">
                <h1 style={{fontSize: "25px", fontWeight: "bold", fontFamily: "sans-serif"}}>Current Weather - {data.location.name} ({data.current.temp_c} C) </h1>
                <div id="current-weather">
                    <div>
                        <h4>{data.location.name}</h4>
                        <h4>{data.location.localtime}</h4>
                    </div>
                    <div>
                        <h4>{`${data.current.temp_c} C`}</h4>
                        <h4>{`${data.current.temp_f} F`}</h4>
                    </div>
                    <div>
                        <h4>Lat: {`${data.location.lat}`}</h4>
                        <h4>Lon: {`${data.location.lon}`}</h4>
                    </div>
                    <div>
                        <h4>Wind_mph: {`${data.current.wind_mph} mph`}</h4>
                        <h4>Wind_kph: {`${data.current.wind_kph} kph`}</h4>
                    </div>
                </div>
            </div>
            ) : (
                <>
                    <div id="weather-box">
                <h1 style={{fontSize: "25px", fontWeight: "bold", fontFamily: "sans-serif"}}>Current Weather - No such location found (--) </h1>
                <div id="current-weather">
                    <div>
                        <h4>--</h4>
                        <h4>--</h4>
                    </div>
                    <div>
                        <h4>--</h4>
                        <h4>--</h4>
                    </div>
                    <div>
                        <h4>--</h4>
                        <h4>--</h4>
                    </div>
                    <div>
                        <h4>--</h4>
                        <h4>--</h4>
                    </div>
                </div>
                </div>
                
                </>
            )}
        </>
    )
}

export default Weather;