/* ABRIR CARTA */

function abrirCarta(){

document.getElementById("card").classList.add("activa");
document.getElementById("sobre").classList.add("abierto");
document.querySelector(".abrir").style.display="none";
document.getElementById("corazones").classList.add("activo");

/* REPRODUCIR MUSICA */
document.getElementById("musica").play();
const audio = document.getElementById("musica");
audio.volume = 0.4;
audio.play();
}

/* CONTADOR */

const inicio = new Date("Jul 04, 2024 00:00:00").getTime();

setInterval(()=>{

const ahora = new Date().getTime();
const diff = ahora - inicio;

const dias = Math.floor(diff/(1000*60*60*24));
const horas = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
const minutos = Math.floor((diff%(1000*60*60))/(1000*60));
const segundos = Math.floor((diff%(1000*60))/1000);

document.getElementById("tiempo").innerHTML =
dias+" días "+horas+" horas "+minutos+" minutos "+segundos+" segundos";

},1000);


/* MUCHISIMOS CORAZONES EN FORMA DE CORAZON */

const contenedor = document.getElementById("corazones");

function crearCorazon(){

const c = document.createElement("div");
c.classList.add("corazon");

const colores = ["❤️","💖","💗","💓","💞","💕"];
c.innerHTML = colores[Math.floor(Math.random()*colores.length)];

let t = Math.random() * Math.PI * 2;

/* BORDE DEL CORAZON */
let bordeX = 16 * Math.pow(Math.sin(t),3);
let bordeY = -(13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t));

/* RELLENO INTERNO */
let relleno = Math.random();

let x = bordeX * relleno;
let y = bordeY * relleno;

c.style.left = (120 + x*6) + "px";
c.style.top = (90 + y*6) + "px";

contenedor.appendChild(c);

setTimeout(()=>c.remove(),6000);
}

/* CANTIDAD EXAGERADA */
setInterval(crearCorazon,0);


/* FONDO CORAZONES */

const fondo = document.getElementById("fondo");

setInterval(()=>{

const h = document.createElement("div");
h.classList.add("corazonFondo");
h.innerHTML="💖";

h.style.left = Math.random()*100+"%";
h.style.fontSize = Math.random()*20+10+"px";

fondo.appendChild(h);

setTimeout(()=>h.remove(),6000);

},400);


/* PETALOS */

setInterval(()=>{

const petalo = document.createElement("div");
petalo.innerHTML = "🌸";
petalo.classList.add("petalo");

petalo.style.left = Math.random()*100 + "%";

document.body.appendChild(petalo);

setTimeout(()=>petalo.remove(),6000);

},500);