import WeatherIcon from "./WeatherIcon";

const CurrentWeather = ({response_data}) => {
    return(
<>
 {response_data && (
    <>
     <div className={`w-full text-center pt-4 ${response_data?.current_weather?.is_day ? "text-gray-800" : "text-white"}`}>
       <WeatherIcon weathercode={response_data.current_weather.weathercode} ></WeatherIcon>
        <p className="text-4xl">{response_data.current_weather.temperature} {response_data.current_weather_units.temperature}</p>
        
    </div>
    </>
  )}
</>

    );
}

export default CurrentWeather;