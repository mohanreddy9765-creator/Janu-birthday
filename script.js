
setTimeout(() => {
    loading.style.display = "none";
    login.style.display = "flex";
}, 3000);

let count = 0;
let opened = {};

function unlock() {

    if (
        pass.value.toLowerCase()
        === "janu"
    ) {

        login.style.display =
            "none";

        app.style.display =
            "block";

        song.play();

    }
    else {
        alert(
            "Wrong Code ❤️"
        );
    }

}
function show(text) {
    popup.innerHTML =
        text +
        '<br><br><button onclick="closePop()">Close</button>';

    popup.style.display = "flex";
}

function closePop() {
    popup.style.display = "none";
}

function finish() {
    popup.innerHTML = `
        <h1 class="rainbow">
            🎂 HAPPY BIRTHDAY AKKA ❤️
        </h1>

        <img src="letter.jpg" class="popup-img">

        <h2>
            Love You Forever ❤️
        </h2>
    `;

    popup.style.display = "flex";

    confetti({
        particleCount: 300,
        spread: 180
    });

    song.play();
}

function openOnce(name) {
    if (opened[name]) return false;

    opened[name] = true;
    count++;

    if (count === 7) {
        finish();
    }

    return true;
}

function gift() {
    if (!openOnce("gift")) return;

    show(`
        <h1>🎁 You are the best sister ❤️</h1>
        <img src="gift.jpg" class="popup-img">
    `);
}

function balloon() {
    if (!openOnce("balloon")) return;

    show(`
        <h1>🎈 Happy memories together ❤️</h1>
        <img src="balloon.jpg" class="popup-img">
    `);
}

function heart() {
    if (!openOnce("heart")) return;

    show(`
        <h1>❤️ Every memory with you is precious to me. ❤️</h1>
        <img src="heart.png" class="popup-img">
    `);
}

function star() {
    if (!openOnce("star")) return;

    show(`
        <h1>⭐ Keep shining always AKKA ❤️</h1>
        <img src="star.jpg" class="popup-img">
    `);
}

function camera() {
    if (!openOnce("camera")) return;

    show(`
        <h1>📸 Smile! More memories to come AKKA ❤️</h1>
        <img src="camera.jpg" class="popup-img">
    `);
}

function letter() {
    if (!openOnce("letter")) return;

    show(`
        <h1>💌 Dear Akka,<br>Happy Birthdayyyyyy❤️</h1>
        <img src="letter.jpg" class="popup-img">
    `);
}

function teddy() {
    if (!openOnce("teddy")) return;

    show(`
        <h1>🐻 Teddy says: Happy Birthday AKKA❤️</h1>
        <img src="teddy.jpg" class="popup-img">
    `);
}

for (let i = 0; i < 100; i++) {
    let s = document.createElement("div");

    s.className = "starParticle";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";

    stars.appendChild(s);
}