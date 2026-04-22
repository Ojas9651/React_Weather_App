import Header from "./Header";
import Display from "./Display"
import { useState, useEffect } from "react";
import { WeatherContext } from "./WeatherContext"

const Body = () => {

    const [location, setLocation] = useState("London");
    const [data, setData] = useState(null);

    useEffect(() => {
        if(location === "") return;
        const fetchWeather = async () => {
            const res = await fetch(`http://api.weatherapi.com/v1/current.json?key=f39d32f875804cd7896182622261804&q=${location}&aqi=no`);
            
            const response = await res.json();
            setData(response);
        }
        fetchWeather();
    }, [location]);

    return(
        <>
            <div id="main-container">
                <WeatherContext.Provider
                    value={{
                        location,
                        setLocation,
                        data,
                        setData
                    }}
                >
                    <Header />
                    <Display />
                </WeatherContext.Provider>
            </div>
        </>
    )
}

export default Body;