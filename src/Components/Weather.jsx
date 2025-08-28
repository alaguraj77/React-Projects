import React from 'react'
import './Weather.css'
import SearchIcon from '@mui/icons-material/Search';
import { useState } from 'react';
import Clear from '../assets/clear.webp';
import Cloud from '../assets/cloud.webp';
import Drizzle from '../assets/drizzle.png';
import Humitiy from '../assets/humitity.png';
import Rain from '../assets/rain.png';
import snow from '../assets/snow.jpg';
import Wind from '../assets/wind.jpg';
import { useEffect } from 'react';

const WeatherCondition = ({ weather, temp, city, country, lat, lang, humitityimg, windimg, humitity, wind }) => {
  return (
    <>
      <div className="weatherimg">
        <img src={weather} alt="" height={"150px"} width={"150px"} />
      </div>

      <div className="temperatrue">
        <div className="temp">{temp}temp</div>
        <div className="city">{city}</div>
        <div className="country">{country}</div>
      </div>
      <div className="weather">
        <div className="cord">
          <div className="lat">
            <span>Latitude</span>
            <span>{lat}</span>
          </div>
          <div className="lang">
            <span>Langitude</span>
            <span>{lang}</span>
          </div>
        </div>
      </div>

      <div className="data-container">
        <div className="humitity">
          <img src={humitityimg} alt="" height={"60px"} width={"60px"} />
          <h5>{humitity}</h5>
          <h5>Humitity</h5>
        </div>
        <div className="wind">
          <img src={windimg} alt="" height={"60px"} width={"60px"} />
          <h5>{wind}</h5>
          <h5>Wind Speed</h5>
        </div>
      </div>

    </>

  );
}


const WeatherConditionIMG = {
  "01d": Clear,
  "01n": Clear,
  "02d": Cloud,
  "02n": Cloud,
  "03d": Cloud,
  "03n": Cloud,
  "04d": Cloud,
  "04n": Cloud,
  "09d": Drizzle,
  "09n": Drizzle,
  "05d": Rain,
  "05n": Rain,
  "13d": snow,
  "13n": snow,
};

export const Weather = () => {

  const api_key = "fa1d3a841d57c03accc54ea7bf56ebef";
  const [text, setText] = useState();
  const [load, setLoading] = useState(false);
  const [notFound, setFound] = useState(false);


  //img
  const [clear, setClear] = useState(Clear);
  const [humitityimg, setHumitityimg] = useState(Humitiy);
  const [windimg, setWindimg] = useState(Wind);


  const [temp, setTemp] = useState("o'C");
  const [City, setCity] = useState("Madurai");
  const [country, setCountry] = useState("IN");
  const [lat, setLat] = useState(0);
  const [lang, setLang] = useState(0);
  const [humitity, setHumitity] = useState(0);
  const [wind, setWind] = useState("0 Km/H");


  const search = async () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}`


    try {
      setLoading(true);
      const res = await fetch(url);
      const data = await res.json();
      // console.log(data);

      if (data.cod == "404") {
        console.log(data.message);
        setFound(true);
        setLoading(false);
        return;
      }
      else {
        setFound(false);
      }

      setWind(data.wind.speed);
      setHumitity(data.main.humidity);
      setLang(data.coord.lon);
      setLat(data.coord.lat);
      setCountry(data.sys.country);
      setTemp(data.main.temp);
      setCity(data.name);



      const weatherImgs = data.weather[0].icon;
      setClear(WeatherConditionIMG[weatherImgs] || Clear);


    } catch (error) {
      console.log("Error Message:" + error)
      setFound(error);
    }
    finally {
      setLoading(false);
    }
  }

  const handleCity = (e) => {
    if (e.key == "Enter") {
      search();
    }
  }

  const handleCityChange = (e) => {
    setText(e.target.value);
  }



  return (
    <>
      <div className="appcontainer">
        <div className="input-container">
          <input type="text" className="input-search" placeholder='Enter the city' onKeyUp={handleCity} onChange={handleCityChange} value={text} />
          <div className="search-icon">
            <SearchIcon className='searchIcon'>home</SearchIcon>
          </div>

        </div>
        {load && <div className="loading">Loading</div>}
        {notFound && <div className="city-not-found">city not found</div>}
        {!notFound && !load && <WeatherCondition weather={clear} temp={temp} city={City} country={country} lat={lat} lang={lang} humitityimg={humitityimg} windimg={windimg} humitity={humitity} wind={wind} />}
      </div>
    </>
  )
}
