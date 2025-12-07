import React, { useState, useEffect } from 'react';
import axios from "axios";

function Filter({ onCityChange }) {
    const [cities, setCities] = useState([]);
    const [selectedCities, setSelectedCities] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3000/city").then((response) => {
            setCities(response.data);
        })
    }, []);

    const handleCheckboxChange = (cityName) => {
        if (selectedCities.includes(cityName)) {
            setSelectedCities(selectedCities.filter(name => name !== cityName));
        } else {
            setSelectedCities([...selectedCities, cityName]);
        }
    };

    useEffect(() => {
        onCityChange(selectedCities);
    }, [selectedCities, onCityChange]);

  return (
    <div className='absolute z-50 bg-white border-2 w-48 h-auto right-0 my-2 rounded-lg'>
        <div className='px-5 py-3'>
            <h3 className='font-medium my-1'>Город</h3>
            {cities.map((city, index) => {
                return (
                <div key={index} className='flex items-center justify-between my-1'>
                    <span>{city.name}</span>
                    <input 
                        type="checkbox" 
                        className='mt-1' 
                        name="" 
                        id={`city-${city.id}`} 
                        checked={selectedCities.includes(city.name)}
                        onChange={() => handleCheckboxChange(city.name)}
                    />
                </div>
                )
            })}
        </div>
    </div>
  )
}

export default Filter;
