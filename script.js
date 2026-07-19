const COIN_START = 1000;
const COIN_PENDING = 4000;
const COIN_FINISH = 5000;

const btn = document.querySelector(".btn");
const coin_frame = document.querySelector(".coin");
const coin_tails = document.querySelector(".coin_tails");
const coin_heads = document.querySelector(".coin_heads");
const content = document.querySelector(".content");

let angle = 0;
btn.addEventListener("click", () => {
    if (coin_frame.classList.contains("animationFly")) return;
    coin_frame.classList.add("animationFly");
    const isHeads = !!oneOrZero();
    angle = nextAngle(isHeads);
    coin_frame.style.setProperty("--flip-angle", `${angle}deg`);

    setTimeout(() => {
        coin_tails.classList.add("active");
        coin_heads.classList.add("active");
    }, COIN_START);

    setTimeout(() => {
        content.innerHTML = isHeads ? "Heads" : "Tails";
    }, COIN_PENDING);

    setTimeout(() => {
        coin_frame.classList.remove("animationFly");
    }, COIN_FINISH);
});

coin_heads.addEventListener("animationend", commit);

function commit() {
    coin_heads.style.transform = `rotateX(${angle}deg)`;
    coin_tails.style.transform = `rotateX(${angle + 180}deg)`;
    coin_heads.classList.remove("active");
    coin_tails.classList.remove("active");
}

function oneOrZero() {
    const rand = Math.random();
    if (rand <= 0.4) {
        return 0;
    } else {
        return 1;
    }
}

function nextAngle(isHeads) {
    return angle - (angle % 360) + 5 * 360 + (isHeads ? 0 : 180);
}