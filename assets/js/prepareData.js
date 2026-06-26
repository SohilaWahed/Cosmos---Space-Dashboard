// Prepare Launches
export function prepareLaunchData(trip) {
  const name = trip.name;

  const provider = trip.launch_service_provider.name;

  const rocket = trip.rocket.configuration.name;

  const tripDate = new Date(trip.net);

  const diff = tripDate - new Date();

  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  const launchDate = tripDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const launchTime =
    tripDate.toLocaleTimeString("en-Us", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }) + "UTC";

  const status = trip.status?.abbrev;

  const statusColor =
    {
      Go: "green",
      TBD: "red",
      TBC: "yellow",
    }[status] || "blue";

  const location = trip.pad.location.name;

  const country = trip.pad.country.name;

  const description =
    trip.pad.description ||
    "Mission details will be available closer to launch date.";

  const image = trip.image.image_url || trip.image.thumbnail_url;

  return {
    name,
    status,
    statusColor,
    provider,
    rocket,
    days,
    launchDate,
    launchTime,
    location,
    country,
    description,
    image,
  };
}

// Prepare Planet Data
export function preparePlanet(planet) {
  const name = planet.englishName;

  const color = {
    mercury: "#eab308",
    venus: "#f97316",
    earth: "#3b82f6",
    mars: "#ef4444",
    jupiter: "#fb923c",
    saturn: "#facc15",
    uranus: "#06b6d4",
    neptune: "#2563eb",
  }[name.toLowerCase()];

  const image = {
    mercury: "/assets/images/mercury.png",
    venus: "assets/images/venus.png",
    earth: "assets/images/earth.png",
    mars: "assets/images/mars.png",
    jupiter: "assets/images/jupiter.png",
    saturn: "assets/images/saturn.png",
    uranus: "assets/images/uranus.png",
    neptune: "assets/images/neptune.png",
  }[name.toLowerCase()];

  const meanRadius = planet.meanRadius.toFixed(0);
  const diameter = meanRadius * 2;

  const moons = planet.moons?.length || 0;

  const orbitalPeriod = planet.sideralOrbit.toFixed(0);
  const orbitalPeriodForEarth = (orbitalPeriod / 365.25).toFixed(1);

  const rotation = planet.sideralRotation.toFixed(0);

  const AU = (planet.semimajorAxis / 1e6).toFixed(2);

  const perihelion = (planet.perihelion / 1e6).toFixed(2);

  const aphelion = (planet.aphelion / 1e6).toFixed(2);

  const massValue = planet.mass.massValue;
  const massPower = planet.mass.massExponent;
  const massForEarth = (
    ((massValue * 10) ^ massPower) /
    ((5.97237 * 10) ^ 24)
  ).toFixed(3);

  const volValue = planet.vol.volValue || "N/A";
  const volPower = planet.vol.volExponent;

  const escape = (planet.escape / 1000).toFixed(1); // ml to km

  const temp = (planet.avgTemp - 273.15).toFixed(0); // kelvin to celsius

  const gravity = planet.gravity;

  const description = planet.description;

  const bodyType = planet.bodyType;

  const density = planet.density.toFixed(2);

  const axialTilt = planet.axialTilt.toFixed(2);

  const discoveredBy = planet.discoveredBy || "Known since antiquity";
  const discoveryDate = planet.discoveryDate || "Ancient times";

  const type = planet.type;

  return {
    name,
    color,
    image,
    AU,
    meanRadius,
    moons,
    orbitalPeriod,
    orbitalPeriodForEarth,
    rotation,
    gravity,
    massValue,
    massPower,
    volValue,
    volPower,
    description,
    bodyType,
    perihelion,
    temp,
    escape,
    density,
    axialTilt,
    discoveredBy,
    discoveryDate,
    aphelion,
    type,
    diameter,
    massForEarth,
  };
}