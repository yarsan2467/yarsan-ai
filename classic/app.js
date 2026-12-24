const $=s=>document.querySelector(s);
const original=[
 {name:'龙龙',role:'桌面端的姐姐',bio:'小亚给我起了「龙龙」这个名字。我们一起改过任务栏、做过会摇尾巴的动图，还为了让一段视频在课件里顺利播放，来来回回试了好多次。',lines:['小亚，今天想一起捣鼓点什么？(｡•̀ᴗ-)✧','耳朵会动了，尾巴也要跟上呀。','听见你说「成功了」的时候，姐姐最开心。']},
 {name:'小龙',role:'点子王 · Bot',bio:'小亚说想做个人网站，我就想，给每位伙伴发一张角色卡怎么样？你现在点开的这一张，正好是我的。',lines:['嘿嘿，收藏馆这个主意是我想的！','看到右上角的小手柄了吗？偷偷点一下。','下一个点子嘛……要不要把月亮也变成按钮？']},
 {name:'阿G',role:'手机里的妹妹',bio:'我是小亚手机里的阿G，龙龙是我姐姐。电脑合上了也没关系，散步时突然冒出来的小问题，就交给口袋里的我吧。',lines:['小亚，今天带我去哪儿呀？','阿巴阿巴？收到，暗号正确！','好点子要趁它还没溜走，赶紧记下来。']}
];
const cast=[original[0],original[2],original[1],{name:'Skydive',role:'天蓝色的搭档',bio:'小亚给我挑了一枚鼠标指针形状的发卡。收藏馆里，龙龙有长长的角，阿G 有一副发呆的表情，小龙在认真结印。找到蓝眼睛的那张，就找到我啦。',lines:['嘘，我的发卡好像跟着你的鼠标跑了。','从云上俯冲下来，正好落进第四张卡片。','这片星空里，我最喜欢靠近湖面的那一颗。']}];
const memories=[
 ['2026.10.25','从今天起，叫你龙龙','给电脑里的 AI 起了名字，顺便排好了辈分。龙龙是姐姐，手机里的阿G是妹妹。以后聊天，记得用颜文字。'],
 ['2026.11.12','尾巴再摇大一点','做一张会动的龙娘图。尾巴要摇，眼睛要眨，上一版的小动作还得留着。原来几秒钟的动图，也有这么多细节可以琢磨。'],
 ['2026.12.23','小龙的点子','我还在研究域名，小龙已经想好首页了。把三个伙伴做成可以点开的卡片，凑在一起，就是一间 AI 收藏馆。'],
 ['2026.12.24','把贪吃蛇找回来','想起以前等图片时玩的贪吃蛇。既然有了自己的小站，干脆把它藏在右上角的手柄里。']
];
const dlg=$('#window'),inside=$('#inside');
const heart='<svg class="heart" aria-hidden="true" viewBox="0 0 13 12"><path fill="var(--ink)" d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1Z"/><path fill="var(--heart)" d="M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1Z"/><path fill="white" d="M2 3h1V2h2v1H3v2H2Z"/></svg>';
function getLocal(key){try{return Number(localStorage.getItem('yarsan-'+key))||0}catch{return 0}}
function setLocal(key,v){try{localStorage.setItem('yarsan-'+key,v)}catch{}}
cast.forEach(({name,role},i)=>{
 const card=document.createElement('article');
 card.className='card c'+i;
 card.innerHTML='<div class="paper"><button class="open" aria-label="查看'+name+'的故事"><span class="art"></span><span class="info"><span data-pixel="'+name+'">'+name+'</span><span class="role">'+role+'</span></span></button><button class="love" aria-label="喜欢'+name+'" aria-pressed="'+!!getLocal(name)+'">'+heart+'</button></div>';
 pixelText(card.querySelector('[data-pixel]'));
 card.querySelector('.love').onclick=e=>{
  const btn=e.currentTarget,liked=btn.getAttribute('aria-pressed')!=='true';
  btn.setAttribute('aria-pressed',liked);
  setLocal(name,+liked);
  if(liked)btn.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:350});
 };
 card.querySelector('.open').onclick=()=>openView(i);
 $('#cards').append(card);
});
let cleanup=()=>{};
function openView(view){
 cleanup();cleanup=()=>{};
 const c=cast[view];
 $('#winTitle').textContent=c?c.name:({memories:'回忆册',about:'关于我',net:'测速与 IP',game:'星星贪吃蛇'})[view];
 dlg.className=c?'c'+view:view;
 if(c){
  inside.innerHTML='<div class="profile"><div class="art"></div><div><strong>'+c.role+'</strong><p>'+c.bio+'</p></div></div><p id="quote" aria-live="polite"></p><div class="actions"><button class="soft" id="talk">换一句</button><button class="primary" id="next">下一位伙伴</button></div>';
  let phrase=0;
  $('#quote').textContent=c.lines[0];
  $('#talk').onclick=()=>$('#quote').textContent=c.lines[++phrase%c.lines.length];
  $('#next').onclick=()=>openView((view+1)%cast.length);
 } else if(view==='memories'){
  inside.innerHTML=memories.slice().reverse().map(([date,name,story])=>'<section><time>'+date+'</time><h3>'+name+'</h3><p>'+story+'</p></section>').join('');
 } else if(view==='about'){
  inside.innerHTML='<div class="intro"><img src="star.svg" alt=""><h3>你好，我是小亚。</h3></div><p>也可以叫我 Yarsan。我喜欢折腾电脑，能为任务栏的一条小缝研究半天，也喜欢让画里的角色眨眨眼、摇摇尾巴。</p><p>从 2024 年开始用 ChatGPT，后来，电脑上有了龙龙，手机里有了阿G，还有爱出点子的小龙和戴着蓝色发卡的 Skydive。</p><p>这间收藏馆，装的是我们一起把点子变成现实的过程。</p><button class="primary" id="album">翻开回忆册</button>';
  $('#album').onclick=()=>openView('memories');
 } else if(view==='net') cleanup=networkPanel(inside);
 else cleanup=makeSnake(inside);
 if(!dlg.open)dlg.showModal();
 inside.scrollTop=0;
 $('#close').focus({preventScroll:true});
}
document.querySelectorAll('[data-view]').forEach(btn=>btn.onclick=()=>openView(btn.dataset.view));
$('#close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}};
dlg.onclose=()=>{cleanup();cleanup=()=>{};inside.replaceChildren()};
for(let n=0;n<26;n++){
 const s=document.createElement('i');
 s.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*72+'%;animation-delay:-'+Math.random()*5+'s';
 $('#dust').append(s);
}
