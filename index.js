const axios= require("axios");
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter country name: ", async (country) => {

  const apiKey = "7f97e74ef23b418c97a155211230503"; 
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(country)}`;

  try {
    const response = await axios.get(url);

    const temp = response.data.current.temp_c;
    const lat = response.data.location.lat;
    const lon = response.data.location.lon;

    console.log("\n===== Weather Info =====");
    console.log(`Country       : ${country}`);
    console.log(`Temperature   : ${temp} °C`);
    console.log(`Latitude      : ${lat}`);
    console.log(`Longitude     : ${lon}`);
   

  } catch (error) {

    if (error.code === "ENOTFOUND") {
      console.log("Network error: Please check your internet connection.");
    }
    else if (error.response && error.response.status === 401) {
      console.log("Invalid API Key: Please check your token.");
    }
    else if (error.response && error.response.status === 400) {
      console.log("Country not found. Please enter a valid country name.");
    }
    else {
      console.log("An unexpected error occurred:", error.message);
    }
  }

  rl.close();
});