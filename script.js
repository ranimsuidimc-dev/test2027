const $=id=>document.getElementById(id), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(let i=0;i<16;i++){const s=document.createElement('span');s.className='float';s.setAttribute('aria-hidden','true');s.textContent='♥★✿'[i%3];
s.style.cssText=`left:${Math.random()*95}%;font-size:${14+Math.random()*20}px;animation-duration:${8+Math.random()*9}s;animation-delay:-${Math.random()*14}s`;document.body.append(s)}
const cv=$('fx'),cx=cv.getContext('2d');let bits=[],run=false;
function confetti(){if(calm)return;cv.width=innerWidth;cv.height=innerHeight;
for(let i=0;i<150;i++)bits.push({x:Math.random()*cv.width,y:-Math.random()*cv.height*.6,v:2+Math.random()*4,d:Math.random()*2-1,c:['#c92a6d','#a98bff','#e8ad3c','#5fd0c0','#ff8fbd'][i%5]});if(!run){run=true;draw()}}
function draw(){cx.clearRect(0,0,cv.width,cv.height);bits=bits.filter(b=>b.y<cv.height);for(const b of bits){b.y+=b.v;b.x+=b.d;cx.fillStyle=b.c;cx.fillRect(b.x,b.y,7,11)}if(bits.length)requestAnimationFrame(draw);else run=false}
let ac,timer,step=0,mode='suspense',muted=false;
function tone(f,d,v,type='triangle',at=0){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}
const happy=[523,659,784,1047,880,1047,784,659,698,880,784,659,587,659,523,0],bass=[131,175,196,131];
function tick(){const i=step++;
if(mode==='suspense'){if(i%4<2)tone(70,.22,.35,'sine');tone(i%2?233:220,.18,.07);if(i%8===6)tone(466,.7,.05)}
else{const f=happy[i%16];if(f)tone(f,.3,.12);if(i%4===0){const r=bass[(i/4)%4];tone(r,.5,.18,'sine');tone(r*4,.25,.04);tone(r*5,.25,.04)}}}
function label(){$('music').textContent=timer?'🔊 Couper le son':'🔇 Activer le son';$('music').setAttribute('aria-pressed',!!timer)}
function play(m){mode=m;step=0;clearInterval(timer);timer=null;
if(!muted){ac=ac||new AudioContext();ac.resume();if(m==='party')[523,659,784,1047].forEach((f,i)=>tone(f,i<3?.18:.8,.18,'square',i*.13));
const go=()=>{tick();timer=setInterval(tick,m==='party'?210:330);label()};if(m==='party'){timer=setTimeout(go,900)}else go()}label()}
$('music').onclick=()=>{if(timer){muted=true;clearInterval(timer);timer=null;label()}else{muted=false;play(mode)}};
/* browsers only allow sound after a first touch or key press */
function start(e){if(!timer&&!muted&&mode==='suspense'&&!(e.target.closest&&e.target.closest('button')))play('suspense')}
addEventListener('pointerdown',start);addEventListener('keydown',start);
$('name').addEventListener('input',()=>{if(timer)tone(500+$('name').value.length*40,.12,.1)});
$('form').onsubmit=e=>{e.preventDefault();$('who').textContent=$('name').value.trim()||'Mon ami(e)';$('home').hidden=true;$('letter').hidden=false;scrollTo(0,0);confetti();play('party')};
$('gift').onclick=()=>{$('surprise').hidden=false;confetti();$('surprise').scrollIntoView({behavior:'smooth'})};
$('back').onclick=()=>{play('suspense');$('letter').hidden=true;$('surprise').hidden=true;$('home').hidden=false;$('name').value=''};
const h=location.hash.slice(1);if(/^[A-Za-z-]{1,30}$/.test(h))$('name').value=h.replace(/-/g,' ');
