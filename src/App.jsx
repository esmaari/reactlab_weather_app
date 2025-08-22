import { useState, useEffect } from "react";

import Header from './Header'
import Status from "./Status";
import CurrentWeather from "./CurrentWeather"
import UnitSelect from "./UnitSelect";
import CitySelect from "./CitySelect";
import SearchCity from "./SearchCity";

export default function App() {

    const [responseData, setResponseData] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [unit, setUnit] = useState("metric");
    const [selectedCity, setSelectedCity] = useState({ name: "Munich", lat: 48.137, lon: 11.575 });

    useEffect( () => {
        async function getData() {

            setLoading(true);
            setErrorMessage("");   

            const tempUnit = unit === "metric" ? "celsius" : "fahrenheit";
            const windUnit = unit === "metric" ? "kmh" : "mph";
            
            const url =
                "https://api.open-meteo.com/v1/forecast" +
                `?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}` +
                `&current_weather=true&timezone=auto` +
                `&temperature_unit=${tempUnit}&wind_speed_unit=${windUnit}`;

            try {
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error(`API error: ${res.status} ${res.statusText}`);
                }
                const data = await res.json();
                setResponseData(data);
      
            } catch (err) {
                setErrorMessage(err.message);    
                  
            } finally {
                setLoading(false); 
            }
        }

        getData();
    }, [unit, selectedCity]); 

    return (

        <div className="bg-gray-200 min-h-screen flex justify-center items-center">

            <div className={`min-w-lg p-6 shadow-md ${responseData?.current_weather?.is_day ? "bg-amber-200" : "bg-slate-800"}`}>

                <h1 className={`flex justify-center ${responseData?.current_weather?.is_day ? "text-gray-800" : "text-white"}`}>Weather App</h1>
                <Status error_message={errorMessage} loading={loading}/>
    
                <CitySelect onChange={setSelectedCity}></CitySelect>

                <Header cityname={selectedCity.name} dayTime={responseData?.current_weather.is_day}/>
                <SearchCity onChange={setSelectedCity}></SearchCity>
                <UnitSelect value={unit} onChange={setUnit} disabled={loading}></UnitSelect>    
                <CurrentWeather response_data={responseData}/>
            </div>
             
        </div>
      
    )
}
