function startJourney(){

document.querySelector(".hero").style.display = "none";

document
.getElementById("journey")
.classList.remove("hidden");

window.scrollTo({
top:0,
behavior:"smooth"
});

createShootingStar();

}

function createShootingStar(){

setInterval(()=>{

const star = document.createElement("div");

star.style.position = "fixed";
star.style.width = "3px";
star.style.height = "3px";
star.style.background = "white";

star.style.left =
Math.random() * window.innerWidth + "px";

star.style.top = "-10px";

star.style.boxShadow =
"0 0 10px white";

star.style.zIndex = "999";

document.body.appendChild(star);

let posY = -10;

const fall = setInterval(()=>{

posY += 8;

star.style.top = posY + "px";

if(posY > window.innerHeight){

clearInterval(fall);
star.remove();

}

},16);

},2000);

}