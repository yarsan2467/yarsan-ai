(() => {
  'use strict';
  const root = document.getElementById('arcade');
  if (!root) return;
  // DeepSeek, Anthropic, Gemini and Mistral paths via Simple Icons (CC0).
  /* Grok path via lobehub/lobe-icons, packages/static-svg/icons/grok.svg
MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
  */
  const brands = [
    ['DeepSeek', '#3868fa', 'M23.748 4.651c-.254-.124-.364.113-.512.233-.051.04-.094.09-.137.137-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.155-.708-.311-.955-.65-.172-.24-.219-.509-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.094.172.187.129.323-.082.28-.18.553-.266.833-.055.179-.137.218-.328.14a5.5 5.5 0 0 1-1.737-1.179c-.857-.828-1.631-1.743-2.597-2.46a12 12 0 0 0-.689-.47c-.985-.957.13-1.743.387-1.836.27-.098.094-.433-.778-.428-.872.003-1.67.295-2.687.685a3 3 0 0 1-.465.136 9.6 9.6 0 0 0-2.883-.101c-1.885.21-3.39 1.1-4.497 2.622C.082 8.776-.231 10.854.152 13.02c.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.132-.284 4.994-1.86.47.234.962.328 1.78.398.629.058 1.235-.031 1.705-.129.735-.155.684-.836.418-.961-2.155-1.004-1.682-.595-2.112-.926 1.095-1.295 2.768-3.598 3.284-6.733.05-.346.115-.834.108-1.114-.004-.171.035-.238.23-.257a4.2 4.2 0 0 0 1.545-.475c1.397-.763 1.96-2.016 2.093-3.517.02-.23-.004-.467-.247-.588M11.58 18.168c-2.088-1.642-3.101-2.183-3.52-2.16-.39.024-.32.472-.234.763.09.288.207.487.371.74.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.168-1.361-.801-2.5-1.86-3.301-3.306-.775-1.393-1.225-2.888-1.299-4.482-.02-.385.094-.522.477-.592a4.7 4.7 0 0 1 1.53-.038c2.131.311 3.946 1.264 5.467 2.774.868.86 1.525 1.887 2.202 2.89.72 1.066 1.494 2.082 2.48 2.915.348.291.626.513.892.677-.802.09-2.14.109-3.055-.615zm1.001-6.44a.306.306 0 0 1 .415-.287.3.3 0 0 1 .113.074.3.3 0 0 1 .086.214c0 .17-.136.307-.308.307a.303.303 0 0 1-.306-.307m3.11 1.596c-.2.081-.4.151-.591.16a1.25 1.25 0 0 1-.798-.254c-.274-.23-.47-.358-.551-.758a1.7 1.7 0 0 1 .015-.588c.07-.327-.007-.537-.238-.727-.188-.156-.426-.199-.689-.199a.6.6 0 0 1-.254-.078.253.253 0 0 1-.114-.358 1 1 0 0 1 .192-.21c.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.392.451.462.576.685.915.176.264.336.536.446.848.066.194-.02.353-.25.45'],
    ['Anthropic', '#bc542d', 'M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z'],
    ['Gemini', '#6968ec', 'M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81'],
    ['Mistral', '#e56212', 'M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z'],
    ['Grok', '#172435', 'M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815']
  ].map(([name, color, d]) => ({name, color, d, shape: new Path2D(d)}));
  const recordKey = 'yarsan-dragon-best';
  root.innerHTML = `
    <div class="sea-board">
      <canvas tabindex="0" role="application" aria-label="龙龙吞噬硅谷。用方向键、WASD 或滑动转向，空格暂停。吞一个标志得一分，集齐五种加五分，不要撞墙或咬到自己。"></canvas>
      <div class="sea-note" role="status"></div>
    </div>
    <div class="sea-toolbar">
      <div class="sea-points" aria-live="polite">
        <span>得分</span>
        <b title="得分">0</b><small>最佳 <span>0</span></small>
      </div>
      <div class="set-meter">
        ${brands.map(({name,color,d})=>`<span style="--ink:${color}" title="${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg></span>`).join('')}
        <small>集齐 5 种 +5</small>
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
  const TAU = Math.PI * 2, rows = 12;
  const keys = {ArrowRight: [1, 0], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowUp: [0, -1]};
  const badges = [...root.querySelectorAll('.set-meter span')];
  const collection = new Set();
  const background = document.createElement('canvas');
  let columns, sea, trail, heading, turns, items, points, eaten, steps, burst, phase, frame, stamp, elapsed, drag;
  let best = 0;
  try { best = Math.max(0, parseInt(localStorage.getItem(recordKey), 10) || 0); } catch {}

  function dot(g, x, y, r, color) {
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = color; g.fill();
  }
  function petal(g, x, y, rx, ry, angle, color) {
    g.beginPath(); g.ellipse(x, y, rx, ry, angle, 0, TAU); g.fillStyle = color; g.fill();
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
    // A faint lattice marks the actual turn lanes.
    for(let x=.5;x<columns;x++)for(let y=.5;y<rows;y++) dot(g,x,y,.034,'#ffffff70');
  }
  function sizeBoard() {
    const density = Math.min(2, window.devicePixelRatio || 1);
    sea = Math.max(1, Math.round(board.clientWidth * density / columns));
    background.width = board.width = columns * sea;
    background.height = board.height = rows * sea;
    drawSea(); render();
  }
  function token(g,{x,y,id}) {
    const {shape,color,name}=brands[id];
    g.save();g.translate(x,y);
    const r = phase==='ready' ? .66 : .50;
    dot(g,0,.08,r+.06,'#076b9840');
    dot(g,0,0,r+.04,'#ffffff90');
    dot(g,0,0,r,color);
    dot(g,0,0,r-.045,id===1?'#ffe0c6':'#ffffff');
    g.save();
    const scale=r*1.4/24;
    g.scale(scale,scale);g.translate(-12,-12);
    let ink = id===1?'#252121':color;
    if(id===2){
      ink=g.createLinearGradient(4,22,20,1);
      ['#12a6e8','#4972f5','#8558ef','#ef6a79'].forEach((c,i)=>ink.addColorStop(i/3,c));
    }else if(id===3){
      ink=g.createLinearGradient(0,3,0,21);
      ['#ffbc00','#ff8500','#fa5405','#e43900'].forEach((c,i)=>ink.addColorStop(i/3,c));
    }
    g.fillStyle=ink;g.fill(shape,'evenodd');g.restore();
    glitter(g,-r*.82,-r*.78,.135,'#fff');
    if(phase==='ready'){
      g.scale(1/sea,1/sea);
      const px=Math.max(10,Math.min(14,board.clientWidth/columns*.37))*sea*columns/board.clientWidth;
      g.font='600 '+px+'px "Segoe UI",sans-serif';
      g.textAlign='center';g.textBaseline='middle';
      const w=g.measureText(name).width+px*.95;
      g.beginPath();g.roundRect(-w/2,.74*sea,w,px*1.42,px*.71);
      g.fillStyle='#f6ffffef';g.fill();
      g.fillStyle='#164763';g.fillText(name,0,.74*sea+px*.7);
    }
    g.restore();
  }

  // Use a side view so that both the snout and the direction of travel are clear.
  function dragon(g,nodes,opening,beat){
    const [x,y]=nodes[0], [dx,dy]=heading;
    const outline='#5877ab';
    g.lineJoin=g.lineCap='round';
    const tail=nodes[nodes.length-1], before=nodes[nodes.length-2];
    g.save();g.translate(...tail);
    g.rotate(Math.atan2(tail[1]-before[1],tail[0]-before[0]));
    for(const s of [-1,1]){
      petal(g,.18,s*.12,.29,.125,s*.56,outline);
      petal(g,.18,s*.12,.25,.09,s*.56,'#d7d0ff');
    }
    g.restore();
    // Meet halfway between cells, then curve through each bend.
    const spine=new Path2D();
    spine.moveTo(x,y);
    for(let i=1;i<nodes.length-1;i++){
      const [a,b]=nodes[i], [c,d]=nodes[i+1];
      spine.quadraticCurveTo(a,b,(a+c)/2,(b+d)/2);
    }
    spine.lineTo(...tail);
    g.save();g.translate(0,.09);g.lineWidth=.72;g.strokeStyle='#1c62884d';g.stroke(spine);g.restore();
    for(const [w,ink] of [[.72,outline],[.65,'#c6dbfa'],[.54,'#fcffff']]){
      g.lineWidth=w;g.strokeStyle=ink;g.stroke(spine);
    }
    for(let i=1;i<nodes.length-1;i++){
      const [a,b]=nodes[i],[px,py]=nodes[i-1],[nx,ny]=nodes[i+1];
      const cx=(px+6*a+nx)/8,cy=(py+6*b+ny)/8;
      g.save();g.translate(cx,cy);g.rotate(Math.atan2(py-ny,px-nx));
      paint('M-.19 0L0 -.133L.17 0L0 .133Z',i%2?'#c4b1ff':'#87e0e9','#fff',.02);
      g.restore();
    }
    g.save();g.translate(x,y);
    if(dx===-1)g.scale(-1,1);
    if(dy)g.rotate(dy*Math.PI/2);
    function paint(d,color,line=outline,width=.038){
      const path=new Path2D(d);g.fillStyle=color;g.fill(path);
      g.strokeStyle=line;g.lineWidth=width;g.stroke(path);
    }
    // Paired lavender membrane wings attached at the shoulders.
    for(const side of [1,-1]){
      g.save();g.translate(-.8,side*.18);g.scale(1,side*(.88+.1*beat));
      paint('M.15 0Q-.1 .62-.84 .72Q-.57 .46-.76 .33Q-.49 .36-.53 .15Q-.19 .27 .15 0Z','#d9ceff');
      paint('M.1 .03Q-.28 .44-.76 .68Q-.21 .62 .1 .03','#fff');
      g.restore();
    }
    // Horns, ear, mane and a rounded white muzzle.
    paint('M-.16 -.34Q-.56 -.51-.7 -.83Q-.8 -.48-.48 -.2Z','#fbe1b9');
    paint('M.12 -.4Q-.04 -.59-.02 -.82Q-.29 -.63-.26 -.31Z','#fff3ce');
    paint('M-.34 -.37Q-.83 -.32-.91 -.55Q-.96 -.14-.52 -.06L-.78 .15Q-.58 .25-.4 .18Z','#b8acff');
    paint('M-.53 .15Q-.7 -.37-.25 -.48Q.18 -.6 .37 -.24Q.76 -.21 .62 .2Q.52 .49 -.03 .48Q-.42 .48-.53 .15Z','#fff');
    petal(g,-.085,-.12,.144,.187,0,'#3d3671');
    petal(g,-.075,-.075,.11,.118,0,'#9465e6');
    dot(g,-.04,-.2,.055,'white');dot(g,-.12,-.05,.024,'#f9dcff');
    dot(g,.49,-.085,.032,'#464268');
    petal(g,-.26,.095,.115,.055,-.08,'#ffb5be');
    if(opening){
      paint('M.14 .136Q.3 .19 .636 .09Q.54 .37 .3 .34Q.19 .31 .14 .136Z','#633865','#543d71',.028);
      petal(g,.34,.285,.106,.046,-.05,'#ff90a2');
    }else{
      g.beginPath();g.moveTo(.18,.12);g.quadraticCurveTo(.31,.27,.59,.14);
      g.strokeStyle='#514674';g.lineWidth=.044;g.stroke();
    }
    g.restore();
  }

  function render() {
    const g=brush;
    g.setTransform(1,0,0,1,0,0); g.drawImage(background,0,0);
    g.setTransform(sea,0,0,sea,.5*sea,.5*sea);
    for(const item of items) token(g,item);
    const next=trail[0].map((p,i)=>p+heading[i]);
    const fraction=(phase==='play'||phase==='pause')&&!still.matches&&!blocked(next)
      ? Math.min(1,elapsed/delay()) : 0;
    const nodes=trail.map(([x,y],i)=>{
      const [a,b]=i?trail[i-1]:next;
      return [x+(a-x)*fraction,y+(b-y)*fraction];
    });
    const close=items.some(({x,y})=>x===next[0]&&y===next[1]);
    dragon(g,nodes,close||burst?.age<120,still.matches?0:Math.sin((elapsed/delay()+steps)*Math.PI));
    if(burst && !still.matches){
      const {x,y,age,id,bonus}=burst, t=age/740;
      g.save();g.translate(x,y);g.globalAlpha=Math.min(1,2*(1-t));
      for(let i=0;i<10;i++){
        const a=i*TAU/10,r=.55+t*1.1;
        glitter(g,r*Math.cos(a),r*Math.sin(a),.15*(1-t),i%2?'#fff':'#fff4a7');
      }
      const text=bonus?'集齐！+6':brands[id].name+' +1';
      g.scale(.01,.01);g.font='bold 44px "Segoe UI",sans-serif';g.textAlign='center';
      const half=g.measureText(text).width/200+.11;
      const u=Math.max(half-.5-x,Math.min(columns-.5-half-x,0)),v=(y<2?1:-1)*(.85+t*.72);
      g.lineWidth=10;g.strokeStyle='#1f5579';g.strokeText(text,u*100,v*100);
      g.fillStyle=bonus?'#ffed89':'white';g.fillText(text,u*100,v*100);g.restore();
    }
  }
  const delay=()=>Math.max(108,260-eaten*5);
  const blocked=([x,y])=>x<0||y<0||x>=columns||y>=rows||trail.some(([a,b],i)=>i<trail.length-1&&x===a&&y===b);
  function report() {
    find('.sea-points b').textContent = points;
    find('.sea-points small span').textContent = best;
    badges.forEach((badge,i)=>{
      badge.classList.toggle('collected',collection.has(i));
      badge.title=brands[i].name+(collection.has(i)?' · 已收集':'');
    });
  }
  function mode(name) {
    phase = root.dataset.mode = name;
    const hint=matchMedia('(any-pointer:coarse)').matches?'滑动转向 · 小心撞墙':'方向键 / WASD 转向 · 空格暂停';
    find('.sea-note').textContent = {ready:hint,play:'',pause:'已暂停',end:'游戏结束 · '+points+' 分',win:'硅谷吃光啦！'}[name];
    find('.sea-go span').textContent = {ready:'开始游戏',play:'暂停',pause:'继续',end:'再来一局',win:'再来一局'}[name];
    find('.sea-go path').setAttribute('d',name==='play'?'M4 3h4v14H4zM12 3h4v14h-4z':'M5 2L18 10L5 18Z');
    drag=null;cancelAnimationFrame(frame);
    if(name==='play'){stamp=performance.now();frame=requestAnimationFrame(loop)}
    else render();
  }
  function reset() {
    columns=mobile.matches?12:24;
    board.style.aspectRatio=columns+' / '+rows;
    const x=Math.floor(columns*.45);
    trail=[[x,6],[x-1,6],[x-2,6],[x-2,7],[x-3,7],[x-4,7],[x-4,6]];
    items=[[Math.floor(columns*.67),6],[Math.floor(columns*.22),2],[columns-3,2],[columns===12?1:3,9],[columns-2,9]]
      .map(([x,y],id)=>({x,y,id}));
    heading=keys.ArrowRight;turns=[];points=steps=eaten=elapsed=0;
    collection.clear();burst=null;
    report();sizeBoard();mode('ready');
  }
  function spawn(id) {
    const taken=new Set(trail.map(([x,y])=>y*columns+x));
    for (const item of items) taken.add(item.y*columns+item.x);
    const free=[],spaced=[];
    for (let i=0;i<columns*rows;i++){
      if(taken.has(i))continue;
      const x=i%columns,y=Math.floor(i/columns);
      free.push(i);
      if(x>0&&x<columns-1&&y>0&&y<rows-1&&
        items.every(p=>Math.hypot(p.x-x,p.y-y)>1.9)&&
        trail.every(([a,b])=>Math.hypot(a-x,b-y)>1.8))spaced.push(i);
    }
    if(!free.length)return;
    const pool=spaced.length?spaced:free;
    const k=pool[Math.floor(Math.random()*pool.length)];
    items.push({x:k%columns,y:Math.floor(k/columns),id});
  }
  function advance(){
    const target=trail[0].map((p,i)=>p+heading[i]);
    if(blocked(target)){mode('end');return}
    trail.unshift(target);steps++;
    heading=turns.shift()||heading;
    const hit=items.findIndex(p=>p.x===target[0]&&p.y===target[1]);
    if(hit<0){trail.pop();return}
    const item=items.splice(hit,1)[0];
    collection.add(item.id);eaten++;
    const bonus=collection.size===brands.length;
    if(bonus)collection.clear();
    points+=bonus?6:1;
    burst={...item,age:0,bonus};
    if(points>best){
      best=points;
      try{localStorage.setItem(recordKey,String(best))}catch{}
    }
    report();spawn(item.id);
    if(trail.length===columns*rows)mode('win');
  }
  function loop(t) {
    if(phase!=='play')return;
    const dt=Math.max(0,Math.min(100,t-stamp));stamp=t;
    elapsed+=dt;
    if(burst&&(burst.age+=dt)>=740)burst=null;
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
    const k=({KeyW:'ArrowUp',KeyA:'ArrowLeft',KeyS:'ArrowDown',KeyD:'ArrowRight'})[e.code]||e.key;
    if(phase==='play'&&Object.hasOwn(keys,k)){e.preventDefault();if(!e.repeat)steer(keys[k])}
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
  new ResizeObserver(()=>{if(phase==='ready'&&columns!==(mobile.matches?12:24))reset();else sizeBoard()}).observe(board);
  reset();
})();
