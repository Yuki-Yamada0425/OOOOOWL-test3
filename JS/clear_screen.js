//level = localStorage.getItem("level");
const clearTitleBtn = document.getElementById('TitleBtn');
const nextLevelBtn = document.getElementById('nextLevelBtn');
const RetryBtn = document.getElementById('RetryBtn');

nextLevelBtn.addEventListener('click', () => {
    if (nextLevel()) {
        initGame();
        play("asset/se/可愛い動作.mp3")
        burgerMenu.style.display = "none";
        burger.style.display = "flex";
        changeScene("gameScreen");
        playBgm("game");
        LevelImage(currentLevel); 
    }
    else {
        console.log("全部クリア");
    }
});

RetryBtn.addEventListener('click', () => {
    //ステージを初期化
    initGame();
    play("asset/se/可愛い動作.mp3")
    burgerMenu.style.display = "none";
    burger.style.display = "flex";

    //ゲーム画面へ
    changeScene("gameScreen");
    playBgm("game");
});

clearTitleBtn.addEventListener('click', () => {
    play("asset/se/可愛い動作.mp3")
    burgerMenu.style.display = "none";
    burger.style.display = "flex";
    changeScene("titleScreen");
    playBgm("title");
});
