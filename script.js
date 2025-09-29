const API_KEY = "e0c13bac0486722b5653bea0fa557b9e";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherCard = document.getElementById("weatherCard");
  const errorMsg = document.getElementById("errorMsg");

  if (!city) {
    errorMsg.innerText = "Please enter a city name!";
    weatherCard.style.display = "block";
    return;
  }

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  const data = await response.json();

  if (data.cod === 200) {
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("date").innerText = new Date().toLocaleDateString(
      "en-US",
      { month: "long", day: "numeric", year: "numeric" }
    );
    document.getElementById("temperature").innerText =
      Math.round(data.main.temp) + "°C";
    document.getElementById(
      "tempRange"
    ).innerText = `Max: ${Math.round(data.main.temp_max)}°C | Min: ${Math.round(
      data.main.temp_min
    )}°C`;

    errorMsg.innerText = "";
    weatherCard.style.display = "block";
  } else {
    errorMsg.innerText = "❌ City not found! Try again.";
    document.getElementById("cityName").innerText = "";
    document.getElementById("temperature").innerText = "";
    document.getElementById("tempRange").innerText = "";
    document.getElementById("date").innerText = "";
    weatherCard.style.display = "block";
  }
}
