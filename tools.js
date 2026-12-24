function networkPanel(el){
 el.innerHTML=`<section class="ipbox">
 <div><b>公网 IP</b><output id="addr">—</output><small id="region" role="status"></small></div>
 <button id="ip" class="soft">查询 IP</button></section>
 <section class="meters">
 <div>延迟<output id="lat">—</output>ms</div>
 <div>下载<output id="down">—</output>Mbps</div>
 <div>上传<output id="up">—</output>Mbps</div>
 </section><progress value="0" max="6"></progress>
 <p role="status" id="status">单次约 6 MB 以内</p>
 <button class="primary" id="runTest">开始测速</button>
 <details class="privacy"><summary>测速说明</summary>点击查询时连接 IP.SB，失败时尝试 country.is。国家或地区按公网 IP 估算，使用代理时可能显示节点所在地。测速连接 Cloudflare。</details>`;
 const pick=s=>el.querySelector(s),ip=pick('#ip'),addr=pick('#addr'),btn=pick('#runTest'),bar=pick('progress'),msg=pick('#status');
 let running,closed=false,lookup;
 async function read(url,signal,type,body,timeout=body?18000:12000){
   const ctrl=new AbortController();
   const stop=()=>ctrl.abort(),timer=setTimeout(stop,timeout);
   signal.addEventListener('abort',stop);
   try{
    if(signal.aborted)throw Error();
    const r=await fetch(url,{method:body?'POST':'GET',body,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl.signal});
    if(!r.ok)throw Error();
    return await r[type]();
   }finally{clearTimeout(timer);signal.removeEventListener('abort',stop)}
 }
 const region=pick('#region');
 function validIP(value){
  if(typeof value!=='string'||!/^[a-f0-9:.]{3,45}$/i.test(value))return false;
  if(value.includes(':')){
   try{new URL('https://['+value+']/');return true}catch{return false}
  }
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(value)&&value.split('.').every(p=>Number(p)<=255);
 }
 function locationName(data){
  const code=data.country_code||data.country||'';
  let country=data.country||code;
  if(/^[a-z]{2}$/i.test(code)){
   try{country=new Intl.DisplayNames(['zh-CN'],{type:'region'}).of(code.toUpperCase())||country}catch{}
  }
  const area=data.region;
  return [country,area!==data.country&&area!==country?area:''].filter(s=>typeof s==='string'&&s.trim()).join(' · ');
 }
 ip.onclick=async()=>{
  ip.disabled=true;addr.textContent='正在查询…';region.textContent='';
  lookup=new AbortController();
  try{
   for(const url of ['https://api.ip.sb/geoip','https://api.country.is/']){
    try{
     const data=await read(url,lookup.signal,'json',undefined,5500);
     if(!validIP(data.ip))continue;
     addr.textContent=data.ip;
     region.textContent='国家 / 地区　'+(locationName(data)||'暂未识别');
     return;
    }catch{if(lookup.signal.aborted)return}
   }
   addr.textContent='查询失败，请重试';
  }finally{ip.disabled=false;ip.textContent='重新查询'}
 };
 btn.onclick=async()=>{
   if(running){running.abort();return}
   running=new AbortController();const signal=running.signal;
   const lat=pick('#lat'),down=pick('#down'),up=pick('#up');
   btn.textContent='停止测速';bar.value=0;lat.textContent=down.textContent=up.textContent='—';
   let stage='延迟';
   async function sample(n,upload=false){
     const payload=upload?new Uint8Array(n):undefined;
     const url='https://speed.cloudflare.com/'+(upload?'__up?':'__down?bytes='+n+'&')+'t='+Date.now()+'-'+bar.value;
     const t=performance.now(),data=await read(url,signal,'arrayBuffer',payload);
     if(!upload&&data.byteLength!==n)throw Error();
     bar.value++;return performance.now()-t;
   }
   try{
    msg.textContent='正在测量请求延迟…';
    await sample(0);
    let pings=[];
    for(let i=0;i<3;i++)pings.push(await sample(0));
    const ping=pings.sort((a,b)=>a-b)[1];lat.textContent=Math.round(ping);
    const rate=(n,t)=>(n*8/(1000*t)).toFixed(2);
    stage='下载';msg.textContent='正在下载测试数据…';
    let n=ping>300?256000:4000000;
    try{down.textContent=rate(n,await sample(n))}
    catch(error){
     if(signal.aborted)throw error;
     msg.textContent='下载未完成，正在用小数据包重试…';
     n=128000;down.textContent=rate(n,await sample(n));
    }
    stage='上传';msg.textContent='正在上传测试数据…';
    let m=Number(down.textContent)<2?48000:ping>300?96000:1500000;
    try{up.textContent=rate(m,await sample(m,true))}
    catch(error){
     if(signal.aborted)throw error;
     msg.textContent='上传未完成，正在用小数据包重试…';
     m=16000;up.textContent=rate(m,await sample(m,true));
    }
    msg.textContent='测速完成，显示的是本次请求的平均速度。';
   }catch{msg.textContent=signal.aborted?'测速已停止。':stage+'测试失败，请检查网络后重试。'}
   finally{running=null;if(!closed)btn.textContent='重新测速'}
 };
 return ()=>{closed=true;lookup?.abort();running?.abort()};
}
const endNetwork=networkPanel(document.querySelector('#network'));
window.addEventListener('pagehide',e=>{if(!e.persisted)endNetwork()});

