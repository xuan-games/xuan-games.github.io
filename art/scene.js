(function(){
var s=document.querySelector('.sc');if(!s)return;
var im=s.querySelector('.tr'),c=document.createElement('canvas'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
[[301,518],[356,506],[422,494],[498,479],[581,462]].forEach(function(p,n){var i=document.createElement('i');i.style.cssText='left:'+p[0]/8+'%;top:'+p[1]/10+'%;animation-delay:'+(-n*1.3)+'s';s.append(i)});
var M=[1,2].map(function(k){var g=new Image();g.src='../art/mom'+k+'.webp';g.alt='';g.className='mo m'+k;s.append(g);return g}),who=-1;
function mom(k){if(k===who)return;who=k;M.forEach(function(g,i){g.classList.toggle('v',i===k)})}
s.append(c);mom(still?0:1);
if(still)return;
var W,H,K,F=[],P=[],t0=performance.now(),last=t0,on=true;
function size(){var d=Math.min(2,devicePixelRatio||1);W=s.clientWidth;H=s.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);K=W/800}
function flake(any){var z=Math.random();return{x:Math.random()*W*1.2-W*.1,y:any?Math.random()*H:-12,z:z,r:(z>.93?5+Math.random()*5:.9+z*2.4)*Math.max(.55,K),v:(22+z*58)*Math.max(.6,K),p:Math.random()*7,a:z>.93?.22:.35+z*.55}}
size();for(var i=0;i<130;i++)F.push(flake(1));addEventListener('resize',size);
if(window.IntersectionObserver)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){last=performance.now();on=true;requestAnimationFrame(tick)}on=v}).observe(s);
// 火車：進站 7 秒、停 12 秒、倒車離站 7 秒、休息 12 秒
function pos(t){t=(t-1.2)%38;if(t<0)return 0;if(t<7)return 1-Math.pow(1-t/7,3);if(t<19)return 1;if(t<26)return 1-Math.pow((t-19)/7,3);return 0}
function lamp(X,Y,r,a){var g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(255,226,160,'+a+')');g.addColorStop(.35,'rgba(255,180,90,'+a*.35+')');g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}
function tick(n){
 if(!on)return;var dt=Math.min(.05,(n-last)/1000),t=(n-t0)/1000;last=n;x.clearRect(0,0,W,H);
 var q=im.complete?pos(t):0,b=q>0&&q<1?Math.sin(t*19)*.0012:0;im.style.transform='scale('+(q*(1+b))+')';
 if(q>.22){x.globalCompositeOperation='lighter';[[110,776,60],[236,769,60],[179,617,46]].forEach(function(p){lamp((-70+(p[0]+70)*q)*K,(790+(p[1]-790)*q)*K,p[2]*q*K,.6+.06*Math.sin(t*3))});
  lamp((-70+350*q)*K,(790+110*q)*K,190*q*K,.16);x.globalCompositeOperation='source-over'}
 x.globalCompositeOperation='lighter';lamp(472*K,672*K,230*K,.1+.035*Math.sin(t*.9)+.012*Math.sin(t*5.3));x.globalCompositeOperation='source-over';
 if(Math.random()<dt*5)P.push({x:417,y:352,a:0,l:0,s:5+Math.random()*4});
 P=P.filter(function(o){o.l+=dt;o.y-=dt*17;o.x+=dt*(11+Math.sin(t*.7+o.s)*7);o.s+=dt*7;var a=Math.min(o.l,1)*Math.max(0,1-o.l/6.5)*.085;var g=x.createRadialGradient(o.x*K,o.y*K,0,o.x*K,o.y*K,o.s*K);g.addColorStop(0,'rgba(226,220,250,'+a+')');g.addColorStop(1,'rgba(226,220,250,0)');x.fillStyle=g;x.fillRect((o.x-o.s)*K,(o.y-o.s)*K,2*o.s*K,2*o.s*K);return o.l<6.5});
 var u=(t-1.2)%38;mom(t>1.2&&u>2.6&&u<22?0:1);
 var wind=6+Math.sin(t*.23)*9;
 F.forEach(function(f,i){f.y+=f.v*dt;f.x+=(wind*(.4+f.z)+Math.sin(t*1.1+f.p)*9)*dt;if(f.y>H+12)F[i]=flake(0);else if(f.x>W*1.1)f.x-=W*1.2;
  x.globalAlpha=f.a;x.fillStyle='#f4f1ff';x.beginPath();if(f.z>.93){var g=x.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g}x.arc(f.x,f.y,f.r*(f.z>.93?1:.62),0,7);x.fill()});
 x.globalAlpha=1;requestAnimationFrame(tick)}
requestAnimationFrame(tick);
})();
