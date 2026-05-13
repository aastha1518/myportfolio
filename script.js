/* typing animation */

var typed = new Typed(".typing",{

strings:[
"Data Analytics Enthusiast",
"Python Developer",
"Data Visualization Learner",
"Frontend Developer"
],

typeSpeed:70,
backSpeed:40,
loop:true

});

/* cursor glow */

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",e=>{

cursor.style.top=e.clientY+"px";
cursor.style.left=e.clientX+"px";

});

/* scroll reveal */

ScrollReveal().reveal('.reveal',{

distance:'60px',
duration:2000,
origin:'bottom',
interval:200

});

/* neural network background */

const canvas=document.getElementById("network");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

for(let i=0;i<80;i++){

particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
vx:(Math.random()-0.5)*1,
vy:(Math.random()-0.5)*1

});

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach(p=>{

p.x+=p.vx;
p.y+=p.vy;

if(p.x<0||p.x>canvas.width)p.vx*=-1;
if(p.y<0||p.y>canvas.height)p.vy*=-1;

ctx.beginPath();
ctx.arc(p.x,p.y,2,0,Math.PI*2);
ctx.fillStyle="#38bdf8";
ctx.fill();

particles.forEach(p2=>{

let dx=p.x-p2.x;
let dy=p.y-p2.y;
let dist=Math.sqrt(dx*dx+dy*dy);

if(dist<120){

ctx.beginPath();
ctx.moveTo(p.x,p.y);
ctx.lineTo(p2.x,p2.y);
ctx.strokeStyle="rgba(56,189,248,0.2)";
ctx.stroke();

}

});

});

requestAnimationFrame(animate);

}

animate();

