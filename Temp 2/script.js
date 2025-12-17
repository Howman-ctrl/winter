const adminLogin = "admin";
const adminPass = "Snow123";

const loginModal = document.getElementById("loginModal");
const mainContent = document.getElementById("mainContent");
const adminPanel = document.getElementById("adminPanel");
const loginBtn = document.getElementById("loginBtn");
const guestBtn = document.getElementById("guestBtn");
const loginError = document.getElementById("loginError");

const addMovieBtn = document.getElementById("addMovieBtn");
const moviesContainer = document.getElementById("moviesContainer");
const videoModal = document.getElementById("videoModal");
const moviePlayer = document.getElementById("moviePlayer");
const closeVideoBtn = document.getElementById("closeVideoBtn");

// Логин
loginBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === adminLogin && password === adminPass) {
        loginModal.classList.add("hidden");
        adminPanel.classList.remove("hidden");
        mainContent.classList.remove("hidden");
        loginError.textContent = "";
    } else {
        loginError.textContent = "Неверный логин или пароль!";
    }
});

// Гость
guestBtn.addEventListener("click", () => {
    loginModal.classList.add("hidden");
    mainContent.classList.remove("hidden");
});

// Добавление фильма (только админ)
addMovieBtn.addEventListener("click", () => {
    const title = document.getElementById("movieTitle").value;
    const posterFile = document.getElementById("posterInput").files[0];
    const videoFile = document.getElementById("videoInput").files[0];

    if(!title || !posterFile || !videoFile) {
        alert("Заполните все поля!");
        return;
    }

    const posterURL = URL.createObjectURL(posterFile);
    const videoURL = URL.createObjectURL(videoFile);

    const movieCard = document.createElement("div");
    movieCard.className = "movie-card";
    movieCard.innerHTML = `<img src="${posterURL}" alt="${title}"><p>${title}</p>`;
    movieCard.addEventListener("click", () => {
        moviePlayer.src = videoURL;
        videoModal.classList.remove("hidden");
        moviePlayer.play();
    });

    moviesContainer.appendChild(movieCard);

    // Очистка полей
    document.getElementById("movieTitle").value = "";
    document.getElementById("posterInput").value = "";
    document.getElementById("videoInput").value = "";
});

// Закрытие видео
closeVideoBtn.addEventListener("click", () => {
    videoModal.classList.add("hidden");
    moviePlayer.pause();
    moviePlayer.src = "";
});

// ---- СНЕГ ----
const snowContainer = document.getElementById("snow");
const snowflakeCount = 100;

for(let i = 0; i < snowflakeCount; i++){
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";
    snowflake.style.left = Math.random() * window.innerWidth + "px";
    snowflake.style.fontSize = (Math.random() * 10 + 10) + "px";
    snowflake.style.animationDuration = (Math.random() * 5 + 5) + "s";
    snowflake.style.opacity = Math.random();
    snowContainer.appendChild(snowflake);
}

