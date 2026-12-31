/* ===== CAMBIA AQUÍ TUS TEXTOS Y FOTOS ===== */
const frase="Gracias por este año, se que no ha sido el mejor para ninguno de los dos, nos toco afrontar cosas que no pensamos que pasaria, nos hicimos daño, nos hemos dejado, y nos ha dolido muchas cosas o bueno por mi parte ha pasado todo esto, pero a pesar de todo esto quiero que sepas que mi amor por ti jamas ha cambiado desde el primer dia, que te sigo amando igual como te vi la primera vez, nose que pase entre tu y yo, lo que si se es que no te dejare tan facilmente, estare ahi para ti, luchando, amandote, y siendo esa persona que necesites cuando te sientas mal, cuando quieras salir, cuando nadie te entienda, ahi estare yo para ayudarte, para ser tu polo a tierra, este 2027 quiero que sepas que me esforzare el triple para estar contigo, de que esperare lo que sea necesario para tenerte, y que nunca vayas a dudar de el amor tan grande que te tengo, porque estoy dispuesto a cambiar mi vida por ti, te amo señorita feliz 2027...";
const fotos=[["foto1.jpeg","Aquí empezó todo"],["foto2.jpeg","Un día feliz"],["foto3.jpeg","Mi foto favorita"],["foto4.jpeg","Nosotros"]];
const lista=a=>'<ul>'+a.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
const galeria=()=>'<div class="fotos">'+fotos.map(([src,t],i)=>'<figure><div class="marco">'+(src?'<img src="'+src+'" alt="'+t+'">':'Foto '+(i+1))+'</div><figcaption>'+t+'</figcaption></figure>').join('')+'</div>';
const items=[
 ["La carta",'<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',
  '<div class="carta"><p>Para mi Señorita:</p><p>Antes que acabe el año te queria hacer esta sorpresa, no soy el mejor escogiendo las palabras, aun asi te escribi lo siguiente:</p><p>Lo primero es disculparme por el todo lo que ha pasado este año, se que no es lo que queriamos ninguno de los dos, sin embargo aca estamos y seguimos intentandolo. </p><p>Eres la persona que mas he querido y quiero y seguire luchando y pensandote todos los dias hasta que te canses de mi.</p><p> No quiero volver a lo que eramos antes, quiero mejorar como persona, intentarlo y si todo falla saber que se intento y que hice lo posible para hacerte la mujer mas feliz, siempre te voy a amar, eres y seras lo mas importante y lo que mas ha marcado mi vida, y me niego a conocer otra persona que no seas tu</p><p>Te amo al 10mil millonesX%</p></div>'],
 ["Lo que amo de ti",'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
  lista(["Tu forma de reírte.","Cómo me escuchas.","Que contigo puedo ser yo.","Lo fuerte que eres, incluso en los días difíciles."])],
 ["Nuestra historia",'<path d="M4 5c3-1 6 0 8 2 2-2 5-3 8-2v13c-3-1-6 0-8 2-2-2-5-3-8-2zM12 7v13"/>',
  lista(["<b>El comienzo:</b> Es curioso que ya nos hayamos conocido de antes pero que apenas hubiera pasado algo entre nosotros, aun me acuerdo de esa primera salida donde me robaste el beso, y bueno ya de ahi para delante todo es historia...","<b>El momento:</b> En mis planes nunca estuvo enamorarme de ti, pero te convertiste en esa persona especial para mi vida y supe que queria todo contigo desde que descubri que puedo ser yo y actuar como un niño sin que me juzgues, que me dejas ser yo y me sale natural lo que nunca pense que haria","<b>Hoy:</b> Nose cuanto duremos, ni que pase con nosotros, porque a veces el universo y el destino tienen un humor muy negro, sin embargo como te dije antes, luchare y hare todo lo posible para que seas mia, porque a diferencia de otras relaciones que he tenido, contigo si he pensado formar un hogar, y creo que es lo mas cursi que dire pero contigo he soñado llevarte bajo un altar y jurar lo mucho que te amo al universo, y alli y solo alli sabre que todo lo que ha pasado valio la pena"])],
 ["Nuestras fotos",'<path d="M3 7h4l2-2h6l2 2h4v12H3z"/><circle cx="12" cy="13" r="3.5"/>',galeria()],
 ["Nuestra fecha",'<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
  '<p class="grande">23 / Abril / 2026</p><p style="text-align:center">El día que mi año cambió.</p>'],
 ["Nuestros lugares",'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  lista(["<b>Ciropa:</b> Se que no deberia de agregar esto, mas sin embargo lo hago porque gracias a ellos pude conocerte...","<b>el bulevar:</b> Aqui creo que se convirtio en un espacio para los dos, donde compartimos tantos momentos, comidas, y pude conocerte mejor, lo agrego a uno de nuestros lugares favoritos, por lo mucho que pude compartir contigo y tirar veneno (que era nuestra parte favorita) ","<b>San Andres:</b> Agrego este lugar porque es una de las metas que tengo este año y de que te lo habia prometido como primer viaje en avion..."])],
 ["Mis sueños",'<path d="M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10zM17 4v4M15 6h4"/>',
  lista(["Conocer un lugar nuevo juntos.","Celebrar nuestros logros.","Recibir el 2028 uno al lado del otro."])],
 ["Nuestras canciones",'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  lista(["<b>Red Velvet:</b> Siempre escuchare esta cancion y pensare en ti, es la unica que cancion en mi vida que he dedicado, y no quiero volver a dedicar canciones a ninguna otra persona que no seas tú."])],
 ["Mis promesas",'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.400 9.300l6-.7z"/>',
  lista(["Escucharte con paciencia.","Demostrarte con hechos lo que digo.","Respetar tus tiempos.","Alegrarte los días difíciles."])]
];
/* ===== FIN DE LO EDITABLE ===== */
const $=id=>document.getElementById(id),hoja=$('hoja'),feliz=$('feliz');
items.forEach(([nombre,icono,html])=>{
  const b=document.createElement('button');b.type='button';b.className='item';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icono+'</svg><span>'+nombre+'</span>';
  b.onclick=()=>{$('titulo').textContent=nombre;$('cuerpo').innerHTML=html;hoja.showModal();hoja.scrollTop=0};
  $('rejilla').appendChild(b);
});
document.querySelectorAll('.cerrar').forEach(b=>b.onclick=()=>b.closest('dialog').close());

const lienzo=$('cielo'),x=lienzo.getContext('2d');let chispas=[],reloj,cuadro;
function estallar(){
  const cx=Math.random()*lienzo.width,cy=lienzo.height*(.1+Math.random()*.6),color=['#f3c56b','#f08a9b','#fbf6ee','#9fc7ff'][Math.random()*4|0];
  for(let i=0;i<50;i++){const a=i/50*Math.PI*2,v=1+Math.random()*2.5;chispas.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vida:1,color})}
}
function pintar(){
  x.clearRect(0,0,lienzo.width,lienzo.height);chispas=chispas.filter(p=>p.vida>0);
  for(const p of chispas){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.vida-=.012;x.globalAlpha=Math.max(p.vida,0);x.fillStyle=p.color;x.fillRect(p.x,p.y,3,3)}
  cuadro=requestAnimationFrame(pintar);
}
$('abrirAno').onclick=()=>{
  $('frase').textContent=frase;feliz.showModal();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  lienzo.width=innerWidth;lienzo.height=innerHeight;estallar();reloj=setInterval(estallar,600);pintar();
};
feliz.addEventListener('close',()=>{clearInterval(reloj);cancelAnimationFrame(cuadro);chispas=[]});