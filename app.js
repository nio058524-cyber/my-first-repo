const el=id=>document.getElementById(id);
const phases=[
 ['结构扫描','MPRAGE','采集大脑解剖图像，为功能图像配准提供参照。'],
 ['任务前静息','6 分钟','被试注视屏幕中央的圆圈，研究者记录静息态脑活动。'],
 ...['一','二','三'].map((n,i)=>['第'+n+'轮任务','13 分 44 秒','完成第 '+(i*4+1)+' 至 '+(i*4+4)+' 个任务段。看图按键和段间休息期间均持续采集 fMRI。']),
 ['任务后静息','6 分钟','被试再次注视中央圆圈，完成最后一次静息态扫描。']
];
function selectPhase(idx){
 [...el('phases').children].forEach((btn,i)=>btn.setAttribute('aria-pressed',i===idx));
 el('phaseText').textContent=phases[idx][2];
 const taskRun = idx >= 2 && idx <= 4;
 el('roundTitle').textContent = taskRun ? phases[idx][0]+'安排' : '单轮任务安排';
 const offset = taskRun ? (idx - 2) * 4 : 0;
 el('timeline').querySelectorAll('.task').forEach((node,i)=>{
  node.textContent = '任务 '+(offset+i+1);
 });
}
phases.forEach(([name,time],i)=>{
 const b=document.createElement('button');b.innerHTML='<b>'+name+'</b><small>'+time+'</small>';b.setAttribute('aria-label','阶段 '+(i+1)+' '+name+' '+time);b.onclick=()=>selectPhase(i);el('phases').append(b);
 const item=document.createElement('li');
 item.textContent=name+'（'+time+'）　'+phases[i][2];
 el('printPhases').append(item);
});
['注视','任务 1','休息','任务 2','休息','任务 3','休息','任务 4'].forEach((label,i)=>{
 const node=document.createElement('span');node.className=i===0?'fix':i%2?'task':'rest';node.textContent=label;el('timeline').append(node);
});
selectPhase(0);
let frame=null;
function setBlend(t){el('overlay').style.opacity=t/800;el('blend').value=t;el('ms').value=t+' ms';}
function stop(){cancelAnimationFrame(frame);frame=null;el('play').textContent=+el('blend').value===800?'重新播放':+el('blend').value>0?'继续播放':'播放渐变';}
el('blend').oninput=e=>{setBlend(+e.target.value);stop();};
el('play').onclick=()=>{
 if(frame!==null){stop();return;}
 const from=+el('blend').value===800?0:+el('blend').value;
 const start=performance.now()-from;el('play').textContent='暂停';
 function animate(now){const t=Math.min(800,Math.max(0,Math.round(now-start)));setBlend(t);if(t===800)stop();else frame=requestAnimationFrame(animate);}
 frame=requestAnimationFrame(animate);
};
// Invert the standard normal CDF by bisection. The CDF approximation is
// accurate enough for the two displayed decimals over the sliders' range.
function normalCdf(x){
 const ax=Math.abs(x),t=1/(1+.2316419*ax);
 const poly=t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
 const tail=Math.exp(-ax*ax/2)*poly/Math.sqrt(2*Math.PI);
 return x<0?tail:1-tail;
}
function normalQuantile(p){let lo=-9,hi=9;for(let i=0;i<45;i++){const mid=(lo+hi)/2;if(normalCdf(mid)<p)lo=mid;else hi=mid;}return (lo+hi)/2;}
function score(){const h=+el('hits').value,f=+el('false').value;
 el('hitval').value=h+' / 90';el('falseval').value=f+' / 10';
 if(h===0||h===90||f===0||f===10){el('sensitivity').value='—';el('equation').textContent='当比例为 0% 或 100% 时，直接换算得不到有限的 d′。';return;}
 const z=normalQuantile(h/90)-normalQuantile(f/10);
 el('sensitivity').value=z.toFixed(2);el('equation').textContent='z('+((h/90)*100).toFixed(1)+'%) − z('+f*10+'%)';
}
el('hits').oninput=score;el('false').oninput=score;score();
el('print').onclick=()=>window.print();
let closedAtPrint=null;
window.addEventListener('beforeprint',()=>{if(closedAtPrint!==null)return;closedAtPrint=[...document.querySelectorAll('details:not([open])')];closedAtPrint.forEach(e=>e.open=true);});
window.addEventListener('afterprint',()=>{closedAtPrint?.forEach(e=>e.open=false);closedAtPrint=null;});
