const COIN_START = 1000;
const COIN_PENDING = 4000;
const COIN_FINISH = 5000;

const btn = document.querySelector(".btn");
const coin_frame = document.querySelector(".coin");
const coin_tails = document.querySelector(".coin_tails");
const coin_heads = document.querySelector(".coin_heads");

btn.addEventListener("click", () => {
    if (coin_frame.classList.contains("animationFly")) return;
    coin_frame.classList.add("animationFly");

    setTimeout(() => {
        coin_tails.classList.add("active");
        coin_heads.classList.add("active");
    }, COIN_START);

    setTimeout(() => {
        coin_tails.classList.remove("active");
        coin_heads.classList.remove("active");
    }, COIN_PENDING);

    setTimeout(() => {
        coin_frame.classList.remove("animationFly");
    }, COIN_FINISH);
});