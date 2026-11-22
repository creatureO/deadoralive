const shortPlantList = ["shortPlant1.svg", "shortPlant2.svg", "shortPlant3.svg", "shortPlant4.svg", "shortPlant5.svg", "shortPlant6.svg", "shortPlant7.svg"];
const flowerList = ["flower1.svg", "flower2.svg", "flower3.svg"];
const treeList = ["tree1.svg", "tree2.svg", "tree3.svg"];
const wrapper = document.querySelector(".work-row-wrapper");

// Helper function to generate a random decimal between min and max
function getRandomRange(min, max) {
  return (Math.random() * (max - min) + min).toFixed(2);
}

function addRandomItem(container, list, className, minWidth, maxWidth, scale) {
  const randomIndex = Math.floor(Math.random() * list.length);
  
  const img = document.createElement("img");
  img.src = `./WebsiteImages/svgItems/${list[randomIndex]}`;
  img.classList.add("svg-target");
  img.style.left = `${getRandomRange(-50, 100)}%`;
  img.style.width = `${getRandomRange(minWidth, maxWidth)}vh`;
    // Randomly flips 50% of the generated images
    if (Math.random() < 0.5) {
      img.style.transform = "scaleX(-1)";
    }

    if (list === treeList) {
      img.style.zIndex = 0;
      if(list === treeList && window.innerWidth < 900){
        img.style.width = `${getRandomRange(100, 165)}vw`;
        console.log('yolo');
      }
    }

  container.appendChild(img);
}

for (let i = 0; i < 15; i++) {
  addRandomItem(wrapper, shortPlantList, "svg-target", 25, 50);
  addRandomItem(wrapper, flowerList, "svg-target", 5, 25);
  addRandomItem(wrapper, treeList, "svg-target", 75, 250);
}