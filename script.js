const gamesButton = document.getElementById("games-button");
const gamesDropdown = document.querySelector(".dropdown");


// Open / close dropdown when clicking Games

gamesButton.addEventListener("click", function() {

    gamesDropdown.classList.toggle("open");

});


// Close dropdown when clicking somewhere else

document.addEventListener("click", function(event) {

    if (!gamesDropdown.contains(event.target)) {

        gamesDropdown.classList.remove("open");

    }

});


// Close dropdown when pressing Escape

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        gamesDropdown.classList.remove("open");

        gamesButton.focus();

    }

});
