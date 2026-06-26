import * as getApis from "./apis.js";
import * as display from "./display.js";
import { setDateInput, setDateSpan } from "./helpers.js";

const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");
const inputDate = document.getElementById('apod-date-input')
const spanInput = document.querySelector('.date-input-wrapper span')
const apodDatePara = document.getElementById('apod-date')
const loadBtn = document.getElementById('load-date-btn')
const planetGrid = document.getElementById("planets-grid")


const state = {
  space: null,
  launches: [],
  planets: []
};

document.addEventListener('DOMContentLoaded', async () => {

  setDateInput(inputDate)
  setDateSpan(inputDate.value, spanInput)

  const [space, launches, planets] =
    await Promise.allSettled([
      getApis.getTodayInSpace(),
      getApis.getLaunches(),
      getApis.getPlanets()
    ]);

  if (space.status === "fulfilled") {
    state.space = space.value;
    display.displaySpace(state.space);
  }

  if (launches.status === "fulfilled") {
    state.launches = launches.value;
    display.displayFirstLaunche(state.launches[0]);
    display.displayOtherLaunches(state.launches);
  }

  if (planets.status === "fulfilled") {
    state.planets = planets.value;
    display.displayPlanets(state.planets);
    display.displayDetailsForPlanet(state.planets[6]);
    display.displayTableData(state.planets);
  }

})

links.forEach((link) =>
  link.addEventListener("click", () => {
    // active link
    links.forEach((a) => a.classList.remove("bg-blue-500/10", "text-blue-400"));
    links.forEach((a) => a.classList.add("hover:bg-slate-800"));
    link.classList.add("bg-blue-500/10", "text-blue-400", "hover:bg-slate-800");
    link.classList.remove("hover:bg-slate-800");

    // show target section
    const target = link.dataset.section;
    sections.forEach((section) => section.classList.add("hidden"));
    document.getElementById(`${target}`).classList.remove("hidden");
    document
      .querySelector(`.app-section[data-section="${target}"]`)
      .classList.remove("hidden");
  }),
);

inputDate.addEventListener('input', () => {
  setDateSpan(inputDate.value, spanInput)
})

loadBtn.addEventListener('click', async () => {
  const space = await getApis.getSpecificDayInSpace(inputDate.value)
  state.space = space
  diaplaySpace(state.space)
})

planetGrid.addEventListener("click", (e) => {

  const card = e.target.closest(".planet-card");
  if (!card) return;

  const planet = state.planets.find(
    (planet) => planet.englishName === card.dataset.planetId
  );

  display.displayDetailsForPlanet(planet);

});








