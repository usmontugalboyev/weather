let inp = document.getElementById("inp")
let btn = document.getElementById("btn")
let cityName = document.querySelector(".cityName")
let desc = document.querySelector(".desc")
let temp = document.querySelector(".temp")
let result = document.querySelector(".result")
let message = document.querySelector(".message")

let data = []
let API_KEY = "e6fd26625e24df85939d165d00c14fd7"

async function getWeather(city) {
    try{
        message.innerHTML = 'Qidirilmoqda...'
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        
        let response = await fetch(url)
        console.log(response);
        if(data.cod === "401") {
            message.innerHTML = "API notog'ri"
            return;
        }

        data = await response.json();

        cityName.innerHTML = data.name 
        temp.innerHTML = `${Math.round(data.main.temp)} ℃ `;
        desc.innerHTML = data.weather[0].description;
        message.innerHTML = ""
        result.classList.remove("hidden")
    } catch (err) {
        console.error("Xatolik", err);

    }
}
btn.addEventListener("click", () => {
    let value = inp.value.trim();
    if (value !=="") {
        getWeather(value);
    } else{
        alert("shahar nomini kiriting!");
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        let value = inp.value.trim();
        if (value !== "") {
            getWeather(value);
        } else{
            alert("shahar nomini kiriting")
        }
    }
});


