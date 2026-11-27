const noBtn=document.getElementById('no'),nopeAudio=document.getElementById('nope'),officeAudio=document.getElementById('office');let noCount=0,finished=false;
function playOffice(){try{officeAudio.currentTime=0;officeAudio.play().catch(()=>{})}catch(e){}}
function moveNo(){if(finished)return;noCount++;try{nopeAudio.currentTime=0;nopeAudio.play().catch(()=>{})}catch(e){}if(noCount>=3){finished=true;showFarewell();return}const area=document.getElementById('buttons'),maxX=Math.max(0,area.clientWidth-noBtn.offsetWidth-10),maxY=65;noBtn.style.position='absolute';noBtn.style.left=Math.random()*maxX+'px';noBtn.style.top=Math.random()*maxY+'px'}
// O botão Não só foge quando realmente é pressionado/clicado (não no hover).
noBtn.addEventListener('click',moveNo);
noBtn.addEventListener('touchstart',e=>{e.preventDefault();moveNo();},{passive:false});
function showFarewell(){document.getElementById('invite').classList.add('hidden');document.getElementById('farewell').classList.remove('hidden');playOffice();const pix=document.getElementById('pixels');['👾','💔','✨','🕹️','💗'].forEach((x,i)=>{let s=document.createElement('span');s.className='pixel';s.textContent=x;s.style.animationDelay=(i*.18)+'s';pix.appendChild(s)})}
function accept(){
 try{const celebrate=document.getElementById('celebrate');celebrate.currentTime=0;celebrate.play().catch(()=>{});}catch(e){}
 document.getElementById('invite').classList.add('hidden');document.getElementById('success').classList.remove('hidden')
}
document.getElementById('addressForm').addEventListener('submit',e=>{e.preventDefault();playOffice();const address=document.getElementById('address').value.trim(),details=document.getElementById('details').value.trim();const msg=`Oi! Aceitei o convite 😊\nMeu endereço/local: ${address}${details?'\nDetalhes: '+details:''}`;window.open('https://wa.me/35988351193?text='+encodeURIComponent(msg),'_blank')});\n