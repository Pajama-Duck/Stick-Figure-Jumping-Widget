import Color from "./Color";
import Layer from "./Layer";
import Renderer from "./Renderer";
import Tile from "./Tile";
import Vector from "./Vector";
import Platform from "./Game-Components/Platform";
import TextBox from "./Game-Components/TextBox";
import Button from "./Game-Components/Button";

const WIDTH = 40;
const HEIGHT = 30;
var gameRunning = false;
var gravityActive = true;
var isTouchingGround = true;
var score_ones = 0;
var score_tens = 0;
var score_hundreds = 0;





//all layers
const layers: Record<string, Layer> = {
  background: new Layer({ size: new Vector(WIDTH, HEIGHT) }),
  platforms: new Layer({size: new Vector(WIDTH, HEIGHT)}),
  actor: new Layer({ size: new Vector(WIDTH, HEIGHT) }),
  scoreboard: new Layer({size: new Vector(WIDTH, 3)}),
  pauseScreen: new Layer({size: new Vector(WIDTH, HEIGHT)}),
  gameOver: new Layer({size: new Vector(WIDTH, HEIGHT)}),
  titleScreen: new Layer({size: new Vector(WIDTH, HEIGHT)})
};


/*******************************************************************************************************
 *                                      Layer Elements                                                 *
 *******************************************************************************************************/
//start screen layer elements
const blankScreen = Array.from({ length: WIDTH*HEIGHT }, (_, i) => {
  const x = i % WIDTH;1
  const y = Math.floor(i / WIDTH);

  return new Tile({
    char: ' ',
    pos: new Vector(x, y),
    background: new Color(0, 0, 0, 255)
  });
});

const title = new TextBox("Platform Jumper", new Vector(WIDTH/2 - 8, HEIGHT/2));

const startButton = new Button(11, 3, new Vector(WIDTH/2 - 6, HEIGHT/2 + 2), "Start");


//game layer elements
const player = new Tile({
  background: new Color(0,0,0,0),
  char: '',
  color: new Color(255, 0, 0),
  isVisible: true,
  pos: new Vector(WIDTH/2, HEIGHT-1)
});

const playerBodyStanding = Array.from({length: 9}, (_, i) => {
  var key = "";
  var x = player.pos.x;
  var y = player.pos.y;
  if(i == 0 || i ==1 || i == 2){
    x = player.pos.x - 1 + i;
    y = player.pos.y - 2;
    if(i==1){
      key = "0";
    } else {
      key = "";
    }
  } else if(i == 3 || i == 4 || i == 5){
    x = player.pos.x - 4 + i;
    y = player.pos.y - 1;
    if (i == 3) {
      key = "/";
    } else if (i == 4){
      key = "|";
    } else if (i == 5) {
      key = "\\";
    }
  } else if(i == 6 || i == 7 || i == 8){
    x = player.pos.x - 7 + i;
    y = player.pos.y;
    if (i == 6 || i == 8){
      key = "L";
    } else {
      key = "";
    }
  }
  
  return new Tile({
    char: key,
    pos: new Vector(x, y),
    color: new Color(255, 0, 0),
    isVisible: true,
    background: new Color(0, 0, 0, 0)
  })


})


//score and pause layer elements
var scoreboard = Array.from({length: 3}, (_, i) => {
  const x = i;
  const y = 1;

  return new Tile({
    char: '0',
    pos: new Vector(x, y),
  })
});

const pause_button = new Button(4, 3, new Vector(WIDTH - 4, 0), "||");

const pause_text = new TextBox("You have Paused the Game", new Vector(WIDTH / 2 - 12, HEIGHT/2 - 2));
const resume_psa = new TextBox("Press the down arrow to resume", new Vector(WIDTH/2 - 15, HEIGHT/2 + 2));

// game end elements

const endBackground = Array.from({ length: WIDTH*HEIGHT }, (_, i) => {
  const x = i % WIDTH;1
  const y = Math.floor(i / WIDTH);

  return new Tile({
    char: ' ',
    pos: new Vector(x, y),
    color: new Color(0, 0, 0, 1)
  });
});

var endText = new TextBox("Game Over", new Vector(WIDTH / 2 - 4, HEIGHT/2 - 2));
var scoreText = new TextBox("Score: 000", new Vector(WIDTH / 2 - 5, HEIGHT/2 + 2));
var restart = new Button(9, 3, new Vector(WIDTH/2 - 4, HEIGHT/2 + 4), "Restart");



// background elements 
const backgroundTiles = Array.from({ length: WIDTH*HEIGHT }, (_, i) => {
  const x = i % WIDTH;1
  const y = Math.floor(i / WIDTH);

  return new Tile({
    char: '.',
    pos: new Vector(x, y),
    color: new Color(255, 255, 255, 0.3)
  });
});



var platform = Array.from({length: HEIGHT/3}, (_, i) => {
  return new Platform(Math.floor(Math.random() * (WIDTH-4)), (HEIGHT-1) - (3*i));
});



/*******************************************************************************************************
 *                                       Layer Rendering                                               *
 *******************************************************************************************************/

//add layers to the renderer
const renderer = new Renderer();
renderer.setSize(20);
renderer.addLayer('background', layers.background);
renderer.addLayer('platforms', layers.platforms);
renderer.addLayer('actor', layers.actor);
renderer.addLayer('scoreboard', layers.scoreboard);
renderer.addLayer('title', layers.titleScreen);



//adds a weird effect to the background but I don't need that
/*renderer.onBeforeDraw(() => {
  layers.background.operations.forEach(op => {
    const newAlpha = (Math.sin(op.pos.x / op.pos.y + 5) + 1) / 2;
    op.color.a = newAlpha;
  })
}) */


var draw = () => {
  backgroundTiles.forEach(tile => layers.background.draw(tile));
  layers.actor.draw(player);
  playerBodyStanding.forEach(tile => layers.actor.draw(tile));
  platform.forEach(Platform => Platform.tiles.forEach(tile => layers.platforms.draw(tile)));
  scoreboard.forEach(tile => layers.scoreboard.draw(tile));
  pause_button.tiles.forEach(tile => layers.scoreboard.draw(tile));
  blankScreen.forEach(tile => layers.titleScreen.draw(tile));
  title.tiles.forEach(tile => layers.titleScreen.draw(tile));
  pause_text.tiles.forEach(tile => layers.pauseScreen.draw(tile));
  resume_psa.tiles.forEach(tile => layers.pauseScreen.draw(tile));
  startButton.tiles.forEach(tile => layers.titleScreen.draw(tile));
  endBackground.forEach(tile => layers.gameOver.draw(tile));
  endText.tiles.forEach(tile => layers.gameOver.draw(tile));
  scoreText.tiles.forEach(tile => layers.gameOver.draw(tile));
  restart.tiles.forEach(tile => layers.gameOver.draw(tile));
  renderer.commit();

  requestAnimationFrame(draw);
}

draw();
//controls for character



/*******************************************************************************************************
 *                                              Events                                                 *
 *******************************************************************************************************/

//jumping game character movement
document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp': {
      if(isTouchingGround == true && gameRunning == true){
        

        
        characterJumpAnimate;
      setTimeout(characterJump, 50);
      setTimeout(characterJump, 50);
      setTimeout(characterJump, 75);
      setTimeout(characterJump, 100);
      setTimeout(characterJump, 125);
      setTimeout(characterJump, 150);
      setTimeout(characterJump, 175);
      setTimeout(characterJump, 225);
      setTimeout(characterJump, 250);
        
      }
      break;
      
    }
    case 'ArrowLeft': {
      if(!(player.pos.x !<= 1) && gameRunning == true){
        player.pos.add(new Vector(-1, 0));
        playerBodyStanding.forEach(tile => tile.pos.add(new Vector(-1, 0)));
        if(playerOnPlatform() == false && player.pos.y < HEIGHT - 1){
          isTouchingGround = false;
        }
      }
      
      break;
    }
    case 'ArrowRight': {
      if(!(player.pos.x >= WIDTH - 2) && gameRunning == true){
        player.pos.add(new Vector(1, 0));
        playerBodyStanding.forEach(tile => tile.pos.add(new Vector(1, 0)));
        if(playerOnPlatform() == false && player.pos.y < HEIGHT - 1){
          isTouchingGround = false;
        }
      }
      
      break;
    }
  }
})

//disable scrolling with arrow keys while playing the game

function arrow_keys_handler(e: KeyboardEvent) {
  if (gameRunning && [
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    " ", "PageUp", "PageDown", "Home", "End"
  ].includes(e.key)) {
    e.preventDefault();
  }
};
document.addEventListener("keydown", arrow_keys_handler, false);

pause_button.addEvent(pauseGame);
startButton.addEvent(startGame);


/*******************************************************************************************************
 *                                      Miscellaneous Functions                                        *
 *******************************************************************************************************/
var fallingChar: number;
var fallingPlat: number;
//gravity ( character falls if not on ground or platform)
function characterFalls(){
  if(isTouchingGround == false && gameRunning == true && gravityActive == true){
    player.pos.add(new Vector(0, 1));
    playerBodyStanding.forEach(tile => tile.pos.add(new Vector(0, 1)));
    if(player.pos.y >= HEIGHT ) {
      gameOver(winCondition.lose);
      player.pos.y -= 1;
      playerBodyStanding.forEach(tile => tile.pos.add(new Vector(0, -1)));
      
    }else if(playerOnPlatform()){ //player standing on platform 
      isTouchingGround = true;
    } 
  } 
}

function platformsFall(){
  if(gameRunning == true){
    if(playerOnPlatform() == true){
      player.pos.add(new Vector(0, 1));
      playerBodyStanding.forEach(tile => tile.pos.add(new Vector(0, 1)));
    }
    platform.forEach(Platform => {
      Platform.tiles.forEach(tile => tile.pos.y += 1);
      if (Platform.tiles[1].pos.y >= HEIGHT){
        Platform.tiles.forEach(tile => tile.pos.y = 0);
        Platform.tiles[0].pos.x = Math.floor(Math.random() * (WIDTH - 4));
        Platform.tiles[1].pos.x = Platform.tiles[0].pos.x +1;
        Platform.tiles[2].pos.x = Platform.tiles[0].pos.x +2;
        Platform.tiles[3].pos.x = Platform.tiles[0].pos.x +3;
      }
    });
    ++score_ones;
    if(score_ones >= 10){
      ++score_tens;
      score_ones = 0;
      if(score_tens >= 10) {
        ++score_hundreds;
        score_tens = 0;
        if(score_hundreds >= 10){
          gameRunning = false;
        }
      }
      if(score_hundreds == 0 && score_tens == 5 && score_ones == 0){
        clearInterval(fallingPlat);
        fallingPlat = setInterval(platformsFall, 750);
      }
      if(score_hundreds == 1 && score_tens == 0 && score_ones == 0){
        clearInterval(fallingPlat);
        fallingPlat = setInterval(platformsFall, 500);
      }
    }
    if(score_hundreds == 9 && score_tens == 9 && score_ones == 9){
      gameOver(winCondition.win);
    }
    scoreboard[0].char = score_hundreds.toString();
    scoreboard[1].char = score_tens.toString();
    scoreboard[2].char = score_ones.toString();

  }
}

async function characterJumpAnimate(){
  playerBodyStanding[6].char = "7";
  playerBodyStanding[8].char = "7";
  await wait(100);
  playerBodyStanding[6].char = "|";
  playerBodyStanding[8].char = "|";
  player.pos.add(new Vector(0, -1));
  playerBodyStanding.forEach(tile => tile.pos.add(new Vector(0, -1)));
  return;
}

function characterJump(){
  playerBodyStanding[6].char = "7";
  playerBodyStanding[8].char = "7";
  player.pos.add(new Vector(0, -1));
  playerBodyStanding.forEach(tile => tile.pos.add(new Vector(0, -1)));
  isTouchingGround = false;
}

function playerOnPlatform(): boolean
{
  var onAThing = false;
  platform.forEach(Platform => {
    if(player.pos.y == Platform.tiles[1].pos.y -1 && (player.pos.x == Platform.tiles[0].pos.x || player.pos.x == Platform.tiles[1].pos.x || player.pos.x == Platform.tiles[2].pos.x || player.pos.x == Platform.tiles[3].pos.x)){ //player standing on platform 
      playerBodyStanding[6].char = "L";
      playerBodyStanding[8].char = "L";
      onAThing = true;
    } else if (player.pos.y == Platform.tiles[1].pos.y && (player.pos.x == Platform.tiles[0].pos.x || player.pos.x == Platform.tiles[1].pos.x || player.pos.x == Platform.tiles[2].pos.x || player.pos.x == Platform.tiles[3].pos.x)){ //make it easier for the player to stand on a platform (accounts for small amout of lag))
      player.pos.add(new Vector(0, -1));
      playerBodyStanding.forEach(tile => tile.pos.add(new Vector(0, -1)));
      playerBodyStanding[6].char = "L";
      playerBodyStanding[8].char = "L";
      onAThing = true;
    };
  });
  return onAThing;
}


function wait(ms: any) {
  return new Promise(resolve =>setTimeout(resolve, ms));
}


//event functions
function startGame(){
  renderer.removeLayer("title", layers.titleScreen);
  renderer.removeLayer("gameOver", layers.gameOver);
  player.pos.x = Math.floor(WIDTH/2);
  player.pos.y = HEIGHT - 1;
  const standingChars = ["", "0", "", "/", "|", "\\", "L", "", "L"];
  playerBodyStanding.forEach((tile, i) => {
    tile.pos.x = player.pos.x - 1 + i % 3;
    tile.pos.y = player.pos.y - 2 + Math.floor(i / 3);
    tile.char = standingChars[i];
  });
  isTouchingGround = true;
  score_hundreds = 0;
  score_tens = 0;
  score_ones = 0;
  scoreboard.forEach(tile => tile.char = "0");
  fallingChar = setInterval(characterFalls, 200);
  fallingPlat = setInterval(platformsFall, 1000);
  document.addEventListener('keydown', listenForJump);
}

function listenForJump(j: KeyboardEvent){
  if(j.key == 'ArrowUp'){
      runGame();
  }
  
}

function listenForDown(j: KeyboardEvent){
  if(j.key == 'ArrowDown'){
    gameRunning = true;
    renderer.removeLayer("pauseScreen", layers.pauseScreen);
    document.removeEventListener('keydown', listenForJump);
  }
}

function runGame(){
  gameRunning = true;
  document.removeEventListener('keydown', listenForJump);

  //run the first jump
  characterJumpAnimate;
    setTimeout(characterJump, 50);
    setTimeout(characterJump, 50);
    setTimeout(characterJump, 75);
    setTimeout(characterJump, 100);
    setTimeout(characterJump, 125);
    setTimeout(characterJump, 150);
    setTimeout(characterJump, 175);
    setTimeout(characterJump, 225);
    setTimeout(characterJump, 250);
}

function pauseGame(){
  gameRunning = false;
  renderer.addLayer("pauseScreen", layers.pauseScreen);

  document.addEventListener('keydown', listenForDown);
}

function gameOver(winCon: winCondition){
  gameRunning = false;
  clearInterval(fallingPlat);
  clearInterval(fallingChar);
  renderer.addLayer("gameOver", layers.gameOver);
  restart.addEvent(startGame);
  scoreText.tiles[7].char = score_hundreds.toString();
  scoreText.tiles[8].char = score_tens.toString();
  scoreText.tiles[9].char = score_ones.toString();
  switch(winCon){
    case 0:
      endText = new TextBox(" You Win ", new Vector(WIDTH / 2 - 4, HEIGHT/2 - 2));
      break;
    case 1:
      break;
  }
  

}



enum winCondition{win, lose};

/* Character Assets

  O        O         O        O        O
 /|\      /|\       /|\      /|\      /|\
_/\_      L_L       7 7      / \      | |


*/




