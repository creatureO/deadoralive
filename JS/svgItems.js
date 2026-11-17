const shortPlantList = ["shortPlant1.svg", "shortPlant2.svg", "shortPlant3.svg", "shortPlant4.svg", "shortPlant5.svg", "shortPlant6.svg"];

// Helper function to generate a random decimal between min and max
function getRandomRange(min, max) {
  return (Math.random() * (max - min) + min).toFixed(2);
}

function addRandomPlant(container) {
  const randomIndex = Math.floor(Math.random() * shortPlantList.length);
  const shortPlantURL = `./WebsiteImages/svgItems/${shortPlantList[randomIndex]}`;

  const svgElement = document.createElement("div");
  svgElement.classList.add("svg-target");

  // 1. Randomize X-axis position (using % so plants stay inside the container)
  const randomLeft = getRandomRange(-20, 100); // 0% to 80% keeps wider plants from overflowing right
  svgElement.style.left = `${randomLeft}%`;

  // 2. Randomize size (between 12vw and 30vw, adjust min/max to taste)
  const randomWidth = getRandomRange(25, 50);
  svgElement.style.width = `${randomWidth}vh`;

  container.appendChild(svgElement);

  fetch(shortPlantURL)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Could not load SVG: ${shortPlantURL}`);
      }
      return response.text();
    })
    .then(svgCode => {
      svgElement.innerHTML = svgCode;
    })
    .catch(error => console.error(error));
}

// Generate 5 random plants
const wrapper = document.querySelector(".work-row-wrapper");
for (let i = 0; i < 15; i++) {
  addRandomPlant(wrapper);
}