const apiKey = "aaac04b6cae385e5c2ffd736c9671973"; // Replace with your actual API key

document.getElementById("btn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  const output = document.getElementById("output");
  output.textContent = "";

  if (!city) {
    output.textContent = "Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("City not found or API error.");
      return res.json();
    })
    .then(data => {
      output.innerHTML = `
        <h3>Weather in ${data.name}</h3>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
      `;
    })
    .catch(err => {
      output.textContent = err.message;
    });
});
