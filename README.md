const isSunny = ["true", "false"];
const isRainy = ["true", "false"];
const isSnowy = ["true", "false"];

function rnd(max) {
  return Math.floor(Math.random() * max);
}
function getWeather() {
  const weather = {};

  const isSunnyIndex = rnd(isSunny.length);
  weather.isSunny = isSunny[isSunnyIndex];

  const isRainyIndex = rnd(isRainy.length);
  weather.isRainy = isRainy[isRainyIndex];

  const isSnowyIndex = rnd(isSnowy.length);
  weather.isSnowy = isSnowy[isSnowyIndex];


  return weather;
}

function getWeatherRecommendations(isSunny, isRainy, isSnowy) {
    const weather = getWeather();
  let isSunny = weather.isSunny;
  let isRainy = weather.isRainy;
  let isSnowy = weather.isSnowy