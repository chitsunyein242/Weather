const search = document.querySelector("#search");
const city = document.querySelector("#city");
const date = document.querySelector("#date");
const temp = document.querySelector("#temp");
const cloud = document.querySelector("#cloud");
const high_low = document.querySelector("#high_low");

const url = {
    base: "https://api.openweathermap.org/data/2.5/",
    key: "appid=8c075e97c4ef78dcae962ed38838ae10"
}

const weatherUrl = url.base+"weather?units=metric&"+url.key;

// fetch Api 

function fetchApi(url,q){
    let path = url + q;
    fetch(path)
    .then(res => res.json())
    .then(data => displayResult(data));
}

function displayResult(data){
    city.innerHTML = `${data.name}, ${data.sys.country}`;
    let dat = new Date();

    let dd = dat.getDate();
    let day = dat.getDay();
    let mm = dat.getMonth();
    let yy = dat.getFullYear();

    let month = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ]

    let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ]
    let fullDate = `${days[day]} ${dd} ${month[mm]} ${yy}`;

    date.innerHTML = fullDate;

    temp.innerHTML = data.main.temp.toFixed(0) + " °C"

    cloud.innerHTML = data.weather[0].main;

    high_low.innerHTML = data.main.temp_min.toFixed(0)+ " °C / "+ data.main.temp_max.toFixed(0)+ " °C"

    document.querySelector("#search").value = ""

}



// Input Event Listenr 
search.addEventListener("keypress",(e)=>{
    if(e.keyCode === 13){
        let value = e.target.value;

        if(value){
           let query = "&q="+value;
           fetchApi(weatherUrl,query);
        }
        else{
            let value = "Yangon";
            let query = "&q="+value;

            fetchApi(weatherUrl,query)
        }

    }
})

// Defaul Data show

window.addEventListener("load",()=>{
    let value = "Yangon";
    let query = "&q="+value;

    fetchApi(weatherUrl,query)
    
})


