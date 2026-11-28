(() => {
  const can=document.querySelector('#game'),ctx=can.getContext('2d');
  const S={title:document.querySelector('#title-screen'),select:document.querySelector('#select-screen'),game:document.querySelector('#game-screen'),over:document.querySelector('#gameover-screen'),victory:document.querySelector('#victory-screen')};
  const paths={sonia:'pics/player_1.png',veronica:'pics/player_3.png',beatrice:'pics/player_2.png',enemy:'pics/icon_enemy.png'},pic={};Object.entries(paths).forEach(([n,s])=>{pic[n]=new Image();pic[n].src=s});
  const types={sonia:{name:'SONIA',speed:235,jump:660,leaf:true},veronica:{name:'VERONICA',speed:295,jump:732},beatrice:{name:'BEATRICE',speed:360,jump:882,thought:true}};
  const key={left:false,right:false,jump:false};let W,H,g,who,running=false,last=0,timer;
  const rand=(a,b)=>a+Math.random()*(b-a),expo=mean=>-Math.log(1-Math.random())*mean,hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  function screen(n){Object.entries(S).forEach(([k,v])=>v.hidden=k!==n)}
  function size(){const r=can.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=Math.max(320,r.width|0);H=Math.max(400,r.height|0);can.width=W*d;can.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
  function msg(t){const e=document.querySelector('#event-message');clearTimeout(timer);e.textContent=t;e.classList.remove('show');void e.offsetWidth;e.classList.add('show');timer=setTimeout(()=>e.classList.remove('show'),1200)}
  function platform(){g.np+=rand(260,390);g.blocks.push({x:g.np,y:H-rand(150,360),w:rand(48,90),h:18})}
  function leaf(){g.nl+=rand(360,650);g.leaves.push({x:g.nl,y:H-rand(105,270),r:13})}
  function enemy(){const type=(Math.random()*3)|0;g.enemies.push({type,x:g.cam+(type===2?-60:W+70),y:H-87,w:50,h:55,born:g.t,phase:rand(0,3)})}
  function start(id){running=false;Object.keys(key).forEach(k=>key[k]=false);who=types[id];screen('game');S.game.focus({preventScroll:true});size();document.querySelector('#player-name').textContent=who.name;document.querySelector('#player-sprite').src=paths[id];g={cam:0,score:0,celebrated:false,np:160,nl:540,nextEnemy:5+expo(2.2),nextThought:1,t:0,blocks:[],leaves:[],enemies:[],p:{x:180,y:H-96,w:32,h:40,vx:0,vy:0,ground:false,slow:0,stuck:0,thought:0,face:1}};for(let i=0;i<7;i++)platform();for(let i=0;i<7;i++)leaf();running=true;last=performance.now();requestAnimationFrame(loop);msg('VIA!')}
  function gameOver(){running=false;document.querySelector('#final-score').textContent=String(g.score).padStart(6,'0');screen('over')}
  function loop(n){if(!running)return;const d=Math.min(.035,(n-last)/1000);last=n;update(d);if(!running)return;draw();requestAnimationFrame(loop)}
  function update(d){const p=g.p;g.t+=d;p.slow=Math.max(0,p.slow-d);p.stuck=Math.max(0,p.stuck-d);p.thought=Math.max(0,p.thought-d);
    if(who.thought&&g.t>=g.nextThought){if(!p.stuck&&Math.random()<.01){p.stuck=5;p.thought=5;msg('...');}g.nextThought+=1}
    if(p.stuck>0)p.vx=0;else{const m=(key.right?1:0)-(key.left?1:0),speed=who.speed*(p.slow>0?.43:1);p.vx=m*speed;if(m)p.face=m;if(key.jump&&p.ground){p.vy=-who.jump;p.ground=false;key.jump=false}}
    p.vy+=1540*d;p.x+=p.vx*d;p.y+=p.vy*d;p.x=Math.max(g.cam+12,p.x);p.ground=false;const floor=H-30;if(p.y+p.h>=floor){p.y=floor-p.h;p.vy=0;p.ground=true}
    for(const b of g.blocks)if(p.vy>=0&&p.x+p.w>b.x&&p.x<b.x+b.w&&p.y+p.h>=b.y&&p.y+p.h<=b.y+b.h+25){p.y=b.y-p.h;p.vy=0;p.ground=true}
    if(p.x>g.cam+W*.42)g.cam+=(p.x-g.cam-W*.42)*Math.min(1,d*4);while(g.np<g.cam+W+600)platform();while(g.nl<g.cam+W+500)leaf();if(g.t>=g.nextEnemy){enemy();g.nextEnemy=g.t+enemyDelay()}
    for(const l of g.leaves)if(!l.dead&&hit(p,{x:l.x-l.r,y:l.y-l.r,w:l.r*2,h:l.r*2})){l.dead=true;if(who.leaf){p.slow=10;msg('FOGLIA! PIÙ LENTA')}else{g.score+=150;msg('+150')}}
    for(const e of g.enemies){if(e.type===0)e.x-=155*d;if(e.type===1){e.x-=130*d;e.y=H-87-Math.abs(Math.sin((g.t+e.phase)*4))*100}if(e.type===2){e.x+=Math.sign(p.x-e.x)*72*d;if(g.t-e.born>30)e.dead=true}if(hit(p,e)){gameOver();return}}
    g.score=Math.max(g.score,(g.cam/4)|0);g.blocks=g.blocks.filter(b=>b.x+b.w>g.cam-150);g.leaves=g.leaves.filter(l=>l.x>g.cam-100&&!l.dead);g.enemies=g.enemies.filter(e=>!e.dead&&e.x>g.cam-150&&e.x<g.cam+W+200);document.querySelector('#score').textContent=String(g.score).padStart(6,'0');if(g.score>=10000&&!g.celebrated){g.celebrated=true;running=false;Object.keys(key).forEach(k=>key[k]=false);screen('victory')}}
  const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x|0,y|0,Math.ceil(w),Math.ceil(h))};
  // Almeno 5 secondi meno punti/1000; la coda casuale rende gli arrivi pseudo-Poissoniani.
  function enemyDelay(){const progress=Math.min(g.score,2000)/2000,minGap=Math.max(.1,5-g.score/1000);return minGap+expo(2.2-1.3*progress)}
  function jungle(){const c=g.cam;rect(0,0,W,H,'#69b8ad');for(let x=-((c*.08)%150);x<W+150;x+=150){rect(x,70,26,H-100,'#70b4a2');rect(x-35,95,95,42,'#68ac91');rect(x-15,45,50,42,'#78bea0')}for(let x=-((c*.23)%115);x<W+115;x+=115){rect(x,120,20,H-150,'#347362');rect(x-33,125,85,39,'#3d8069');rect(x-18,75,48,52,'#478d70')}for(let x=-((c*.48)%100);x<W+100;x+=100){rect(x,H-180,22,150,'#1e594d');rect(x-30,H-210,82,38,'#2c775b');rect(x-12,H-255,50,54,'#317e60')}rect(0,H-30,W,30,'#31543b');rect(0,H-30,W,6,'#a1a355')}
  function image(im,x,y,w,h,face=1){if(!im.complete)return;ctx.save();if(face<0){ctx.translate(x+w,y);ctx.scale(-1,1);ctx.drawImage(im,0,0,w,h)}else ctx.drawImage(im,x,y,w,h);ctx.restore()}
  function cloud(p,x,y){if(p.thought<=0)return;const w=190,h=48;rect(x-w/2-2,y-2,w+4,h+4,'#30266d');rect(x-w/2,y,w,h,'#fff4d1');ctx.fillStyle='#30266d';ctx.font='8px "Press Start 2P",monospace';ctx.textAlign='center';ctx.fillText('Quanto mi manca',x,y+19);ctx.fillText('il monodente...',x,y+34);rect(x-4,y+h,8,8,'#fff4d1');rect(x+2,y+h+8,5,5,'#fff4d1')}
  function leafIcon(x,y){rect(x+10,y+19,4,15,'#284e37');rect(x+9,y,7,4,'#dbe45d');rect(x+5,y+4,15,4,'#bad34b');rect(x+2,y+8,21,5,'#6cae49');rect(x+5,y+13,16,5,'#4c9145');rect(x+8,y+18,10,4,'#34743e');rect(x+11,y+3,3,19,'#eff47b');rect(x+3,y+9,5,3,'#a2c741');rect(x+17,y+9,5,3,'#a2c741')}
  function draw(){ctx.clearRect(0,0,W,H);jungle();for(const l of g.leaves)leafIcon(l.x-g.cam,l.y);for(const b of g.blocks){const x=b.x-g.cam;rect(x,b.y,b.w,b.h,'#5e452b');rect(x,b.y,b.w,5,'#c3a05c');for(let i=9;i<b.w;i+=18)rect(x+i,b.y+9,5,4,'#3d2b25')}for(const e of g.enemies)image(pic.enemy,e.x-g.cam,e.y,e.w,e.h,e.type===2?1:-1);const p=g.p,sprite=document.querySelector('#player-sprite'),sx=p.x-g.cam+p.w/2,sy=p.y+p.h-42;sprite.style.left=`${sx}px`;sprite.style.top=`${sy}px`;sprite.style.height='42px';sprite.style.transform=`translateX(-50%) scaleX(${p.face})`;if(p.slow>0){rect(sx-24,sy-9,48,5,'#8fe6f2');rect(sx-24,sy-3,48,4,'#d6ffff')}cloud(p,sx,sy-55)}
  document.querySelector('#open-select').onclick=()=>screen('select');
  document.querySelector('#back-title').onclick=()=>screen('title');
  document.querySelectorAll('.character-card').forEach(b=>b.onclick=()=>start(b.dataset.player));
  document.querySelector('#back-select').onclick=()=>screen('select');
  document.querySelector('#continue-game').onclick=()=>{screen('game');S.game.focus({preventScroll:true});running=true;last=performance.now();requestAnimationFrame(loop)};
  window.onresize=()=>running&&size();
  const previewPlayer=new URLSearchParams(location.search).get('play');if(types[previewPlayer])start(previewPlayer);
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&running){running=false;screen('select');return}const m={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',' ':'jump'}[e.key];if(m&&running){e.preventDefault();key[m]=true}});
  window.addEventListener('keyup',e=>{const m={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',' ':'jump'}[e.key];if(m){e.preventDefault();key[m]=false}});
  window.addEventListener('blur',()=>Object.keys(key).forEach(k=>key[k]=false));

  const touches=new Map();
  function touchDirection(){key.left=[...touches.values()].some(t=>t.direction==='left');key.right=[...touches.values()].some(t=>t.direction==='right')}
  S.game.addEventListener('pointerdown',e=>{
    if(!running||e.pointerType==='mouse')return;
    e.preventDefault();S.game.setPointerCapture(e.pointerId);
    touches.set(e.pointerId,{direction:e.clientX<innerWidth/2?'left':'right',startY:e.clientY,startTime:performance.now(),swiped:false});touchDirection();
  });
  S.game.addEventListener('pointermove',e=>{
    const touch=touches.get(e.pointerId);if(!touch||!running)return;
    e.preventDefault();if(!touch.swiped&&touch.startY-e.clientY>35){touch.swiped=true;key.jump=true}
  });
  function endTouch(e){const touch=touches.get(e.pointerId);if(!touch)return;e.preventDefault();touches.delete(e.pointerId);touchDirection();if(running&&!touch.swiped&&performance.now()-touch.startTime<170&&g.p.stuck<=0){g.p.x=Math.max(g.cam+12,g.p.x+(touch.direction==='right'?22:-22))}}
  S.game.addEventListener('pointerup',endTouch);S.game.addEventListener('pointercancel',endTouch);
})();
