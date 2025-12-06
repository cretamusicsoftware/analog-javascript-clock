// Get references to DOM elements
const body = document.querySelector("body"), // The body element (for dark/light mode)
  hourHand = document.querySelector(".hour"), // Hour hand of the clock
  minuteHand = document.querySelector(".minute"), // Minute hand of the clock
  secondHand = document.querySelector(".second"), // Second hand of the clock
  modeSwitch = document.querySelector(".mode-switch"); // Button to toggle dark/light mode

// Check if the mode is already set to "Dark Mode" in localStorage
if (localStorage.getItem("mode") === "Dark Mode") {
  // Add "dark" class to body for dark mode styling
  body.classList.add("dark");
  // Update the toggle button text to indicate switching to Light Mode
  modeSwitch.textContent = "Light Mode";
}

// Add a click event listener to the mode switch button
modeSwitch.addEventListener("click", () => {
  // Toggle the "dark" class on the body element
  body.classList.toggle("dark");

  // Check if the "dark" class is currently present
  const isDarkMode = body.classList.contains("dark");

  // Update the button text based on current mode
  modeSwitch.textContent = isDarkMode ? "Light Mode" : "Dark Mode";

  // Store the current mode in localStorage so it persists across reloads
  localStorage.setItem("mode", isDarkMode ? "Dark Mode" : "Light Mode");
});

// Function to update the clock hands according to current time
const updateTime = () => {
  // Get current date and time
  let date = new Date();

  // Convert current time to degrees for rotation
  let secToDeg = (date.getSeconds() / 60) * 360; // Each second is 6 degrees
  let minToDeg = (date.getMinutes() / 60) * 360; // Each minute is 6 degrees
  let hrToDeg = (date.getHours() / 12) * 360; // Each hour is 30 degrees

  // Rotate the clock hands
  secondHand.style.transform = `rotate(${secToDeg}deg)`; // Rotate seconds hand
  minuteHand.style.transform = `rotate(${minToDeg}deg)`; // Rotate minutes hand
  hourHand.style.transform = `rotate(${hrToDeg}deg)`; // Rotate hours hand
};

// Call updateTime every second to keep the clock running
setInterval(updateTime, 1000);

// Call updateTime on page load to immediately show correct time
updateTime();
