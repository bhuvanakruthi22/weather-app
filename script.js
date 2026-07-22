const apiKey = "974336d0e6dca9bd958476f66f0644dd";

const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("search-box");
const searchBtn = document.getElementById("search-btn");

async function checkWeather(city){

    if(city.trim()==""){

        return;

    }

    document.body.style.cursor="wait";

    const response=await fetch(apiUrl+city+`&appid=${apiKey}`);

    if(response.status==404){

        document.querySelector(".error").style.display="block";

        document.querySelector(".weather").style.display="none";

        document.body.style.cursor="default";

        return;

    }

    document.querySelector(".error").style.display="none";

    const data=await response.json();

    document.querySelector(".city").innerHTML=data.name;

    document.querySelector(".country").innerHTML=data.sys.country;

    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";

    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";

    document.querySelector(".wind").innerHTML=data.wind.speed+" km/h";

    document.querySelector(".description").innerHTML=data.weather[0].description;

    document.querySelector(".feels-like").innerHTML=Math.round(data.main.feels_like)+"°C";

    document.querySelector(".pressure").innerHTML=data.main.pressure+" hPa";

    document.querySelector(".visibility").innerHTML=(data.visibility/1000)+" km";



    const today=new Date();

    const options={

        weekday:"long",

        day:"numeric",

        month:"long",

        year:"numeric"

    };

    document.querySelector(".date").innerHTML=

    today.toLocaleDateString("en-US",options);



    const weatherIcon=document.querySelector(".weather-icon");



    if(data.weather[0].main=="Clouds"){

        weatherIcon.src="images/clouds.png";

    }

    else if(data.weather[0].main=="Clear"){

        weatherIcon.src="images/clear.png";

    }

    else if(data.weather[0].main=="Rain"){

        weatherIcon.src="images/rain.png";

    }

    else if(data.weather[0].main=="Drizzle"){

        weatherIcon.src="images/drizzle.png";

    }

    else if(data.weather[0].main=="Mist"){

        weatherIcon.src="images/mist.png";

    }

    else if(data.weather[0].main=="Snow"){

        weatherIcon.src="images/snow.png";

    }

    document.querySelector(".weather").style.display="block";

    searchBox.value="";

    document.body.style.cursor="default";

}



searchBtn.addEventListener("click",()=>{

    checkWeather(searchBox.value);

});



searchBox.addEventListener("keypress",function(event){

    if(event.key==="Enter"){

        checkWeather(searchBox.value);

    }

});