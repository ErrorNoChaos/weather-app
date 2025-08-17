function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = "⚠️ Please enter a city name.";
    return;
  }
    resultDiv.innerHTML = "🔄 Fetching weather...";
    
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;

  fetch(geoUrl)
    .then((res) => {
      if (!res.ok) throw new Error("Geocoding failed");
      return res.json();
    })
    .then((geoData) => {
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found!");
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2. Fetch weather using lat/lon
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

      return fetch(weatherUrl)
        .then((res) => res.json())
        .then((weatherData) => {
          const weather = weatherData.current_weather;
          resultDiv.innerHTML = `
            <b>${name}, ${country}</b><br>
            🌡 Temperature: ${weather.temperature} °C <br>
            💨 Wind Speed: ${weather.windspeed} km/h <br>
            ⏰ Time: ${weather.time}
          `;
        });
    })
    .catch((err) => {
      resultDiv.innerHTML = "❌ Error: " + err.message;
    });
}
document.getElementById("cityInput").addEventListener("keydown",function(event){
    if(event.key=="Enter"){
        getWeather();
    }
})
