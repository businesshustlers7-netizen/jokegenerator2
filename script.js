// Select elements from the HTML
const jokeText = document.querySelector(".joke");
const jokeBtn = document.querySelector("button");

// API URL
const apiURL = "https://v2.jokeapi.dev/joke/Programming?type=single";

// Function to fetch a random joke
async function getJoke() {
    try {
        // Disable button while fetching
        jokeBtn.disabled = true;
        jokeBtn.innerText = "Loading... 😂";

        // Fetch joke from API
        const response = await fetch(apiURL);
        const data = await response.json();
        console.log(data);

        // Update the joke text
        jokeText.innerText = data.joke;
        console.log(data.joke);

        // Small animation effect for new joke
        jokeText.style.opacity = 0;
        setTimeout(() => {
            jokeText.style.opacity = 1;
        }, 100);

    } catch (error) {
        // Handle errors (e.g., no internet)
        jokeText.innerText = "Oops! Couldn't fetch a joke. Please try again.";
        console.error("Error fetching joke:", error);
    } finally {
        // Re-enable the button
        jokeBtn.disabled = false;
        jokeBtn.innerText = "Get Joke";
    }
}

// Add event listener to button
jokeBtn.addEventListener("click", getJoke);
