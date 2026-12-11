/* Update 1: no auto-send; stay listening through pauses; tap Send when ready */
(function(){
 try{if(!localStorage.getItem('nt_v2')){cfg.send=false;save();localStorage.setItem('nt_v2','1');paint()}}catch(e){}
 const lab=$('#oSend').previousElementSibling;if(lab)lab.textContent='Auto-send when I stop talking';
 $('#send').style.cssText='background:var(--acc);color:#fff;border:0;width:54px;height:54px;font-size:22px';
 $('#vhint').innerHTML='🎤 Voice mode: use the microphone key on your keyboard, speak Japanese, check the text, then tap <b>➤</b> to send.';
 let want=false;
 function runSR(){
  const sb=base;
  try{rec=new SR();rec.lang='ja-JP';rec.interimResults=true;rec.continuous=false;
   rec.onresult=ev=>{let f='',p='';for(let i=0;i<ev.results.length;i++){const r=ev.results[i];if(r.isFinal)f+=r[0].transcript;else p+=r[0].transcript}
    base=(sb+' '+f).trim();inp.value=(base+' '+p).trim()};
   rec.onerror=ev=>{if(ev.error==='not-allowed'||ev.error==='service-not-allowed'){srBlocked=true;want=false}else if(ev.error!=='no-speech'&&ev.error!=='aborted')want=false};
   rec.onend=()=>{rec=null;if(want&&!srBlocked){setTimeout(()=>{if(want)runSR();else{micState(false);finishVoice()}},150);return}
    want=false;micState(false);if(srBlocked)setKb(true);else finishVoice()};
   rec.start();micState(true)}catch(e){rec=null;want=false;micState(false);srBlocked=true;setKb(true)}}
 window.startSR=function(){if(!SR){setKb(true);return}want=true;runSR()};
 window.finishVoice=function(){if(cfg.send&&inp.value.trim()){base=inp.value.trim();send()}};
 const om=$('#mic').onclick;$('#mic').onclick=function(){if(listening)want=false;return om.apply(this,arguments)};
 const os=window.send;window.send=function(){want=false;return os()};$('#send').onclick=window.send;
})();
