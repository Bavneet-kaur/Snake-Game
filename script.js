const gameContainer = document.querySelector('.gameContainer')
const board = document.querySelector('.board');
const score = document.getElementById('score');
const time = document.getElementById('time');
const highScore = document.getElementById('highScore');
const gameover = document.getElementById('gameover');
const restartBtn = document.getElementById('restartBtn');

const blockw = 50, blockh = 50;
const cols = Math.floor(board.clientWidth / blockw);
const rows = Math.floor(board.clientHeight / blockh);

const blocks = {};
const snake = [
    { x: 1, y: 3 },
    { x: 1, y: 4 },
    { x: 1, y: 5 },
]

let direction = 'right';
let food = null;
let scores = 0;
let timer = 0;
let highScores = 0;
highScore.innerText = highScores;
let game = true;

/** grid in the board */
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        // block.innerText = (`${i}-${j}`);
        blocks[`${i}-${j}`] = block
    }
}

/**generating food */
function generateFood() {
    let fx, fy;
    do {
        fx = Math.floor(Math.random() * rows);
        fy = Math.floor(Math.random() * cols);
    }
    while (snake.some(s => s.x === fx && s.y === fy));
    food = { x: fx, y: fy };
}

function render() {
    Object.values(blocks).forEach(b => {
        b.classList.remove('fill');
        b.classList.remove('food');
    });
    snake.forEach(s => {
        const block = blocks[`${s.x}-${s.y}`];
        // console.log(block)
        if (block) {
            block.classList.add('fill');
        }
    })
    if (food) {
        const foodb = blocks[`${food.x}-${food.y}`];
        if (foodb) {
            foodb.classList.add('food');
        }
    }
}

/**keyboard controls */
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && direction !== 'right') {
        direction = 'left'
    }
    if (e.key === 'ArrowRight' && direction !== 'left') {
        direction = 'right'
    }
    if (e.key === 'ArrowUp' && direction !== 'down') {
        direction = 'up'
    }
    if (e.key === 'ArrowDown' && direction !== 'up') {
        direction = 'down'
    }
    if(e.key === "Enter" && !game){
        restartGame();
    }
});

/** mobile swipe */
let startX, startY;
document.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;

});
document.addEventListener('touchend', (e) => {
    let endX = e.changedTouches[0].clientX;
    let endY = e.changedTouches[0].clientY;
    let dx = endX - startX;
    let dy = endY - startY;
    if (Math.abs(dx) > Math.abs(dy)) {
        if (dx > 0 && direction !== 'left') direction = 'right';
        else if (direction !== 'right') direction = 'left';
    } else {
        if (dy > 0 && direction !== 'up') direction = 'down';
        else if (direction !== 'down') direction = 'up';
    }
});

/** calculating  time*/
setInterval(() => {
    if (!game) return;
    timer++;
    let sec = timer % 60;
    let min = Math.floor(timer / 60);
    sec = sec < 10 ? '0' + sec : sec;
    min = min < 10 ? '0' + min : min;
    time.innerText = `${min}:${sec}`;

}, 600);

function gameLoop() {
    if (!game) return;
    let head = { ...snake[0] };
    if (direction === 'left') head.y--;
    if (direction === 'right') head.y++;
    if (direction === 'up') head.x--;
    if (direction === 'down') head.x++;

    /* wall collision */
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= rows ||
        head.y >= cols
    ) {
        gameOver();
        return;
    }
    snake.unshift(head);
    /* food eaten */
    if (food && head.x === food.x && head.y === food.y) {
        scores += 10;
        score.innerText = scores;
        generateFood();
    } else {
        snake.pop();
    }
    render();
}

function gameOver() {
    game = false;

    gameover.style.display = 'flex';
    gameContainer.classList.add('blur');

    if (scores > highScores) {
        highScores = scores;
        highScore.innerText = highScores;
    }
}

restartBtn.addEventListener('click', restartGame);
function restartGame(){
    snake.length = 0;
    snake.push(
        {x:1,y:3},
        {x:1,y:4},
        {x:1,y:5}
    );
    direction = 'right';
    scores = 0;
    timer = 0;
    score.innerText = 0;
    time.innerText = '00:00';
    game = true;
    gameover.style.display = 'none';
    gameContainer.classList.remove('blur');
    generateFood();
    render();
}

generateFood();
render();

const gameInterval = setInterval(gameLoop, 200);