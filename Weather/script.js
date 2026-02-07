const apiKey="5ce8d93d8cd7f0b37d37669bdb21dd02";
const searchBtn=document.getElementById('searchBtn');
const gpsBtn=document.getElementById('gpsBtn');

searchBtn.addEventListener('click', () =>{
    const city=document.getElementById('cityInput').value;
    if(city){
        fetchWeatherByCity(city);
    }
});

function fetchWeatherByCity(city){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetchWeather(url)
}

function fetchWeather(url){
    fetch(url)
    .then(res => res.json())
    .then(data =>{
        if (data.cod !==200){
            alert(data.message);
            return
        }
        updateUI(data)
    })
    .catch(error =>{
        alert('Error fetching weather data');
        console.error(err)
    });
}

function updateUI(data){
    document.getElementById('location').textContent=`${data.name}, ${data.sys.country}`;
    document.getElementById('description').textContent=data.weather[0].description;
    document.getElementById('temperature').textContent=`${Math.round(data.main.temp)}°C`;
    document.getElementById('humidity').textContent=`Humidity: ${data.main.humidity}%`;
    document.getElementById('wind').textContent=`Wind:, ${data.wind.speed}`;
    

    const iconCode=data.weather[0].icon;
    document.getElementById('icon').src=`https://openweathermap.org/img/wn/${iconCode}@2x.png`

    setBackground(data.weather[0].main)
}

function setBackground(condition){
    const lower=condition.toLowerCase()
    let img='';

    if(lower.includes('cloud')) img='sky.jpg';
    else if(lower.includes('rain')) img='rainT.jpeg';
    else if(lower.includes('snow')) img='snow.jpg';
    else if(lower.includes('clear')) img='Sunny.jpg';
    else img='default.jpeg';

    document.body.style.backgroundImage=`url('assets/${img}')`

}

