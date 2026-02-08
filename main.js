function openCard() {
    document.querySelector(".card").classList.add("open");
    document.getElementById("insideCard").classList.add("open");
    document.getElementById("bgMusic").play();
    createFloatingHearts();
    revealImagesOneByOne();
}

function closeCard() {
    document.querySelector(".card").classList.remove("open");
    document.getElementById("insideCard").classList.remove("open");
    document.getElementById("bgMusic").pause();

    let images = document.querySelectorAll(".photo img");
    let messages = document.querySelectorAll(".photo .message");

    images.forEach((img) => {
        img.style.visibility = "hidden";
        img.style.opacity = "0";
        img.style.transform = "scale(0.8)";
    });

    messages.forEach((msg) => {
        msg.style.opacity = "0";
    });
}

// Reveal images one by one
function revealImagesOneByOne() {
    let images = document.querySelectorAll(".photo img");
    let messages = document.querySelectorAll(".photo .message");

    images.forEach((img, index) => {
        setTimeout(() => {
            img.style.visibility = "visible";
            img.style.opacity = "1";
            img.style.transform = "scale(1)";
        }, index * 1500);
    });

    messages.forEach((msg, index) => {
        setTimeout(() => {
            msg.style.opacity = "1";
        }, index * 2000);
    });
}

// Floating Hearts Effect
function createFloatingHearts() {
    for (let i = 0; i < 10; i++) {
        let heart = document.createElement("div");
        heart.classList.add("floating-heart");
        heart.innerHTML = "❤️";  
        
        // Random position and animation speed
        heart.style.left = Math.random() * 90 + "vw";  
        heart.style.fontSize = Math.random() * (40 - 20) + 20 + "px"; 
        heart.style.animationDuration = Math.random() * (6 - 3) + 3 + "s";  

        document.body.appendChild(heart);

        // Remove the heart after animation ends
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}