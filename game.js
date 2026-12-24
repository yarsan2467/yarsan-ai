(() => {
  'use strict';
  const root = document.getElementById('arcade');
  if (!root) return;
  root.innerHTML = `
    <div class="sea-board">
      <canvas tabindex="0" role="application" aria-label="贪吃蛇。吃海星得分，用方向键或滑动转向，空格暂停，避免碰到边界和自己的尾巴。"></canvas>
      <div class="sea-note" role="status"></div>
    </div>
    <div class="sea-toolbar">
      <div class="sea-points" aria-live="polite">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.4 3Q12-.4 13.6 3L16 8l5.3.8q3.4.6.8 3.2l-3.9 3.8.8 5q.5 3-2.2 1.6L12 20l-4.8 2.4Q4.5 24 5 20.8l.8-5L2 12Q-.7 9.4 2.7 8.8L8 8Z" fill="#ffad56"/><circle cx="10" cy="12" r="1" fill="#653d44"/><circle cx="14" cy="12" r="1" fill="#653d44"/></svg>
        <b title="得分">0</b><small>最佳 <span>0</span></small>
      </div>
      <div class="sea-tools">
        <button type="button" class="sea-reset" title="重新开始" aria-label="重新开始"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/></svg></button>
        <button type="button" class="sea-go"><svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><path/></svg><span></span></button>
      </div>
    </div>`;
  const find = selector => root.querySelector(selector);
  const board = find('canvas');
  const brush = board.getContext('2d');
  const go = find('.sea-go');
  const mobile = matchMedia('(max-width: 660px)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2, rows = 16;
  const keys = {ArrowRight: [1, 0], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowUp: [0, -1]};
  const background = document.createElement('canvas');
  let columns, sea, trail, heading, turns, food, points, phase, frame, stamp, elapsed, drag;
  let best = 0;
  try { best = Math.max(0, parseInt(localStorage.getItem('yarsan-record'), 10) || 0); } catch {}

  function dot(g, x, y, r, color) {
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = color; g.fill();
  }
  function petal(g, x, y, rx, ry, angle, color) {
    g.beginPath(); g.ellipse(x, y, rx, ry, angle, 0, TAU); g.fillStyle = color; g.fill();
  }
  function star(g, x, y, color, size) {
    g.save(); g.translate(x, y); g.scale(size, size);
    g.beginPath();
    for (let n = 0; n < 5; n++) {
      g.rotate(TAU / 5);
      g.moveTo(-.29, -.12);
      g.bezierCurveTo(-.11, -.35, -.13, -.6, 0, -.6);
      g.bezierCurveTo(.13, -.6, .11, -.35, .29, -.12);
      g.lineTo(0, .12);
    }
    g.fillStyle = color; g.fill(); dot(g, 0, 0, .26, color);
    g.restore();
  }
  function glitter(g, x, y, r, color) {
    g.save(); g.translate(x,y); g.scale(r,r); g.beginPath(); g.moveTo(0,-1);
    for (let i=0; i<4; i++) {
      g.quadraticCurveTo(.04,-.04,1,0); g.rotate(TAU/4);
    }
    g.fillStyle = color; g.fill(); g.restore();
  }
  // Keep the sea on a separate layer. The moving pieces only need a single blit.
  function drawSea() {
    const g = background.getContext('2d');
    let seed = 8301;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    g.setTransform(sea, 0, 0, sea, 0, 0);
    const tint = g.createLinearGradient(0, 0, columns * .38, rows);
    tint.addColorStop(0, '#a4f1e7'); tint.addColorStop(.45,'#63d7de'); tint.addColorStop(1,'#399fd0');
    g.fillStyle = tint; g.fillRect(0,0,columns,rows);
    const light = g.createRadialGradient(columns*.9,0,0,columns*.9,0,rows);
    light.addColorStop(0, '#ebffe5ac'); light.addColorStop(1, '#9effef00');
    g.fillStyle = light; g.fillRect(0,0,columns,rows);
    for (let i=0; i<90; i++) {
      const x = random() * (columns+6);
      g.beginPath(); g.moveTo(x,0); g.lineTo(x+.2+random(),0); g.lineTo(x-8,rows);
      g.fillStyle = 'rgba(255,255,255,' + (.01 + random() * .022) + ')'; g.fill();
    }
    for (let i=0; i<columns*6; i++) {
      const x=random()*columns, y=random()*rows, r=random()*.9+.2;
      g.beginPath(); g.moveTo(x,y);
      g.quadraticCurveTo(x+r*.5,y-r*.13,x+r,y);
      g.quadraticCurveTo(x+r*.5,y-r*.03,x,y);
      g.fillStyle='rgba(255,255,255,'+(.08+.35*random())+')'; g.fill();
      if (i%8===0) glitter(g,x,y,.08+random()*.14,'#efffffdd');
    }
    for (const side of [1,-1]) {
      g.save(); if(side<0) {g.translate(columns,0);g.scale(-1,1)}
      for(let i=0;i<20;i++) {
        const x = random()*4, h=(.3+random()*1.3)*(5-x)/3;
        petal(g,x,rows-.2,.11+random()*.24,h,random()-.5,i%2?'#076d9d3b':'#07628c25');
      }
      for(let i=0;i<12;i++) {
        const x=random()*3, y=rows-1-random()*3, r=.045+random()*.12;
        dot(g,x,y,r,'#ffffff28');dot(g,x-r*.28,y-r*.38,r*.3,'#ffffffae');
      }
      g.restore();
    }
    for(let x=.5;x<columns;x++)for(let y=.5;y<rows;y++) dot(g,x,y,.034,'#fff5');
  }
  function sizeBoard() {
    const density = Math.min(2, window.devicePixelRatio || 1);
    sea = Math.max(1, Math.round(board.clientWidth * density / columns));
    background.width = board.width = columns * sea;
    background.height = board.height = rows * sea;
    drawSea(); render();
  }
  function render() {
    const g=brush;
    g.setTransform(1,0,0,1,0,0); g.drawImage(background,0,0);
    g.setTransform(sea,0,0,sea,.5*sea,.5*sea);
    if (food) {
      const [x,y]=food;
      star(g,x,y+.09,'#07538644',1.01);star(g,x,y,'#fff7dd',1.06);star(g,x,y,'#ff9453',.91);
      dot(g,x-.09,y,.041,'#713844');dot(g,x+.09,y,.041,'#713844');
      dot(g,x-.02,y-.3,.035,'#fff2b3');glitter(g,x+.48,y-.48,.14,'#fff');
      glitter(g,x-.58,y+.16,.08,'#fff');
    }
    const fraction = (phase==='play'||phase==='pause') && !still.matches ? Math.min(1,elapsed/delay()) : 0;
    const d=heading;
    const next=[trail[0][0]+d[0],trail[0][1]+d[1]];
    const ends = blocked(next);
    const nodes = trail.map(([x,y],i)=>{
      const [a,b]=i?trail[i-1]:next;
      return ends ? [x,y] : [x+(a-x)*fraction,y+(b-y)*fraction];
    });
    const [x,y] = nodes[0];
    g.lineJoin = g.lineCap = 'round';
    function stroke(color,width,offset) {
      g.beginPath();g.moveTo(x,y+offset);
      for(let i=1;i<nodes.length-1;i++){
        const [a,b]=nodes[i],[c,d]=nodes[i+1];
        g.quadraticCurveTo(a,b+offset,(a+c)*.5,(b+d)*.5+offset);
      }
      const [u,v]=nodes.at(-1);g.lineTo(u,v+offset);g.strokeStyle=color;g.lineWidth=width;g.stroke();
    }
    stroke('#016a9b50',.74,.18);stroke('#a3dce9',.74,.04);stroke('#faffff',.69,0);
    for(let i=1;i<nodes.length;i++)dot(g,...nodes[i],.105,i%2?'#b4dff2':'#a9ebe6');
    g.save();g.translate(x,y);g.rotate(Math.atan2(d[1],d[0]));
    for(const s of [-1,1]){
      petal(g,-.26,s*.39,.25,.12,-s*.6,'#aae8fb');
      petal(g,-.24,s*.39,.17,.06,-s*.6,'#fff');
    }
    petal(g,0,.015,.48,.49,0,'#bde3f1');
    petal(g,.015,-.02,.46,.46,0,'#fff');
    for(const s of [-1,1]){
      petal(g,.11,s*.2,.101,.082,0,'#183b62');
      dot(g,.14,s*.2-.025,.032,'white');
      petal(g,.25,s*.26,.045,.08,0,'#ffb7b2');
    }
    g.beginPath();g.moveTo(.28,-.06);g.quadraticCurveTo(.35,0,.28,.06);
    g.lineWidth=.035;g.strokeStyle='#183b62';g.stroke();g.restore();
  }
  const delay=()=>Math.max(100,230-points*5);
  const equal=([x,y],[a,b])=>x===a&&y===b;
  const blocked=([x,y])=>x<0||y<0||x>=columns||y>=rows||trail.some(([a,b],i)=>i<trail.length-1&&x===a&&y===b);
  function report() {
    find('.sea-points b').textContent = points;
    find('.sea-points small span').textContent = best;
  }
  function mode(name) {
    phase = root.dataset.mode = name;
    const hint=matchMedia('(pointer:coarse)').matches?'滑动转向':'方向键转向 · 空格暂停';
    find('.sea-note').textContent = {ready:hint,play:'',pause:'已暂停',end:'游戏结束 · '+points+' 分',win:'海星全部收集完毕'}[name];
    find('.sea-go span').textContent = {ready:'开始游戏',play:'暂停',pause:'继续',end:'再来一局',win:'再来一局'}[name];
    find('.sea-go path').setAttribute('d',name==='play'?'M4 3h4v14H4zM12 3h4v14h-4z':'M5 2L18 10L5 18Z');
    drag=null;cancelAnimationFrame(frame);
    if(name==='play'){stamp=performance.now();frame=requestAnimationFrame(loop)}
    else render();
  }
  function reset() {
    columns=mobile.matches?16:32;
    board.style.aspectRatio=columns+' / '+rows;
    const x=Math.floor(columns*.45);
    trail=[[x,8],[x-1,8],[x-2,8],[x-2,9],[x-3,9],[x-4,9],[x-4,8]];
    food=[Math.floor(columns*.69),8];heading=keys.ArrowRight;turns=[];points=0;elapsed=0;
    report();sizeBoard();mode('ready');
  }
  function advance() {
    const target=trail[0].map((p,i)=>p+heading[i]);
    if(blocked(target)){mode('end');return}
    trail.unshift(target);
    heading=turns.shift()||heading;
    if(!equal(target,food)){trail.pop();return}
    points++;
    if(points>best) {
      best=points;
      try{localStorage.setItem('yarsan-record',String(best))}catch{}
    }
    report();
    const taken = new Set(trail.map(([x,y])=>x+y*columns));
    const free=[];
    for(let i=0;i<columns*rows;i++)if(!taken.has(i))free.push(i);
    if(!free.length){food=null;mode('win');return}
    const index=free[Math.floor(Math.random()*free.length)];
    food=[index%columns,Math.floor(index/columns)];
  }
  function loop(t) {
    if(phase!=='play')return;
    elapsed+=Math.max(0,Math.min(100,t-stamp));stamp=t;
    if(elapsed>=delay()){elapsed-=delay();advance()}
    if(phase!=='play')return;
    render();frame=requestAnimationFrame(loop);
  }
  function begin() {
    if(phase!=='pause'&&phase!=='ready')reset();
    board.focus({preventScroll:true});mode('play');
  }
  function pause(){if(phase==='play')mode('pause')}
  function toggle(){phase==='play'?pause():begin()}
  function steer(dir) {
    if(phase!=='play'||turns.length>=2)return;
    const prior=turns.at(-1)||heading;
    if(dir[0]*prior[0]+dir[1]*prior[1]!==0)return;
    const next = trail[0].map((p,i)=>p+heading[i]);
    if (!turns.length && (elapsed < 28 || blocked(next))) heading=dir;
    else turns.push(dir);
  }
  go.onclick=toggle;
  find('.sea-reset').onclick=()=>{reset();begin()};
  root.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Escape')pause();
    if(e.target===board&&(e.key===' '||e.key==='Enter')){
      e.preventDefault();if(!e.repeat)toggle();
    }
    if(phase==='play'&&Object.hasOwn(keys,e.key)){e.preventDefault();steer(keys[e.key])}
  });
  board.onpointerdown=e=>{
    if(!e.isPrimary||phase!=='play')return;
    board.focus({preventScroll:true});
    drag=[e.clientX,e.clientY];board.setPointerCapture(e.pointerId);
  };
  board.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    const x=e.clientX-drag[0],y=e.clientY-drag[1];
    if(Math.max(Math.abs(x),Math.abs(y))<14)return;
    steer(Math.abs(x)>Math.abs(y)?[Math.sign(x),0]:[0,Math.sign(y)]);
    drag=[e.clientX,e.clientY];
  };
  board.onlostpointercapture=()=>{drag=null};
  root.addEventListener('focusout',e=>{if(e.relatedTarget&&!root.contains(e.relatedTarget))pause()});
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  new IntersectionObserver(([entry])=>{if(entry.intersectionRatio<.45)pause()},{threshold:.45}).observe(board);
  new ResizeObserver(()=>{if(phase==='ready'&&columns!==(mobile.matches?16:32))reset();else sizeBoard()}).observe(board);
  reset();
})();
