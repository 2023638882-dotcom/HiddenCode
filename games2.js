/* ===== Start Game ===== */
function startGame(){
  player=document.getElementById("playerName").value||"Player";
  document.getElementById("startScreen").style.display="none";
  document.getElementById("ui").style.display="block";
  resetGame();
  gameRunning=true;
  if(musicOn){ bgMusic.currentTime=0; bgMusic.play(); }
  update();
}

/* ===== Reset Game ===== */
function resetGame(){
  runner={x:200,y:500,dy:0,jump:false,speed:8};
  ghosts=[]; coins=[];
  score=0; level=1; ghostSpeed=2;
  scoreEl.innerText=0; levelEl.innerText=1;
}

/* ===== Controls ===== */
document.addEventListener("keydown",e=>{
  if(!gameRunning||paused) return;
  if(e.code==="ArrowLeft") runner.x-=runner.speed;
  if(e.code==="ArrowRight") runner.x+=runner.speed;
  if(e.code==="Space"&&!runner.jump){ runner.dy=-15; runner.jump=true; jumpSound.play();}
});

/* ===== Touch Controls ===== */
document.getElementById("leftBtn").addEventListener("touchstart",()=>{if(gameRunning&&!paused)runner.x-=runner.speed;});
document.getElementById("rightBtn").addEventListener("touchstart",()=>{if(gameRunning&&!paused)runner.x+=runner.speed;});
document.getElementById("jumpBtn").addEventListener("touchstart",()=>{if(gameRunning&&!paused&&!runner.jump){runner.dy=-15;runner.jump=true;jumpSound.play();}});

/* ===== Spawn Ghosts / Coins ===== */
setInterval(()=>gameRunning&&!paused&&spawnGhost(),1500);
setInterval(()=>gameRunning&&!paused&&coins.push({x:Math.random()*240+80,y:-20}),2000);

function spawnGhost(){
  ghosts.push({x:Math.random()*240+80,y:-40,w:40,h:40,dir:Math.random()>0.5?1:-1});
}

/* ===== Draw Runner ===== */
function drawRunner(){
  ctx.fillStyle="#ffcc80";
  ctx.beginPath(); ctx.arc(runner.x,runner.y-30,10,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#1976d2"; ctx.lineWidth=4;
  ctx.beginPath(); ctx.moveTo(runner.x,runner.y-20); ctx.lineTo(runner.x,runner.y+15); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(runner.x,runner.y+15); ctx.lineTo(runner.x-8*Math.sin(Date.now()/100),runner.y+35);
  ctx.moveTo(runner.x,runner.y+15); ctx.lineTo(runner.x+8*Math.sin(Date.now()/100),runner.y+35);
  ctx.stroke();
}

/* ===== Game Loop ===== */
let fogOffset=0;
function update(){
  if(!gameRunning) return;
  if(paused){ requestAnimationFrame(update); return; }

  ctx.clearRect(0,0,400,600);

  /* Haunted background */
  fogOffset+=0.3;
  ctx.fillStyle="#110010";
  ctx.fillRect(0,0,400,600);

  // Moon
  ctx.fillStyle="rgba(255,100,100,0.3)";
  ctx.beginPath();
  ctx.arc(330,100,50,0,Math.PI*2);
  ctx.fill();

  // Trees silhouettes
  for(let i=0;i<10;i++){
    let x=(i*60 + fogOffset*0.5)%400;
    ctx.fillStyle="#0b1e0b";
    ctx.fillRect(x,350,15,250);
  }

  // Fog
  ctx.fillStyle="rgba(200,200,200,0.07)";
  for(let i=0;i<50;i++){
    ctx.beginPath();
    ctx.arc(Math.random()*400,Math.random()*600,Math.random()*50,0,Math.PI*2);
    ctx.fill();
  }

  // Ground
  ctx.fillStyle="#3e2f2f";
  ctx.fillRect(70,0,260,600);

  // Level & speed
  level=Math.floor(score/10)+1;
  levelEl.innerText=level;
  ghostSpeed=2+level*0.5;

  drawRunner();

  // Physics
  runner.y+=runner.dy;
  runner.dy+=1;
  if(runner.y>=500){runner.y=500;runner.dy=0;runner.jump=false;}
  runner.x=Math.max(90,Math.min(310,runner.x));

  // Ghosts
  ghosts.forEach((g,i)=>{
    g.y+=ghostSpeed;
    g.x+=g.dir*1.5;
    if(g.x<90||g.x>300) g.dir*=-1;
    ctx.fillStyle="rgba(255,0,0,0.7)";
    ctx.fillRect(g.x,g.y,g.w,g.h);
    if(runner.x>g.x-15&&runner.x<g.x+g.w+15&&runner.y+35>g.y&&runner.y-35<g.y+g.h){ endGame(); }
    if(g.y>600){ ghosts.splice(i,1); score++; scoreEl.innerText=score;}
  });

  // Coins
  coins.forEach((c,i)=>{
    c.y+=3;
    ctx.fillStyle="#ffd700";
    ctx.beginPath(); ctx.arc(c.x,c.y,8,0,Math.PI*2); ctx.fill();
    if(Math.abs(runner.x-c.x)<15 && Math.abs(runner.y-c.y)<20){ score+=5; scoreEl.innerText=score; coinSound.play(); coins.splice(i,1);}
  });

  requestAnimationFrame(update);
}
