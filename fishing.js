function playClick(){
  const click = document.getElementById("click");
  click.currentTime = 0;
  click.play();
}

function startGame(){
  document.getElementById("home").style.display="none";
  document.getElementById("game").style.display="block";

  const bgm = document.getElementById("bgm");
  bgm.volume = 0.4;
  bgm.play();
}

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let hook = {x:250, y:70, speed:4};
let score = 0;
let wave = 0;
let fishes = [];

for(let i=0;i<6;i++) newFish();

function newFish(){
  fishes.push({
    x: Math.random()*500,
    y: 220 + Math.random()*150,
    s: 1 + Math.random()*2,
    r: 10 + Math.random()*10,
    c: `hsl(${Math.random()*360},80%,60%)`
  });
}

document.addEventListener("keydown", e=>{
  if(e.key=="ArrowLeft") hook.x -= hook.speed;
  if(e.key=="ArrowRight") hook.x += hook.speed;
  if(e.key=="ArrowDown") hook.y += hook.speed;
  if(e.key=="ArrowUp" && hook.y>70) hook.y -= hook.speed;
});

function waves(){
  wave += 0.02;
  ctx.fillStyle = "#0077b6";
  ctx.fillRect(0,0,500,400);
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  for(let y=200;y<400;y+=20){
    ctx.beginPath();
    for(let x=0;x<=500;x+=20){
      let w = Math.sin(x*0.05 + wave + y*0.1) * 5;
      ctx.lineTo(x, y+w);
    }
    ctx.stroke();
  }
}

function boat(){
  ctx.fillStyle="#5a3a1a";
  ctx.beginPath();
  ctx.moveTo(150,50); ctx.lineTo(350,50);
  ctx.lineTo(320,90); ctx.lineTo(180,90);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="#8b5a2b";
  ctx.fillRect(225,20,50,30);
}

function rod(){
  ctx.strokeStyle="#3b240f";
  ctx.lineWidth=4;
  ctx.beginPath();
  ctx.moveTo(250,25);
  ctx.lineTo(hook.x, hook.y);
  ctx.stroke();
}

function drawHook(){
  ctx.fillStyle="silver";
  ctx.beginPath();
  ctx.arc(hook.x, hook.y, 5, 0, Math.PI*2);
  ctx.fill();
}

function drawFish(f){
  ctx.fillStyle=f.c;
  ctx.beginPath();
  ctx.ellipse(f.x,f.y,f.r,f.r/2,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(f.x-f.r,f.y);
  ctx.lineTo(f.x-f.r*1.5,f.y-f.r/2);
  ctx.lineTo(f.x-f.r*1.5,f.y+f.r/2);
  ctx.closePath(); ctx.fill();
}

function moveFish(){
  fishes.forEach(f=>{
    f.x += f.s;
    if(f.x > 530){
      f.x = -30;
      f.y = 220 + Math.random()*150;
    }
  });
}

function catchFish(){
  fishes.forEach(f=>{
    let d = Math.hypot(hook.x-f.x, hook.y-f.y);
    if(d < f.r){
      score++;
      document.getElementById("score").innerText = "Score: " + score;
      const splash = document.getElementById("splash");
      splash.currentTime = 0;
      splash.play();
      f.x = -30;
    }
  });
}

function loop(){
  waves();
  boat();
  rod();
  drawHook();
  fishes.forEach(drawFish);
  moveFish();
  catchFish();
  requestAnimationFrame(loop);
}

loop();

