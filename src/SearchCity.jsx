import { useState } from "react";
import cityData from './data/cities.json';

const SearchCity = ({onChange}) => {

   const [searchTerm, setSearchTerm] = useState("");

  const handleOnClick = (city) => {
    onChange(city);
    setSearchTerm(""); 
    setFilteredCities([]);
  }
    const [filteredCities, setFilteredCities] = useState([]);

    const handleSearchChange = (e) => {
  
        const query = e.target.value.toLowerCase();
        setSearchTerm(query);

        if (query==="") {
            setFilteredCities([]);
            return;
        } else {
            setFilteredCities(cityData.filter(city =>
            city.name.toLowerCase().includes(query)
            ));
        }
    };

    return(
        <>
        <div className="w-96 m-auto my-4">
          <input 
            value={searchTerm}
            placeholder="Type city name" 
            className="bg-blue-200 w-full h-12 px-2 placeholder:text-gray-800 focus:ring-2 focus:ring-blue-300 focus:outline-none" 
            type="search" onChange={handleSearchChange} 
          />

          <ul className="bg-white border border-blue-200 rounded-b-md shadow-md">
            {filteredCities.map((city) => (
              <li key={city.name} className="border-b last:border-none text-grey-300">
                <button
                  onClick={() => handleOnClick(city)}
                  className="w-full text-left px-4 py-2 hover:bg-blue-100 focus:bg-blue-100 focus:outline-none"
                >
                  {city.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        </>
    );
}

export default SearchCity;