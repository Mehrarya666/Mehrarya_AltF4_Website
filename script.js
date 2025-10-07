window.addEventListener('load',()=>{megaUltraShockEffect(); setTimeout(()=>{alert("Welcome to Mehrarya_AltF4 😎");},500);});

const hoverSound=document.getElementById('hover-sound');
const clickSound=document.getElementById('click-sound');

const particlesContainer=document.getElementById('particles');
const numParticles=450; 
for(let i=0;i<numParticles;i++){
  let p=document.createElement('div');
  p.classList.add('particle');
  p.style.top=Math.random()*window.innerHeight+'px';
  p.style.left=Math.random()*window.innerWidth+'px';
  p.style.width=Math.random()*6+2+'px';
  p.style.height=p.style.width;
  p.style.animationDuration=5+Math.random()*5+'s';
  particlesContainer.appendChild(p);
}

// Hover effect + Explosion + Sound + 3D shake
document.querySelectorAll('.link-btn').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const x=e.offsetX; const y=e.offsetY;
    btn.style.background=`radial-gradient(circle at ${x}px ${y}px, rgba(0,255,0,0.6), rgba(255,255,255,0.05))`;
    hoverSound.currentTime=0; hoverSound.play();
    btn.style.transform=`scale(1.25) rotateX(${(Math.random()-0.5)*10}deg) rotateY(${(Math.random()-0.5)*10}deg)`;
  });
  btn.addEventListener('mouseleave',()=>{btn.style.transform='scale(1) rotateX(0deg) rotateY(0deg)'; btn.style.background='rgba(255,255,255,0.05)';});
  btn.addEventListener('click',()=>{clickSound.currentTime=0; clickSound.play(); explosionEffect(btn);});
});

// Background Gradient follow mouse
document.addEventListener('mousemove',e=>{
  document.body.style.background=`radial-gradient(circle at ${e.clientX}px ${e.clientY}px, rgba(0,255,0,0.25), #000000 80%)`;
});

// Parallax 3D
document.addEventListener('mousemove',e=>{
  document.querySelectorAll('.parallax').forEach(el=>{
    const speed = el.getAttribute('data-speed');
    const x = (window.innerWidth - e.pageX*speed)/100;
    const y = (window.innerHeight - e.pageY*speed)/100;
    const rotateX = (e.pageY - window.innerHeight/2)/40;
    const rotateY = (e.pageX - window.innerWidth/2)/40;
    el.style.transform = `translateX(${x}px) translateY(${y}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
  });
});

// Copy + notification
function copyText(text){
  navigator.clipboard.writeText(text).then(()=>{
    const notify = document.getElementById('copy-notify');
    notify.innerText=`Copied: ${text}`;
    notify.style.opacity='1';
    setTimeout(()=>{notify.style.opacity='0';},1200);
  });
}

// Mega Shock Effect
function megaUltraShockEffect(){
  const shock = document.querySelectorAll('.shock');
  shock.forEach(el=>{
    el.style.transform = 'scale(0.5) rotateZ(-10deg)';
    el.style.transition='transform 0.8s ease-out';
    setTimeout(()=>{el.style.transform='scale(1) rotateZ(0deg)';},100);
  });
}

// Explosion effect on click
function explosionEffect(btn){
  for(let i=0;i<14;i++){
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.width='4px'; p.style.height='4px';
    p.style.background='rgba(0,255,0,0.9)';
    p.style.borderRadius='50%';
    p.style.position='absolute';
    const rect = btn.getBoundingClientRect();
    p.style.top=(rect.top + rect.height/2)+'px';
    p.style.left=(rect.left + rect.width/2)+'px';
    document.body.appendChild(p);
    const dx = (Math.random()-0.5)*250;
    const dy = (Math.random()-0.5)*250;
    p.animate([{transform:`translate(0,0)`},{transform:`translate(${dx}px,${dy}px)`}],{duration:700, easing:'ease-out'});
    setTimeout(()=>{p.remove();},700);
  }
}

// RGB Glow dynamic for My bro for ever
const broText = document.querySelector('.bro');
let r=255, g=0, b=0;
function updateBroRGB(){
  if(r>0 && g<255 && b===0){r--; g++;} 
  else if(r===0 && g>0 && b<255){g--; b++;} 
  else if(r<255 && g===0 && b>0){r++; b--;}
  broText.style.boxShadow = `0 0 25px rgb(${r},${g},${b}), 0 0 50px rgb(${g},${b},${r})`;
  requestAnimationFrame(updateBroRGB);
}
updateBroRGB();
