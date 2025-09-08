// Logic for my weather app
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&appid=52be9ed5842207119c2f92b665cbaa27&units=metric&q=";
const weatherIcon = document.querySelector(".weather-icon");
const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");

// to show error modal--
function showErrorModal(message) {
  const modal = document.getElementById('error-modal');
  const errorMsg = document.getElementById('error-msg');
  errorMsg.innerText = message;
  modal.style.display = 'block';
}

function hideErrorModal() {
  document.getElementById('error-modal').style.display = 'none';
}

// Backspace clear logic
let status200Received = false;

// Function to handle API response
function handleResponse(response) {
    if (response.status === 200) {
        status200Received = true;
        // Process the response
    } else {
        status200Received = false;
    }
}

const backgroundImages = {
 Clouds: "url('images/cloud-bg.jpg')",
  Clear: "url('images/clear.jpg')",
  Rain: "url('images/rain.jpg')",
  Drizzle: "url('images/drizzle.jpg')",
  Mist: "url('images/mist.avif')",
  Snow: "url('images/snow.jpg')",
  Haze: "url('images/haze1.jpg')",
  Smoke: "url('images/smoke.avif')",
  Default: "url('images/default.jpg')" // Fallback image
};


async function checkweather(city) {
  
  if (!city){
     showErrorModal('Please enter a city!!');
    return
  }
  document.getElementById("loader").style.display = "block";
  document.getElementById("weather").style.display = "none";
  const response = await fetch(apiUrl + city);
  if (response){
    document.getElementById("loader").style.display = "none";
    document.getElementById("weather").style.display = "block";
  }
  if (response.status == 404) {
      showErrorModal('Invalid city name!!');
  } 
  

  else {
    var data = await response.json();
 
    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = data.main.temp + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind-speed").innerHTML = data.wind.speed + "km/hr";
    document.querySelector(".weather-type").innerHTML = data.weather[0].main;

    if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "/images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "/images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "/images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "/images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "/images/mist.png";
    } else if (data.weather[0].main == "Snow") {
      weatherIcon.src = "/images/snow.png";
    } else {
      weatherIcon.src = "/images/rain.png";
    }

    // Change background image based on weather type
    const background = document.querySelector('.background-image');
    const weatherType = data.weather[0].main; // Get the weather type
    background.style.backgroundImage = backgroundImages[weatherType] || backgroundImages.Default;

    handleResponse(response);
  }
}


searchbtn.addEventListener("click", (event) => {
  checkweather(searchbox.value);
});

searchbox.addEventListener("keypress", (event) => {
  const key = event.key;
  if (key === "Enter") {
    checkweather(searchbox.value);
  }
});

//calling hideerrormodal-
document.getElementById('close-btn').addEventListener('click', hideErrorModal);

// hide error modal on clicking anywhere on screen --
window.addEventListener('click', function() {
  hideErrorModal();
});

// Function to focus on the search box
function focusOnSearchBox() {
  const searchBox = document.getElementById('input-searchbox');
  if (searchBox) {
      searchBox.focus(); // Set focus to the search box
  }
}

// Run the function when the page loads
window.addEventListener('load', focusOnSearchBox);

// Add keydown event listener for Backspace key
   searchbox.addEventListener('keydown', function(event) {
    // Check if the Backspace key is pressed
    if (event.key === 'Backspace' && status200Received) {
        // Clear the search box
        searchbox.value = '';
        // Reset the flag after clearing the search box
        status200Received = false;
    }
});
