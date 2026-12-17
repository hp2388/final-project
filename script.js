// AI assistance: ChatGPT helped troubleshoot the theme
// button and implement defensive programming.

let themeButton = document.getElementById("themeButton");
let pageBody = document.querySelector("body");

function updateTheme() {
    let isDark = pageBody.classList.contains("dark-mode");

    if (isDark) {
        themeButton.textContent = "☀";
        themeButton.setAttribute("aria-pressed", "true");
    } else {
        themeButton.textContent = "☾";
        themeButton.setAttribute("aria-pressed", "false");
    }
}

function changeTheme() {
    pageBody.classList.toggle("dark-mode");
    updateTheme();

    try {
        if (pageBody.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    } catch (error) {
        console.log("Theme preference could not be saved.");
    }
}

if (themeButton && pageBody) {

    try {
        if (localStorage.getItem("theme") === "dark") {
            pageBody.classList.add("dark-mode");
        }
    } catch (error) {
        console.log("Saved theme is unavailable.");
    }

    updateTheme();

    themeButton.addEventListener("click", changeTheme);

    console.log("Theme script loaded successfully.");
}