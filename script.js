const weddingDate = new Date("August 13, 2026 20:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

setInterval(function(){

const now = new Date().getTime();

const distance = weddingDate - now;

if(distance<=0){

days.innerHTML="00";
hours.innerHTML="00";
minutes.innerHTML="00";
seconds.innerHTML="00";

return;

}

days.innerHTML=Math.floor(distance/(1000*60*60*24));

hours.innerHTML=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

minutes.innerHTML=Math.floor((distance%(1000*60*60))/(1000*60));

seconds.innerHTML=Math.floor((distance%(1000*60))/1000);

},1000);



const music=document.getElementById("music");

document.getElementById("playMusic").onclick=function(){

music.play();

this.innerHTML="🎶 الموسيقى تعمل الآن";

};



document.getElementById("send").onclick=function(){

const name=document.getElementById("name").value.trim();

const guests=document.getElementById("guests").value;

if(name===""){

alert("من فضلك اكتب الاسم");

return;

}

const phone="201223059864"; // اكتب رقمك هنا

const text=`💍 تأكيد حضور جديد

الاسم: ${name}

عدد الأفراد: ${guests}

قاعة ديڤا - دار المدرعات - صلاح سالم

13/8/2026 ❤️`;

window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`,"_blank");

alert("❤️ شكراً لتأكيد حضوركم، في انتظاركم يوم الفرح ❤️");

};



const hearts=document.getElementById("hearts");

setInterval(function(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="absolute";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-20px";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.animation="fall "+(4+Math.random()*4)+"s linear";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

},300);



const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:translateY(0) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(110vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);