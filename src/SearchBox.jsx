import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import {useState} from "react"
import './SearchBox.css'

export default function SearchBox({updateInfo})
{
    let [city,setCity]=useState("");
    let [error,setError]=useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="0704d2f297a755c97a666f01a4d1f21b";


    let getWeatherInfo=async ()=>
    {
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse=await response.json();
        console.log(jsonResponse);

        let result={
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feelsLike,
            weather:jsonResponse.weather[0].description,
        }
        console.log(result);
        return result;
        }catch(err)
        {
            throw err;
        }
        
    }


    

    let HandleChange=(event)=>
    {
        setCity(event.target.value);
    }

    let handleSubmit= async(event)=>
    {
        try{
             event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        }
        catch(err)
        {
            setError(true);
        }
       
    }

    return(
        <div className='city'>
        <form onSubmit={handleSubmit}>
            <TextField 
            // id="city" 
            label="City Name" 
            variant="outlined" 
            value={city} 
            onChange={HandleChange}/> 
            <br></br>
            <br></br> 
            <Button variant="contained" type="submit">Submit</Button>
            {error && <p style={{color:"red"}}>No Such Place Exists</p>}
        </form>
        </div>
    )
}