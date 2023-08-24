const url = "https://dog.ceo/api/breeds/image/random";

async function fetchDogs() {
  try {
    let response = await fetch(url);
    let data = await response.json();
    displayDog(data.message);
  } catch (error) {
    console.error("there was an error", error);
  }
}

function displayDog(imageURL) {
  let imgEL = document.createElement("img");
  imgEL.src = imageURL;
  imgEL.alt = "Random dog photo";
  imgEL.width = 500;
  document.querySelector("#dog").appendChild(imgEL);
}
