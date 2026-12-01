/* Fauna de la pradera · lógica compartida por la portada y la ficha.
   - Lee el álbum del juego (misma página web → mismo localStorage: "pradera.album").
   - Guarda los animales desbloqueados con un código en "pradera.fauna" (un código nuevo solo suma).
   - Dibuja los animales (dibujos.js) y el fondo de pradera. */
(function(){
"use strict";

/* ===================== Código de la clase =====================
   ORDEN FIJO de las especies para el código. ¡No cambiar el orden ni borrar!
   Si algún día se agrega una especie al juego, se suma AL FINAL (en el juego y aquí).
   Es la misma lista que usa Pradera.html. */
var ORDEN_CODIGO=["vaca","mulita","tero","zorro","carancho","lechuza","comadreja","oveja","zorrillo","nandu","tucutucu","churrinche","caballo","lagarto","parejera","hornero","tijereta","venado","lagartija","gato","aguara","laucha","sapo","murcielago","urutau"];
var ABC="0123456789ABCDEFGHJKMNPQRSTVWXYZ";   // sin I, L, O ni U para evitar confusiones al copiar

// Cada carácter guarda 5 especies (5 bits). El último carácter es de control:
// suma ponderada módulo 31, detecta un carácter mal copiado o dos caracteres invertidos.
function control(vals){var s=0;for(var i=0;i<vals.length;i++) s+=vals[i]*(i+1);return ABC[s%31];}
function codificar(set){
  var vals=[];
  for(var g=0;g*5<ORDEN_CODIGO.length;g++){var v=0;for(var j=0;j<5;j++){var id=ORDEN_CODIGO[g*5+j];if(id&&set[id]) v|=1<<j;}vals.push(v);}
  return "PRAD-"+vals.map(function(v){return ABC[v];}).join("")+"-"+control(vals);
}
function decodificar(txt){
  var t=String(txt||"").toUpperCase().replace(/\s|-|_|\./g,""), largo=Math.ceil(ORDEN_CODIGO.length/5)+1;
  if(/^PRAD/.test(t)&&t.length>largo) t=t.slice(4);   // «PRAD-» es opcional al escribirlo
  t=t.replace(/O/g,"0").replace(/[IL]/g,"1");
  if(!t) return {error:"Escribí el código de tu clase."};
  if(t.length<2) return {error:"El código está incompleto. Revisá que tenga todas las letras."};
  var vals=[];
  for(var i=0;i<t.length;i++){var k=ABC.indexOf(t[i]);if(k<0) return {error:"El código tiene un carácter que no corresponde: «"+t[i]+"». Revisalo."};vals.push(k);}
  var chk=vals.pop();
  if(ABC[chk]!==control(vals)) return {error:"Parece que hay un error al copiar el código. Revisá letra por letra."};
  var set={};
  vals.forEach(function(v,g){for(var j=0;j<5;j++) if(v&(1<<j)&&ORDEN_CODIGO[g*5+j]) set[ORDEN_CODIGO[g*5+j]]=true;});
  return {set:set};
}

/* ===================== Almacenamiento ===================== */
function leer(k,def){try{var v=JSON.parse(localStorage.getItem(k));return v==null?def:v;}catch(e){return def;}}
function guardar(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function soloValidas(o){var r={};(window.ESPECIES||[]).forEach(function(sp){if(o&&o[sp.id]) r[sp.id]=true;});return r;}

/* Modo docente: abrir la portada o una ficha con ?docente al final de la dirección
   (por ejemplo …/fauna/?docente). Muestra TODAS las fichas solo en esa pestaña, sin guardar nada:
   al cerrar la pestaña o tocar «Salir del modo docente», todo vuelve a como estaba. */
function modoDocente(){
  try{
    if(/[?&]docente\b/i.test(location.search)) sessionStorage.setItem("pradera.docente","1");
    return sessionStorage.getItem("pradera.docente")==="1";
  }catch(e){return /[?&]docente\b/i.test(location.search);}
}
function salirDocente(){try{sessionStorage.removeItem("pradera.docente");}catch(e){}location.href=location.pathname+location.search.replace(/[?&]docente\b[^&]*/i,"").replace(/^&/,"?");}
function avisoDocente(){
  if(!modoDocente()||document.getElementById("aviso-docente")) return;
  document.body.insertAdjacentHTML("afterbegin",'<div id="aviso-docente" class="aviso-docente no-imprimir">👩‍🏫 <b>Modo docente:</b> estás viendo todas las fichas. No se guarda nada. <button type="button" class="btn chico">Salir del modo docente</button></div>');
  document.querySelector("#aviso-docente button").onclick=salirDocente;
}

// Animales desbloqueados: los del álbum del juego (si se juega en esta computadora) + los de códigos.
function desbloqueadas(){
  var a=soloValidas(leer("pradera.album",{})), c=soloValidas(leer("pradera.fauna",{})), r={};
  for(var k in a) r[k]=true; for(k in c) r[k]=true;
  if(modoDocente()) (window.ESPECIES||[]).forEach(function(sp){r[sp.id]=true;});
  return {set:r,docente:modoDocente(),album:Object.keys(a).length,codigo:Object.keys(c).length};
}
function nuevosDelJuego(){var n=leer("pradera.nuevos",[]);return Array.isArray(n)?n:[];}
function aplicarCodigo(txt){
  var d=decodificar(txt); if(d.error) return d;
  var antes=desbloqueadas().set, guardadas=soloValidas(leer("pradera.fauna",{})), nuevas=[];
  for(var k in d.set){ if(!antes[k]) nuevas.push(k); guardadas[k]=true; }
  guardar("pradera.fauna",guardadas);
  guardar("pradera.fauna.codigo",codificar(guardadas));
  return {nuevas:nuevas,total:Object.keys(d.set).length};
}
function olvidarCodigos(){try{localStorage.removeItem("pradera.fauna");localStorage.removeItem("pradera.fauna.codigo");}catch(e){}}
// Un enlace con ?codigo=PRAD-… también desbloquea (útil para compartir con las familias).
function codigoDeLaURL(){
  var m=/[?&]codigo=([^&#]+)/i.exec(location.search); if(!m) return null;
  var r=aplicarCodigo(decodeURIComponent(m[1]));
  try{var u=new URL(location.href);u.searchParams.delete("codigo");history.replaceState(null,"",u.pathname+u.search+u.hash);}catch(e){}
  return r;
}

/* ===================== Dibujos ===================== */
var nUnico=0;
function dibujo(id,clase,etiqueta){
  var d=window.DIBUJOS&&window.DIBUJOS[id]; if(!d) return "";
  var u="f"+(++nUnico);
  return '<svg viewBox="'+d.vb+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+(etiqueta||"")+'"'+(clase?' class="'+clase+'"':'')+'>'+d.svg.replace(/__U__/g,u)+'</svg>';
}
function especie(id){return (window.ESPECIES||[]).filter(function(s){return s.id===id;})[0];}

/* Cómo se mueve cada animal en la animación: "suelo" camina, "aire" vuela, "salta", "quieto".
   escala: tamaño relativo (el mismo que en el juego); vel: velocidad al caminar. */
var MOV={vaca:["suelo",1.25,34],oveja:["suelo",1.5,30],caballo:["suelo",1.45,38],mulita:["suelo",.9,30],tero:["suelo",1,28],
  zorro:["suelo",.9,44],comadreja:["suelo",1,26],zorrillo:["suelo",1,24],nandu:["suelo",1.1,40],venado:["suelo",.85,42],
  gato:["suelo",1.1,30],aguara:["suelo",.95,36],lagarto:["suelo",1,24],lagartija:["suelo",.75,40],laucha:["suelo",.7,50],
  hornero:["suelo",1.3,22],sapo:["salta",.8,0],parejera:["quieto",.9,0],tucutucu:["quieto",.9,0],urutau:["quieto",.65,0],
  carancho:["aire",1,0],lechuza:["aire",.6,0],churrinche:["aire",1.3,0],tijereta:["aire",1.2,0],murcielago:["aire",1,0]};

/* Animalito que camina de un lado al otro dentro de un contenedor (o por toda la pantalla).
   Avanza, se detiene un rato y sigue; al llegar a un borde se da vuelta. */
function caminante(el,id,opc){
  opc=opc||{}; if(el._cam) el._cam.parar();
  var m=MOV[id]||["quieto",1,0], tipo=m[0];
  var cls="anim "+(tipo==="aire"?"vuela flota":tipo==="salta"?"salta":tipo==="quieto"?"respira":"");
  el.innerHTML=dibujo(id,cls,"");
  var svg=el.firstChild; if(!svg) return {parar:function(){}};
  var x=opc.x0!=null?opc.x0:40, dir=Math.random()<.5?1:-1, quieto=0, last=performance.now(), parado=tipo!=="suelo"&&tipo!=="aire";
  var vel=tipo==="aire"?60:m[2]*(opc.velocidad||1);
  function ancho(){return el.getBoundingClientRect().width||100;}
  function limite(){return (opc.contenedor?opc.contenedor.clientWidth:innerWidth);}
  function paso(now){
    var dt=Math.min(.05,(now-last)/1000); last=now;
    if(!parado){
      if(quieto>0){quieto-=dt; if(quieto<=0) svg.classList.add("camina");}
      else{
        x+=dir*vel*dt;
        var max=limite()-ancho()-(opc.margen||10), min=opc.margen||10;
        if(x>max){x=max;dir=-1;} if(x<min){x=min;dir=1;}
        if(tipo==="suelo"&&Math.random()<dt*.18){quieto=2+Math.random()*4;svg.classList.remove("camina");}
      }
    }
    // Los dibujos del juego miran a la derecha: se espejan para ir a la izquierda.
    el.style.transform="translateX("+x.toFixed(1)+"px) scaleX("+dir+")";
    raf=requestAnimationFrame(paso);
  }
  if(tipo==="suelo") svg.classList.add("camina");
  if(parado){x=opc.centro?Math.max(10,(limite()-ancho())/2):x;dir=1;}
  var raf=requestAnimationFrame(paso);
  return el._cam={tipo:tipo,parar:function(){cancelAnimationFrame(raf);}};
}

/* ===================== Fondo de pradera (igual al del juego) ===================== */
function pradera(){
  avisoDocente();
  if(document.getElementById("pradera")) return;
  var s='<svg id="pradera" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+
  '<defs><linearGradient id="fz-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc9f2"/><stop offset="1" stop-color="#d4f0fb"/></linearGradient>'+
  '<linearGradient id="fz-pasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcb64"/><stop offset="1" stop-color="#5aa84a"/></linearGradient>'+
  '<path id="fz-mata" d="M-14 0 C-14 -14 -18 -22 -24 -30 C-14 -24 -10 -18 -8 -10 C-8 -24 -6 -34 -2 -44 C0 -32 2 -22 2 -10 C6 -22 12 -30 20 -34 C14 -24 12 -14 12 0Z"/>'+
  '<g id="fz-flor"><path d="M0 0 C-2 -12 2 -22 0 -32" stroke="#4f9a45" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="0" cy="-38" r="4.6"/><circle cx="5.5" cy="-33.5" r="4.6"/><circle cx="-5.5" cy="-33.5" r="4.6"/><circle cx="0" cy="-34.5" r="2.8" fill="#f2a93b"/></g></defs>'+
  '<rect width="1600" height="900" fill="url(#fz-cielo)"/>';
  [[90,.9,0],[170,1.2,-55],[60,.7,-110],[230,.8,-150]].forEach(function(c){
    s+='<g transform="translate(0 '+c[0]+') scale('+c[1]+')"><g class="nube" style="animation-delay:'+c[2]+'s"><path d="M0 44 C-2 26 16 16 32 22 C38 4 64 -2 78 14 C92 4 118 12 118 30 C134 30 142 42 134 50 L12 50 C4 50 0 48 0 44Z" fill="#fff" opacity=".92"/></g></g>';
  });
  s+='<path d="M0 560 C200 500 380 490 560 530 C760 570 900 510 1120 500 C1320 492 1480 530 1600 520 L1600 640 L0 640Z" fill="#bfe3a8"/>'+
  '<path d="M0 604 C220 546 420 562 640 588 C860 612 1000 552 1240 548 C1420 546 1520 570 1600 566 L1600 700 L0 700Z" fill="#a2d48a"/>'+
  '<path d="M1228 552 C1232 530 1234 515 1230 500 L1250 500 C1246 516 1250 532 1254 552Z" fill="#8a6a4a"/><path d="M1180 505 C1170 470 1210 450 1240 456 C1275 446 1316 466 1304 500 C1300 516 1200 520 1180 505Z" fill="#4f9a4b"/><path d="M1204 480 C1216 462 1244 460 1262 468 C1244 472 1224 480 1204 480Z" fill="#69b25e"/>'+
  '<path d="M0 644 C300 612 600 630 900 624 C1200 618 1400 634 1600 626 L1600 900 L0 900Z" fill="url(#fz-pasto)"/>'+
  '<path d="M0 700 C400 678 800 700 1200 686 C1400 680 1500 690 1600 688 L1600 760 C1200 770 600 740 0 760Z" fill="#7bbf57" opacity=".55"/>';
  [[90,722,.8,"#4f9a45"],[470,762,1,"#3f8c3d"],[1010,762,1.05,"#4f9a45"],[1450,702,.7,"#3f8c3d"],[1540,762,1,"#4f9a45"],[360,880,1.2,"#4f9a45"],[900,890,1.2,"#3f8c3d"],[1250,870,1.1,"#5aa04e"]].forEach(function(t,i){
    s+='<g transform="translate('+t[0]+' '+t[1]+') scale('+t[2]+')"><use href="#fz-mata" fill="'+t[3]+'" class="brisa" style="animation-delay:'+(-i*1.3)+'s"/></g>';
  });
  [[150,740,"#fff7e6"],[400,720,"#ffd84d"],[830,700,"#d9c2f0"],[1090,735,"#ffd84d"],[1420,712,"#d9c2f0"],[640,860,"#ffd84d"]].forEach(function(f){
    s+='<g transform="translate('+f[0]+' '+f[1]+') scale(.9)"><use href="#fz-flor" fill="'+f[2]+'"/></g>';
  });
  document.body.insertAdjacentHTML("afterbegin",s+"</svg>");
}


/* ===================== Menú común (La pradera · Flora · Fauna) ===================== */
function menu(activo){
  var el=document.getElementById("menu"); if(!el) return;
  var it=[["index.html","pradera","🌾 La pradera"],["flora.html","flora","🌼 Flora"],["fauna.html","fauna","🐾 Fauna"]];
  el.className="cabecera";
  el.innerHTML='<a class="marca" href="index.html" title="La pradera · inicio"><img src="img/lamparita.png" alt=""><span>Brillar<b>*</b>UY</span></a>'+
    '<nav class="menu" aria-label="Secciones">'+it.map(function(x){return '<a href="'+x[0]+'"'+(x[1]===activo?' class="on" aria-current="page"':'')+'>'+x[2]+'</a>';}).join("")+'</nav>'+
    '<span class="esp"></span><a class="btn chico no-imprimir" href="../Pradera.html">🎮 Ir al juego</a>';
}

/* Un animal ya descubierto pasea por el pasto, abajo de todo (si no hay ninguno, no se revela nada). */
function paseante(){
  var cam=document.getElementById("caminante"); if(!cam) return;
  var set=desbloqueadas().set, ops=(window.ESPECIES||[]).filter(function(sp){return set[sp.id]&&MOV[sp.id]&&MOV[sp.id][0]==="suelo";}).map(function(sp){return sp.id;});
  if(!ops.length){if(cam._cam)cam._cam.parar();cam.innerHTML="";cam._id=null;return;}
  if(cam._id&&ops.indexOf(cam._id)>=0) return;
  var id=cam._id=ops[Math.random()*ops.length|0];
  var vb=window.DIBUJOS[id].vb.split(" ").map(Number), u=Math.max(.55,Math.min(1.2,innerHeight/900));
  cam.style.height=Math.round(vb[3]*MOV[id][1]*u*.8)+"px";
  caminante(cam,id,{x0:Math.random()*(innerWidth*.6)+20});
}

/* ===================== Íconos de la ficha (inspirados en la «Guía del explorador») ===================== */
function marco(color,inner){return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="11" fill="#fff8ec" stroke="'+color+'" stroke-width="3.5"/>'+inner+'</svg>';}
function circ(color,inner){return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#fff8ec" stroke="'+color+'" stroke-width="3.5"/>'+inner+'</svg>';}
var HOJA='<path d="M12 36 C10 22 20 12 36 11 C37 27 27 37 12 36Z" fill="#7cc04a" stroke="#3f7a2a" stroke-width="2"/><path d="M14 34 L30 17" stroke="#3f7a2a" stroke-width="2" stroke-linecap="round"/>';
var CARNE='<path d="M10 26 C9 17 18 11 28 12 C38 13 41 22 37 29 C33 36 22 38 15 35 C12 33 10 30 10 26Z" fill="#e0524a" stroke="#9e2f2a" stroke-width="2"/><path d="M15 26 C15 20 21 16 28 17 C34 18 35 24 32 28" fill="none" stroke="#f6c9b8" stroke-width="2.5" stroke-linecap="round"/><circle cx="27" cy="24" r="3.6" fill="#fff" stroke="#9e2f2a" stroke-width="1.6"/>';
var ICONOS={
  clase:{
    mamifero:{t:"Mamífero",d:"Tiene pelo y sus crías se alimentan de leche materna.",s:marco("#e8942a",'<ellipse cx="24" cy="30" rx="8" ry="7" fill="#8a4a1e"/><ellipse cx="14" cy="21" rx="3.4" ry="4.4" fill="#8a4a1e"/><ellipse cx="20.5" cy="15" rx="3.4" ry="4.4" fill="#8a4a1e"/><ellipse cx="27.5" cy="15" rx="3.4" ry="4.4" fill="#8a4a1e"/><ellipse cx="34" cy="21" rx="3.4" ry="4.4" fill="#8a4a1e"/>')},
    ave:{t:"Ave",d:"Tiene plumas, pico y pone huevos.",s:marco("#1e88d0",'<path d="M10 36 C14 22 24 13 39 10 C36 14 34 17 33 19 C35 19 37 18 39 18 C36 22 33 24 30 25 C32 26 34 26 36 26 C31 31 24 33 16 33 Z" fill="#dff0ff" stroke="#1f5e9e" stroke-width="2" stroke-linejoin="round"/><path d="M14 33 C20 27 26 22 33 19" stroke="#1f5e9e" stroke-width="1.6" fill="none"/>')},
    reptil:{t:"Reptil",d:"Tiene la piel cubierta de escamas.",s:marco("#4e9a2e",'<ellipse cx="24" cy="24" rx="15" ry="10" fill="#9ccb5c" stroke="#3f7a2a" stroke-width="2"/><path d="M14 19 q4 4 8 0 q4 4 8 0 q4 4 8 0 M11 25 q4 4 8 0 q4 4 8 0 q4 4 8 0 q3 3 5 1 M15 31 q4 3 7 0 q4 3 7 0 q3 3 6 0" fill="none" stroke="#3f7a2a" stroke-width="1.7"/>')},
    anfibio:{t:"Anfibio",d:"Tiene la piel desnuda y necesita ambientes húmedos.",s:marco("#8a5cc8",'<path d="M24 38 L24 26 M24 26 L13 15 M24 26 L35 15 M24 26 L24 12" stroke="#5f9c2a" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="14" r="4" fill="#7cc04a"/><circle cx="36" cy="14" r="4" fill="#7cc04a"/><circle cx="24" cy="11" r="4" fill="#7cc04a"/>')}
  },
  alimentacion:{
    herbivoro:{t:"Herbívoro",d:"Se alimenta de plantas.",s:marco("#4e9a2e",HOJA)},
    carnivoro:{t:"Carnívoro",d:"Se alimenta de otros animales.",s:marco("#d9473f",CARNE)},
    insectivoro:{t:"Insectívoro",d:"Se alimenta sobre todo de insectos y otros bichos pequeños.",s:marco("#e8942a",'<ellipse cx="17" cy="20" rx="8" ry="5" fill="#d8ecf7" stroke="#4a5a66" stroke-width="1.6" transform="rotate(-30 17 20)"/><ellipse cx="31" cy="20" rx="8" ry="5" fill="#d8ecf7" stroke="#4a5a66" stroke-width="1.6" transform="rotate(30 31 20)"/><ellipse cx="24" cy="28" rx="5" ry="9" fill="#5a6670"/><circle cx="24" cy="17" r="4.5" fill="#3d464d"/><path d="M19 26 L12 23 M19 30 L12 32 M29 26 L36 23 M29 30 L36 32" stroke="#3d464d" stroke-width="1.8" stroke-linecap="round"/>')},
    omnivoro:{t:"Omnívoro",d:"Se alimenta de plantas y de animales.",s:marco("#7b3fb8",'<g transform="translate(-4 -4) scale(.75)">'+HOJA+'</g><g transform="translate(13 12) scale(.72)">'+CARNE+'</g>')}
  },
  actividad:{
    diurno:{t:"Diurno",d:"Está más activo durante el día.",s:circ("#f2b51e",'<circle cx="24" cy="24" r="8" fill="#ffc928" stroke="#e08a00" stroke-width="2"/><path d="M24 7 V12 M24 36 V41 M7 24 H12 M36 24 H41 M12 12 L15.5 15.5 M32.5 32.5 L36 36 M36 12 L32.5 15.5 M15.5 32.5 L12 36" stroke="#e08a00" stroke-width="2.6" stroke-linecap="round"/>')},
    nocturno:{t:"Nocturno",d:"Está más activo durante la noche.",s:circ("#1e4c9a",'<path d="M30 11 C21 11 14 18 14 26 C14 33 20 38 27 38 C32 38 36 36 38 32 C36 33 34 33 32 33 C25 33 20 28 20 21 C20 17 23 13 30 11Z" fill="#e8f0ff" stroke="#1e4c9a" stroke-width="2"/><path d="M33 16 l1.4 3 3 1.4 -3 1.4 -1.4 3 -1.4 -3 -3 -1.4 3 -1.4Z" fill="#ffd23f"/>')},
    crepuscular:{t:"Crepuscular",d:"Está más activo al amanecer y al atardecer.",s:circ("#7b3fb8",'<path d="M13 30 A11 11 0 0 1 35 30Z" fill="#ffb51e" stroke="#e07a00" stroke-width="2"/><path d="M24 12 V16 M12 19 L15 21.5 M36 19 L33 21.5 M8 29 H11 M37 29 H40" stroke="#e07a00" stroke-width="2.4" stroke-linecap="round"/><path d="M7 31 C16 28 32 28 41 31 L41 37 C30 34 18 34 7 37Z" fill="#7cc04a"/>')}
  },
  conservacion:{
    LC:{t:"Preocupación menor",d:"Riesgo bajo de extinción.",s:marco("#5aa83a",'<text x="24" y="28" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#2f6b20">LC</text><path d="M6 42 q3-6 5 0 q2-7 5 0 q3-6 5 0 M27 42 q3-6 5 0 q2-7 5 0 q3-6 5 0" stroke="#5aa83a" stroke-width="2" fill="none"/>')},
    NT:{t:"Casi amenazada",d:"Podría estar amenazada en el futuro.",s:marco("#a8c43a",'<text x="24" y="30" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#4f6a10">NT</text>')},
    VU:{t:"Vulnerable",d:"Riesgo alto de extinción.",s:marco("#f2b51e",'<text x="24" y="30" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#8a5a00">VU</text>')},
    EN:{t:"En peligro",d:"Riesgo muy alto de extinción.",s:marco("#e8742a",'<text x="24" y="30" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#8a3a00">EN</text>')},
    CR:{t:"En peligro crítico",d:"Riesgo extremadamente alto de extinción.",s:marco("#d9473f",'<text x="24" y="30" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#8a1f1a">CR</text>')},
    amenazada:{t:"Amenazada",d:"Especie reconocida como amenazada en Uruguay.",s:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 L45 42 H3Z" fill="#f2731e" stroke="#7a2e10" stroke-width="3" stroke-linejoin="round"/><path d="M24 16 V30" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="36.5" r="2.8" fill="#fff"/></svg>'},
    prioritaria:{t:"Prioritaria",d:"Necesita especial atención para su conservación.",s:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 L45 42 H3Z" fill="#7b2f8a" stroke="#3f1248" stroke-width="3" stroke-linejoin="round"/><text x="24" y="33" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="#fff">P</text></svg>'},
    "sin-datos":{t:"Sin datos confirmados",d:"Todavía no hay datos suficientes sobre su estado.",s:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#7a7672" stroke="#3f2c22" stroke-width="3"/><text x="24" y="33" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="26" fill="#fff">?</text></svg>'},
    domestico:{t:"Animal doméstico",d:"Vive y se cría junto a las personas.",s:marco("#8a6a4a",'<path d="M10 24 L24 12 L38 24" fill="none" stroke="#8a4a1e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 22 V37 H34 V22" fill="#f7e2c0" stroke="#8a4a1e" stroke-width="2.4"/><rect x="21" y="27" width="7" height="10" fill="#c98a4a"/>')}
  }
};

window.Fauna={ORDEN_CODIGO:ORDEN_CODIGO,codificar:codificar,decodificar:decodificar,desbloqueadas:desbloqueadas,nuevosDelJuego:nuevosDelJuego,
  aplicarCodigo:aplicarCodigo,modoDocente:modoDocente,olvidarCodigos:olvidarCodigos,codigoDeLaURL:codigoDeLaURL,dibujo:dibujo,especie:especie,
  caminante:caminante,paseante:paseante,menu:menu,MOV:MOV,pradera:pradera,ICONOS:ICONOS,leer:leer};
})();
