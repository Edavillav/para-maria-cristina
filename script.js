const end=new Date(Date.now()+10*24*60*60*1000);
function tick(){const d=end-new Date();const days=Math.floor(d/86400000),h=Math.floor(d%86400000/3600000),m=Math.floor(d%3600000/60000),s=Math.floor(d%60000/1000);document.getElementById('countdown').textContent=`⏳ ${days} días ${h}h ${m}m ${s}s`;}
setInterval(tick,1000);tick();
setInterval(()=>{let p=document.createElement('div');p.className='petal';p.textContent='🌸';p.style.left=Math.random()*100+'vw';p.style.animationDuration=(4+Math.random()*5)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),9000);},250);
