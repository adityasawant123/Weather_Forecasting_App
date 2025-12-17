import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({info})
{
    const INIT_URL=
    "https://images.unsplash.com/photo-1673192368692-267e71802f06?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    
    const RAIN_URL=
    "https://images.unsplash.com/photo-1546387212-f2cc99e938f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    
    const HOT_URL=
    "https://media.istockphoto.com/id/1454028868/photo/silhouette-of-a-construction-crane-on-a-building-at-sunset.jpg?s=2048x2048&w=is&k=20&c=SiTNn5wavj5M5WYYKYv_RnCnEmETjhsqV6DY_xAhaWs="

    const COLD_URL=
    "https://images.unsplash.com/photo-1545295292-027c4972c1b3?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    return(
        <div className="InfoBox">
        
        <div className='cardContainer'>
      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
            info.humidity> 80
             ? RAIN_URL
             : info.temp>15
             ? HOT_URL
             : COLD_URL }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {
            info.humidity> 80
             ? <ThunderstormIcon/>
             : info.temp>15
             ? <SunnyIcon/>
             : <AcUnitIcon/> }
          
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <p>Temprature ={info.temp}&deg;</p>
          <p>Humidity ={info.humidity}</p>
          <p>Min Temp={info.tempMin}&deg;C</p>
          <p>Max Temp={info.tempMax}&deg;C</p>
          <p>The Weather can be described as {info.weather} feels like {info.feelslike}&deg;C</p>
        </Typography>
      </CardContent>
      
    </Card>
    </div>
        </div>
    )
}