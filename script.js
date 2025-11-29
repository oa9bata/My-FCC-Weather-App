async function getWeather (city) {
  try{
    const response = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${city}`)
    const data = await response.json()
    return data
  } catch(err){
    console.log(err)
  }
}

async function showWeather (city){
  try{
    const data = await getWeather(city)
    if(!data){
      alert('Something went wrong, please try again later')
      return
    }

    document.getElementById('humidity').textContent = data.main?.humidity || "N/A"
    document.getElementById('wind').textContent = data.wind?.speed || "N/A"
    document.getElementById('wind-gust').textContent = data.wind?.gust || "N/A"
    document.getElementById('weather-main').textContent = data.weather?.[0]?.main || "N/A"
    document.getElementById('location').textContent = data.name || "N/A"
    document.getElementById('feels-like').textContent = data.main?.feels_like || "N/A"
    document.getElementById('weather-icon').src = data.weather?.[0]?.icon || "N/A"
  }
  catch{
    alert('Something went wrong, please try again later')
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const wbtn = document.getElementById("get-weather-btn")
  
  wbtn.addEventListener('click', () => {
    const select = document.getElementById("select")
    const city = select.value
    if(city){
      showWeather(city)
    }
  })
})