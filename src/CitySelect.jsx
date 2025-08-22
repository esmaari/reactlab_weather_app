const CitySelect = ({ onChange }) => {
  const cities = [
    { name: "Munich", lat: 48.137, lon: 11.575 },
    { name: "Istanbul", lat: 41.0082, lon: 28.9784 },
    { name: "Bangkok", lat: 13.7563, lon: 100.5018 },
  ];

  return (
    <div className="flex gap-2 justify-center my-3">
      {cities.map((city) => (
        <button className="bg-blue-300 px-3 py-2 cursor-pointer text-blue-950 hover:bg-blue-400 hover:text-white" key={city.name} onClick={() => onChange(city)}>
          {city.name}
        </button>
      ))}
    </div>
  );
};

export default CitySelect;
