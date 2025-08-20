async function getWeather() {
  let city = document.getElementById("cityInput").value.trim();
  if (city === "") {
    alert("Veuillez entrer une ville !");
    return;
  }

  let apiKey = "d794004f7c52ad3a05ba25c1b3623217";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    console.log("Réponse API brute :", data); // 👀 Vérification

    if (data.cod != 200) {
      document.getElementById("weatherResult").innerHTML = `❌ Erreur API : ${data.message}`;
      return;
    }

    let result = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡 Température : ${data.main.temp} °C</p>
      <p>☁️ Météo : ${data.weather[0].description}</p>
      <p>💨 Vent : ${data.wind.speed} km/h</p>
    `;

    document.getElementById("weatherResult").innerHTML = result;
  } catch (error) {
    document.getElementById("weatherResult").innerHTML = "⚠️ Erreur de connexion à l'API.";
    console.error("Erreur :", error);
  }
}
