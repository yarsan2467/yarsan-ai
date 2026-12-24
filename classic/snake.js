function makeSnake(el){
 el.innerHTML='<div class="score"><span id="score">得分 0</span><span id="best"></span></div><canvas width="320" height="320" aria-label="贪吃蛇游戏区域"></canvas><button class="primary" id="play">开始游戏</button><p>用方向键或滑动转向，空格键暂停</p>';
 const canvas=el.querySelector('canvas'),g=canvas.getContext('2d'),btn=$('#play');
 const dirs={ArrowUp:[0,-1],ArrowRight:[1,0],ArrowDown:[0,1],ArrowLeft:[-1,0]};
 let best=getLocal('record'),snake,food,dir,queue,timer,mode,origin;
 function reset(){
  clearTimeout(timer);mode='ready';snake=[[9,10],[8,10],[7,10]];dir=[1,0];queue=[];food=[14,10];draw();
 }
 function draw(){
  g.fillStyle='#1a1c49';g.fillRect(0,0,320,320);
  g.fillStyle='#3d4070';for(let x=7;x<320;x+=16)for(let y=7;y<320;y+=16)g.fillRect(x,y,2,2);
  if(food){
   const [x,y]=food.map(t=>t*16);g.fillStyle='#ffdb66';
   for(const [i,w] of [1,3,7,5,5,5,2].entries()){
    if(i===6){g.fillRect(x+3,y+13,3,2);g.fillRect(x+10,y+13,3,2)}
    else g.fillRect(x+8-w,y+1+i*2,2*w,2);
   }
  }
  snake.forEach(([x,y],i)=>{
   g.fillStyle=i?'#78e5cb':'#efffa5';g.fillRect(x*16+1,y*16+1,14,14);
   if(!i){g.fillStyle='#201743';for(const s of [-3,3])g.fillRect(x*16+7+dir[0]*3+s*dir[1],y*16+7+dir[1]*3+s*dir[0],3,3)}
  });
  const pts=snake.length-3;
  if(pts>best){best=pts;setLocal('record',pts)}
  $('#score').textContent='得分 '+pts;$('#best').textContent='最高分 '+best;
  if(mode!=='running'){
   g.fillStyle='#fff8e1';g.font='bold 21px sans-serif';g.textAlign='center';
   g.fillText(({ready:'吃掉小星星',pause:'已暂停',end:'游戏结束',win:'星星收集完成！'})[mode],160,100);
  }
  btn.textContent=({ready:'开始游戏',pause:'继续游戏',running:'暂停',end:'再来一局',win:'再来一局'})[mode];
 }
 function step(){
  dir=queue.shift()||dir;
  const [x,y]=snake[0].map((p,i)=>p+dir[i]),eat=x===food[0]&&y===food[1];
  if(x<0||x>19||y<0||y>19||snake.slice(0,eat?snake.length:-1).some(([a,b])=>x===a&&y===b)){
   mode='end';draw();return;
  }
  snake.unshift([x,y]);
  if(!eat)snake.pop();
  else {
   const taken=new Set(snake.map(([a,b])=>a+b*20));
   const open=Array.from({length:400},(_,i)=>i).filter(i=>!taken.has(i));
   const n=open[Math.floor(Math.random()*open.length)];
   if(n===undefined){food=null;mode='win';draw();return}
   food=[n%20,Math.floor(n/20)];
  }
  draw();timer=setTimeout(step,Math.max(85,200-3*(snake.length-3)));
 }
 function toggle(){
  if(mode==='running'){clearTimeout(timer);mode='pause'}
  else {if(mode!=='pause')reset();mode='running';timer=setTimeout(step,230)}
  draw();
 }
 function steer(d){
  if(mode==='ready')toggle();
  const last=queue.at(-1)||dir;
  if(mode==='running'&&queue.length<2&&last[0]*d[0]+last[1]*d[1]===0)queue.push(d)
 }
 function key(e){
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggle()}
  if(dirs[e.key]){e.preventDefault();steer(dirs[e.key])}
 }
 function pause(){if(mode==='running')toggle()}
 btn.onclick=toggle;
 canvas.onpointerdown=e=>{origin=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{
  if(!origin)return;
  const dx=e.clientX-origin[0],dy=e.clientY-origin[1];
  if(Math.max(Math.abs(dx),Math.abs(dy))<13)return;
  steer(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);
  origin=[e.clientX,e.clientY]
 };
 canvas.onlostpointercapture=()=>{origin=null};
 document.addEventListener('keydown',key);window.addEventListener('blur',pause);
 reset();
 return ()=>{clearTimeout(timer);document.removeEventListener('keydown',key);window.removeEventListener('blur',pause)};
}
