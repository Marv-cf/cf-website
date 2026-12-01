const gamesButton = document.getElementById("games-button");
const gamesDropdown = document.querySelector(".dropdown");


gamesButton.addEventListener("click", function() {

    gamesDropdown.classList.toggle("open");

});


document.addEventListener("click", function(event) {

    if (!gamesDropdown.contains(event.target)) {

        gamesDropdown.classList.remove("open");

    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        gamesDropdown.classList.remove("open");

        gamesButton.focus();

    }

});


if (slideImage) {
    const slides = [
        "/assets/Ella Banner 2.png",
        "/assets/Ella Banner 3.png",
        "/assets/Ella Banner 4.png"
    ];
    
    const slideImage = document.getElementById("slide-image");
    const prevButton = document.getElementById("prev-slide");
    const nextButton = document.getElementById("next-slide");
    const dots = document.querySelectorAll(".slide-dot");
    
    let currentSlide = 0;
    
    function showSlide(index) {
    
        if (index >= slides.length) {
            index = 0;
        }
    
        if (index < 0) {
            index = slides.length - 1;
        }
    
        currentSlide = index;
    
        slideImage.src = slides[currentSlide];
    
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    nextButton.addEventListener("click", nextSlide);
    prevButton.addEventListener("click", prevSlide);
    
    dots.forEach((dot) => {
    
        dot.addEventListener("click", () => {
    
            const index = Number(dot.dataset.slide);
    
            showSlide(index);
    
        });
    
    });
    
    setInterval(nextSlide, 5000);
}
