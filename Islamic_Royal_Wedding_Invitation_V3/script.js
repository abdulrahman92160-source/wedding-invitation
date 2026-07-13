// =========================
// Open Invitation
// =========================

const enterBtn = document.getElementById("enterBtn");
const loader = document.getElementById("loader");
const content = document.getElementById("content");

enterBtn.addEventListener("click", () => {
    loader.style.display = "none";
    content.classList.remove("hidden");
});

// =========================
// Wedding Countdown
// =========================

const weddingDate = new Date("September 5, 2026 20:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {

        document.getElementById("countdown").innerHTML =
        "<h2>✨ Alhamdulillah! Today is the Wedding ✨</h2>";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();

setInterval(updateCountdown,1000);