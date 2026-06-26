// Wait for the page to load
document.addEventListener("DOMContentLoaded", () => {

  // Select the theme toggle button
  const themeToggle = document.getElementById("theme-toggle");

  // Toggle light and dark mode
  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    // Change button text
    if (document.body.classList.contains("dark-mode")) {
      themeToggle.textContent = "☀️ Light Mode";
    } else {
      themeToggle.textContent = "🌙 Dark Mode";
    }

  });

});