const titleBtn = document.getElementById('gameTitleBtn');
const retryBtn = document.getElementById('retryBtn');
const burger = document.getElementById('burger');
const burgerBtn = document.getElementById('burgerBtn');
const burgerMenu = document.getElementById('burgerMenu');
const burger_openBtn = document.getElementById('burger_openBtn');

const backBtn = document.getElementById('backBtn'); //戻るボタン

const level_image = document.getElementById('level_image')

function closeBurger() {
    burgerMenu.style.display = "none";
    burger.style.display = "flex";
}

burgerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    play("asset/se/可愛い動作.mp3")
    burger.style.display = "none";
    burgerMenu.style.display = "flex";
});

burger_openBtn.addEventListener("click", () => {
    play("asset/se/可愛い動作.mp3")
    closeBurger();
});

burgerMenu.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", closeBurger);
});

document.addEventListener("click", (e) => {
    const isMenuOpen = burgerMenu.style.display === "flex";
    if (isMenuOpen && !burgerMenu.contains(e.target)) {
        closeBurger();
    }
});

document.addEventListener("keydown", (e) => {
  closeBurger();
});

titleBtn.addEventListener('click', () => {
    play("asset/se/可愛い動作.mp3")
    burgerMenu.style.display = "none";
    burger.style.display = "flex";
    changeScene("titleScreen");
    playBgm("title")
});

retryBtn.addEventListener('click', () => {

    //ゴール演出以降は操作できない
    if (isGoalAnimation) return;

    play("asset/se/シーン切り替え1.mp3")
    //ステージを初期化
    initGame();

    burgerMenu.style.display = "none";
    burger.style.display = "flex";

    //ゲーム画面へ
    changeScene("gameScreen");
    playBgm("game");
});

backBtn.addEventListener('click', () => {

    //ゴール演出中またはゴール後は操作できない
    if (isGoalAnimation || isClear) return;

    //回転演出中は無効化
    if (owlLiftPhase !== "none") return;

    undoGame();
});

//クリア画面に遷移
function gameClear()
{
    changeScene("clearScreen");
    playBgm("clear");
}

const levelImagePaths = {
    "tutorial": "asset/ui/TUTORIAL_game.png",
    "easy": "asset/ui/EASY_game.png",
    "normal": "asset/ui/NORMAL_game.png",
    "hard": "asset/ui/HARD_game.png",
    "ex": "asset/ui/EXTRA_game.png",
};

function LevelImage(level) {
    level_image.src = levelImagePaths[level];
}