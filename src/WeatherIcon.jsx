const WeatherIcon = ({weathercode}) => {

const { icon, description } = getWeatherInfo(weathercode);

function getWeatherInfo(code) {
  const infoMap = [
    { codes: [0], icon: "☀️", description: "Clear sky" },
    { codes: [1], icon: "🌤️", description: "Mainly clear" },
    { codes: [2], icon: "⛅", description: "Partly cloudy" },
    { codes: [3], icon: "☁️", description: "Overcast" },
    { codes: [45, 48], icon: "🌫️", description: "Fog" },
    { codes: [51, 53, 55], icon: "🌦️", description: "Drizzle" },
    { codes: [61, 63, 65], icon: "🌧️", description: "Rain" },
    { codes: [71, 73, 75], icon: "❄️", description: "Snow" },
    { codes: [95, 96, 99], icon: "🌩️", description: "Thunderstorm" },
  ];

  for (const item of infoMap) {
    if (item.codes.includes(code)) {
      return { icon: item.icon, description: item.description };
    }
  }

  return { icon: "❔", description: "Unknown weather" };
}

    return (

        <>
          <p className="text-6xl">{icon}</p>
          <p className="text-sm">{description}</p>
        </>
    );
}

export default WeatherIcon;