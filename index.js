degreeUnit = 'F';
async function getData(input) {
    try {
        const response = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + encodeURI(input) + "?&key=5SPXJBQ7TUDMRA3H6J894K3QL&contentType=json");
        const data = await response.json();
        displayData(data);
    } catch (error) {
        console.log(error)
    }
}

function setupFormListener() {
    const form = document.getElementById("city-form");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const userInput = document.getElementById("form-input").value;
        console.log(userInput);
        getData(userInput);
    });
}


function displayData(data) {
    const parent = document.getElementById("right");
    parent.innerHTML = ""; // Clear previous results
    const maxTemp = document.createElement("div");
    maxTemp.textContent = "Top temp: " + data.days[0].tempmax + " °" + degreeUnit;
    const minTemp = document.createElement("div");
    minTemp.textContent = "Low temp: " + data.days[0].tempmin + " °" + degreeUnit;
    parent.appendChild(maxTemp);
    parent.appendChild(minTemp);
}

setupFormListener();
