async function getWeather() {
  let city = document.getElementById("cityInput").value;
  if (city === "") {
    alert("Veuillez entrer une ville !");
    return;
  }

  let apiKey = "41e377294fd88a45979056e18add321d"; // ⚠️ tu dois mettre ta clé API ici
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

  let response = await fetch(url);
  let data = await response.json();

  if (data.cod === "404") {
    document.getElementById("weatherResult").innerHTML = "❌ Ville non trouvée";
    return;
  }

  let result = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p>🌡 Température : ${data.main.temp} °C</p>
    <p>☁️ Météo : ${data.weather[0].description}</p>
    <p>💨 Vent : ${data.wind.speed} km/h</p>
  `;

  document.getElementById("weatherResult").innerHTML = result;
}
