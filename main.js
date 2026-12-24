const $=q=>document.querySelector(q)
const burger=$('.burger'),nav=$('#nav')
function menu(open){
 nav.classList.toggle('open',open)
 burger.setAttribute('aria-expanded',String(open))
}
burger.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}})
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&!burger.contains(e.target))menu(false)})
const thread=$('.thread')
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(items=>{if(items.some(i=>i.isIntersecting)){thread.classList.add('play');io.disconnect()}},{threshold:.45})
 io.observe(thread)
}
const quotes=Array.from(document.querySelectorAll('blockquote'))
let at=0
function move(by){
 at=(at+by+quotes.length)%quotes.length
 quotes.forEach((q,i)=>q.hidden=i!==at)
 $('#counter').textContent=String(at+1).padStart(2,'0')+' / '+String(quotes.length).padStart(2,'0')
}
$('.next').onclick=()=>move(1)
$('.prev').onclick=()=>move(-1)
$('#reviews').addEventListener('keydown',e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)})
let start
$('.quotes').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
$('.quotes').addEventListener('touchend',e=>{
 if(!start)return
 const end=e.changedTouches[0],x=end.clientX-start.clientX,y=end.clientY-start.clientY
 if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5)move(x>0?-1:1)
 start=null
},{passive:true})
move(0)
let kind='консультацию'
document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener('click',()=>{
 kind=a.dataset.kind||'консультацию'
 $('#booking legend').textContent=kind==='консультацию'?'Где вам удобнее встретиться?':'Личная терапия. Где вам удобнее встретиться?'
 updateLinks()
}))

;
const form = $('#booking');
function draft() {
  const name = $('#name').value.trim();
  return 'Здравствуйте, Екатерина! ' + (name ? 'Меня зовут ' + name + '. ' : '') +
    'Хочу записаться на ' + kind + ' ' + form.elements.format.value +
    '. Подскажите, пожалуйста, стоимость, длительность и ближайшее свободное время.';
}
function updateLinks() {
  const text = encodeURIComponent(draft());
  $('#telegram').href = 'https://t.me/+79028013633?text=' + text;
  $('#whatsapp').href = 'https://wa.me/79028013633?text=' + text;
  $('#status').textContent = '';
}
form.oninput = updateLinks;
form.onsubmit = event => { event.preventDefault(); updateLinks(); $('#telegram').focus(); };
window.addEventListener('pageshow', updateLinks);
$('#copy').onclick = async () => {
  const text = draft();
  try {
    await navigator.clipboard.writeText(text);
    $('#status').textContent = 'Сообщение скопировано';
  } catch {
    $('#status').textContent = text;
    const range = document.createRange();
    range.selectNodeContents($('#status'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
  }
};

;
const situations=[
 {
  label:'Ссоры по мелочам',quote:$('.saying').textContent,reply:$('.response').textContent,
  views:[
   [$('#focusText h3').textContent,$('#focusText p').textContent],
   ['Что вы чувствуете за мгновение до ссоры?','До того как повысить голос, вы могли почувствовать обиду или одиночество. Попробуем найти слова для этого момента, пока разговор ещё не перешёл в спор.'],
   ['Что каждый из вас слышит в словах другого?','Один просит о помощи, а второй слышит упрёк. Разберём пару фраз из недавнего разговора и попробуем иначе сформулировать просьбу.']
  ]
 },
 {
  label:'Тревога по вечерам',quote:'«Всё уже сделано, а я лежу и думаю, что что-то упустила»',
  reply:'Иногда рабочий день продолжается и дома. Вы мысленно перечитываете письма и готовитесь к разговору, которого, возможно, даже не будет.',
  views:[
   ['Как вы замечаете, что не можете расслабиться?','Посмотрим, что происходит к концу дня. В какой момент появляется напряжение в плечах, сбивается сон, становится трудно переключиться с работы на отдых?'],
   ['Чего вы боитесь, когда проверяете всё ещё раз?','Вспомним одну такую проверку. Какую ошибку вы опасались найти и что бы она для вас значила?'],
   ['Чьей реакции вы опасаетесь?','Может оказаться, что страшнее всего разочаровать конкретного человека. Обсудим, чего он действительно ждёт от вас и что вы требуете от себя сами.']
  ]
 },
 {
  label:'Трудно сказать «нет»',quote:'«Говорю “да”, а потом злюсь, что опять согласилась»',
  reply:'Соглашаться с чужими планами иногда проще, чем объяснять свои. Особенно когда очень не хочется обидеть близкого человека.',
  views:[
   ['Как вы чувствуете, что берёте на себя лишнее?','Вспомним, в какой момент вы заметили усталость. Было ли уже тогда понятно, что на просьбу не хватает сил?'],
   ['Что вы представляете, когда хотите отказать?','Попробуем назвать чувство, из-за которого трудно сказать «нет». Это может быть вина, страх показаться равнодушной или тревога, что от вас отвернутся.'],
   ['Кому вам особенно трудно отказать?','Рассмотрим одну просьбу и подберём ответ, который позволит вам сохранить свои планы и показать человеку, что он вам важен.']
  ]
 },
 {
  label:'Разговор с подростком',quote:'«Я спрашиваю, как прошёл день, а в ответ слышу “нормально”»',
  reply:'Вы видите, что подростка что-то беспокоит. Хочется быть рядом, но каждый новый вопрос, кажется, только отдаляет вас друг от друга.',
  views:[
   ['Когда вам проще разговаривать?','Вспомним, в какое время вы оба меньше устаёте. Может быть, разговор легче начинается за совместным делом или во время прогулки.'],
   ['Что вы чувствуете, когда ребёнок молчит?','Обсудим, как вы переживаете это молчание. Что вам хотелось бы узнать и что особенно тревожит, если ответа нет?'],
   ['Как показать, что вы рядом, и оставить место для выбора?','Попробуем несколько способов начать разговор. Например, спросить, хочет ли подросток совета или ему сейчас важнее, чтобы его просто выслушали.']
  ]
 }
]
// Pairwise intersections, then the common centre, in diagram order.
const connections=[
 [
  ['Когда усталость превращается в обиду?','Вспомним, в какой момент вам стало обидно. Возможно, вы уже были на пределе, а партнёр так и не заметил, что вам нужна помощь.'],
  ['Как попросить о передышке, не обрывая разговор?','Подберём слова, которые помогут взять паузу и договориться, когда вы продолжите. Например, «Мне нужно немного отдохнуть. Давай вернёмся к этому после ужина?»'],
  ['Что трудно сказать за словами «ты опять»?','Попробуем заменить упрёк просьбой. Как для вас звучит фраза «Мне обидно, что я осталась с этим одна. Можешь взять часть дел на себя?»'],
  ['С чего на самом деле началась ссора?','Разберём один вечер по шагам. Когда вы устали, что почувствовали, когда помощи не последовало, и как партнёр понял ваши слова? Найдём момент, в котором можно было попросить о поддержке.']
 ],
 [
  ['Что не даёт уснуть после рабочего дня?','Вспомним минуту, когда вы решили ещё раз открыть почту. Что произошло раньше — мелькнула мысль об ошибке или вы почувствовали, что всё ещё напряжены?'],
  ['Чей ответ вы ждёте, даже когда пора спать?','Обсудим, как вы договорились с коллегами о связи после работы. Какие сообщения действительно требуют ответа вечером, а какие могут дождаться утра?'],
  ['Что для вас значит чьё-то недовольство?','Попробуем понять, почему даже короткое «обсудим завтра» может звучать как упрёк. Вспомним, о чём вы подумали, когда прочитали эти слова.'],
  ['Что заставляет вас снова брать телефон?','Посмотрим, как связаны усталость к вечеру, страх ошибки и ожидание реакции коллеги. Обсудим, о чём стоит договориться заранее, чтобы было легче закончить рабочий день.']
 ],
 [
  ['В какой момент вы понимаете, что согласились зря?','Вспомним саму просьбу. Возможно, вы уже чувствовали усталость, но мысль о том, что придётся кого-то подвести, оказалась сильнее.'],
  ['Как дать себе время на ответ?','Попробуем вслух сказать «Мне нужно свериться со своими планами. Я отвечу вечером». Посмотрим, с кем такая пауза даётся легко, а с кем хочется немедленно согласиться.'],
  ['Что, по-вашему, изменится после отказа?','Может быть, вы боитесь, что близкий человек обидится или отдалится. Сравним это ожидание с тем, как он реагировал на ваши отказы раньше.'],
  ['Что происходит между просьбой и вашим «да»?','Разберём недавний случай. Сколько сил у вас оставалось? Чего вы боялись, если откажете? Попробуем подобрать ответ, в котором есть место и вашей усталости, и заботе о близком.']
 ],
 [
  ['Что вы замечаете за коротким «нормально»?','Поговорим о том, как проходит вечер у вас обоих. Когда вы особенно устали, молчание подростка может задевать сильнее. Что вы в этот момент чувствуете?'],
  ['Когда ребёнок сам идёт на разговор?','Вспомним последний раз, когда подросток чем-то поделился. Вы были дома или шли вместе по улице? Было ли у вас время выслушать его без спешки?'],
  ['Как выразить беспокойство без расспросов?','Подберём фразу, которую вам было бы естественно сказать. Например, «Мне показалось, что сегодня тебе тяжело. Если захочешь поговорить, я рядом».'],
  ['Как остаться рядом и дать подростку время?','Сопоставим три вещи. Сколько сил остаётся у ребёнка после школы, что вас тревожит в его молчании и как он отвечает на вопросы. Подумаем, когда лучше предложить разговор и как принять отказ.']
 ]
]
connections.forEach((items,i)=>situations[i].views.push(...items))
const many=q=>Array.from(document.querySelectorAll(q))
const sceneButtons=many('.choicesBar button'),zones=many('.zones path'),orbs=many('.orb'),pins=many('.pins>g')
const sets=[[0],[1],[2],[0,1],[0,2],[1,2],[0,1,2]]
let scene=0,lens=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function animateChange(el){
 if(reduced.matches||!window.gsap)return
 gsap.fromTo(el,{opacity:.42,y:7},{opacity:1,y:0,duration:.42,ease:'power2.out',overwrite:true,clearProps:'opacity,transform'})
}
function setLens(i,play=true){
 lens=i
 zones.forEach((el,k)=>{el.setAttribute('aria-pressed',String(i===k));el.setAttribute('tabindex',i===k?'0':'-1')})
 orbs.forEach((el,k)=>el.classList.toggle('active',sets[i].includes(k)))
 pins.forEach((pin,k)=>pin.classList.toggle('chosen',k+3===i))
 $('#lensName').textContent=zones[i].getAttribute('aria-label')
 $('#lensCount').textContent='0'+(i+1)+' / 07'
 const [title,copy]=situations[scene].views[i]
 $('#focusText h3').textContent=title
 $('#focusText p').textContent=copy
 if(play){
  animateChange($('#focusText'))
  if(window.gsap&&!reduced.matches){
   gsap.fromTo(zones[i],{strokeDashoffset:1},{strokeDashoffset:0,duration:.64,ease:'power2.out',overwrite:true})
   const mark=i<3?orbs[i].querySelector('text'):pins[i-3].querySelector('path')
   gsap.fromTo(mark,{scale:.89,transformOrigin:'50% 50%'},{scale:1,duration:.52,ease:'back.out(2)',overwrite:true})
  }
 }
}
function setScene(i){
 scene=(i+situations.length)%situations.length
 sceneButtons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===scene)))
 const item=situations[scene]
 $('.saying').textContent=item.quote
 $('.response').textContent=item.reply
 $('#selectedExample').textContent=item.label+' ↗'
 $('#sceneNumber').textContent='0'+(scene+1)+' / 04'
 animateChange($('#exampleText'))
 setLens(lens,false)
 studio.change(scene)
}
function choose(buttons,setter){
 buttons.forEach((b,k)=>{
  b.onclick=()=>setter(k)
  b.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
   e.preventDefault()
   const i=e.key==='Home'?0:e.key==='End'?buttons.length-1:(k+buttons.length+(e.key==='ArrowLeft'?-1:1))%buttons.length
   buttons[i].focus();setter(i)
  }
 })
}
choose(sceneButtons,setScene)
zones.forEach((el,i)=>{
 el.setAttribute('role','button')
 el.setAttribute('aria-controls','focusText')
 el.setAttribute('pathLength','1')
 el.addEventListener('click',()=>setLens(i))
 el.addEventListener('keydown',e=>{
  const keys={ArrowLeft:(i+6)%7,ArrowRight:(i+1)%7,ArrowUp:(i+6)%7,ArrowDown:(i+1)%7,Home:0,End:6,Enter:i,' ':i}
  if(!Object.hasOwn(keys,e.key))return
  e.preventDefault()
  const target=keys[e.key]
  setLens(target)
  zones[target].focus({preventScroll:true})
 })
})
$('.earlier').onclick=()=>setLens((lens+6)%7)
$('.later').onclick=()=>setLens((lens+1)%7)
setLens(0,false)
$('.backScene').onclick=()=>setScene(scene-1)
$('.nextScene').onclick=()=>setScene(scene+1)
let swipe
$('#situations').addEventListener('touchstart',e=>{swipe=!e.target.closest(".modelStage")&&e.touches.length===1?e.touches[0]:null},{passive:true})
$('#situations').addEventListener('touchend',e=>{
 if(!swipe)return
 const end=e.changedTouches[0],x=end.clientX-swipe.clientX,y=end.clientY-swipe.clientY
 if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)*1.6)setScene(scene+(x<0?1:-1))
 swipe=null
},{passive:true})

;
// Standalone miniature studio. All geometry and light maps are built on the device.
const studio=(()=>{
 const canvas=$('.modelStage canvas'),rest=$('.modelRest'),pause=$('.freeze'),hint=$('#rotateHint')
 const names=['Два переплетённых кольца','Настольный будильник','Замок с золотой дужкой','Два взрослых и ребёнок']
 let index=0,raf=0,enabled=!reduced.matches,shown=false,broken=false,clock=0,last=0
 function still(i){
  rest.querySelector('img').style.transform='translate('+(-50*(i%2))+'%,'+(-50*Math.floor(i/2))+'%)'
  rest.querySelector('img').alt=names[i]
 }
 function fallback(){
  broken=true;cancelAnimationFrame(raf)
  rest.hidden=false;canvas.hidden=pause.hidden=hint.hidden=true;still(index)
 }
 const T=window.THREE
 let renderer
 try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})}
 catch(err){fallback();return {change:still}}
 canvas.addEventListener('webglcontextlost',fallback)
 const world=new T.Scene(),camera=new T.PerspectiveCamera(29,1.25,.1,65)
 camera.position.z=10
 const pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos
 // Broad softboxes, dark flags and a warm bounce, encoded as linear radiance.
 const w=256,h=128,map=new Float32Array(w*h*4)
 for(let row=0;row<h;row++)for(let col=0;col<w;col++){
  const u=col/w,v=row/h
  let l=.10+.36*v
  if(v<.26)l=.68
  if(v>.83)l=1.32
  if(v>.39&&v<.80&&((u>.06&&u<.21)||(u>.53&&u<.60)))l=3.6
  if(v>.46&&v<.87&&((u>.29&&u<.32)||(u>.78&&u<.83)))l=5.5
  if(v>.28&&v<.33)l=1.65
  if(v>.4&&v<.7&&((u>.64&&u<.71)||(u>.89&&u<.94)))l=.028
  map.set([l*1.03,l,l*(v<.5?.86:.97),1],4*(row*w+col))
 }
 const env=new T.DataTexture(map,w,h,T.RGBAFormat,T.FloatType)
 env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true
 const pm=new T.PMREMGenerator(renderer)
 const lightMap=pm.fromEquirectangular(env)
 world.environment=lightMap.texture;pm.dispose();env.dispose()
 const light=new T.DirectionalLight(0xfff4dd,1.55)
 light.position.set(-4,6,5);world.add(light)
 const rim=new T.DirectionalLight(0xffedd5,1.2)
 rim.position.set(3,3,-4);world.add(rim)
 const material=(color,metalness=.2,roughness=.38)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const gold=material(0xd0a361,.93,.21),pale=material(0xf3d79a,.94,.205),dark=material(0x2a3327,.43,.33)
 const olive=material(0x777e50,.64,.34),sage=material(0x9ca888,.48,.36),ivory=material(0xe1cfab,.28,.36)
 const group=(parent,x=0,y=0,z=0)=>{const a=new T.Group();a.position.set(x,y,z);parent.add(a);return a}
 function mesh(parent,g,m,x=0,y=0,z=0){
  const obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj
 }
 function ring(p,r,t,m,x=0,y=0,z=0){return mesh(p,new T.TorusGeometry(r,t,12,100),m,x,y,z)}
 function ball(p,r,m,x,y,z){return mesh(p,new T.SphereGeometry(r,40,28),m,x,y,z)}
 function disc(p,r,d,m,z=0){const obj=mesh(p,new T.CylinderGeometry(r,r,d,80),m,0,0,z);obj.rotation.x=pi/2;return obj}
 function rod(p,r,h,m,x=0,y=0,z=0){return mesh(p,new T.CylinderGeometry(r,r,h,28),m,x,y,z)}
 function block(p,w,h,d,m,x=0,y=0,z=0){return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
 const rig=group(world)
 const pieces=[group(rig),group(rig),group(rig),group(rig)]
 // Two linked, fluted bands. Alternate fine bevels catch the studio lights.
 function band(p,m,flute){
  const geo=new T.TorusGeometry(1.25,.275,flute*8,116)
  const pos=geo.attributes.position
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),a=Math.atan2(y,x),b=Math.atan2(z,Math.hypot(x,y)-1.25)
   const r=.274+.009*cos(flute*b)
   pos.setXYZ(i,(1.25+r*cos(b))*cos(a),(1.25+r*cos(b))*sin(a),r*sin(b))
  }
  geo.computeVertexNormals();mesh(p,geo,m)
  ring(p,1.25,.02,pale,0,0,.273);ring(p,1.25,.02,pale,0,0,-.273)
 }
 const pair=pieces[0]
 pair.rotation.z=.35
 const a=group(pair,-.805),b=group(pair,.805)
 a.rotation.x=.78;b.rotation.x=-.79
 band(a,material(0x849062,.74,.28),24);band(b,gold,22)
 pair.scale.setScalar(1.13)
 // Mechanical alarm clock.
 const dial=pieces[1]
 disc(dial,1.48,.63,olive)
 for(const side of [-1,1]){ring(dial,1.41,.089,gold,0,0,side*.304);ring(dial,1.322,.033,pale,0,0,side*.34)}
 disc(dial,1.37,.045,material(0xfff3d9,.08,.56),.317)
 ring(dial,1.12,.009,gold,0,0,.346)
 for(let j=0;j<60;j++){
  const holder=group(dial,0,0,.351);holder.rotation.z=j*pi/30
  block(holder,j%5?.016:.049,j%5?.055:.159,.02,dark,0,j%5?1.235:1.19)
 }
 function hand(angle,length,width,m,z){
  const g=group(dial,0,0,z);g.rotation.z=angle
  block(g,width,length+.16,.035,m,0,length/2-.08)
  return g
 }
 hand(1.01,.71,.083,dark,.392);hand(-1.04,1.04,.061,dark,.433)
 const seconds=hand(-2.8,1.127,.021,gold,.476)
 ball(dial,.113,gold,0,0,.482)
 for(const side of [-1,1]){
  const bell=group(dial);bell.rotation.z=.55*side
  rod(bell,.051,.47,gold,0,1.62);rod(bell,.055,.5,gold,0,-1.62)
  ball(bell,.097,dark,0,-1.84,0).scale.y=.6
  mesh(bell,new T.SphereGeometry(.574,48,20,0,tau,0,pi/2),olive,0,1.66,0).scale.y=.76
  ring(bell,.57,.035,gold,0,1.66).rotation.x=pi/2
  ball(bell,.085,pale,0,2.1,0)
 }
 rod(dial,.035,.28,gold,0,1.56)
 block(dial,.47,.12,.17,gold,0,1.72)
 dial.rotation.z=.115;dial.position.y=-.1;dial.scale.setScalar(1.05)
 // Rounded enamel lock with a turning brass shackle.
 const lock=pieces[2],pivot=group(lock,-.854,.27)
 mesh(pivot,new T.TorusGeometry(.854,.166,24,64,pi),gold,.854,.75)
 for(const x of [0,1.708])rod(pivot,.166,1.03,gold,x,.24)
 function slab(y0,y1,r,depth,m,z){
  const s=new T.Shape(),x=1.36
  s.moveTo(-x+r,y0);s.lineTo(x-r,y0);s.quadraticCurveTo(x,y0,x,y0+r)
  s.lineTo(x,y1-r);s.quadraticCurveTo(x,y1,x-r,y1);s.lineTo(-x+r,y1)
  s.quadraticCurveTo(-x,y1,-x,y1-r);s.lineTo(-x,y0+r);s.quadraticCurveTo(-x,y0,-x+r,y0)
  mesh(lock,new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:.077,bevelSize:.069,bevelSegments:6}),m,0,0,z)
 }
 slab(-1.7,.34,.28,.74,olive,-.37)
 slab(-1.67,.31,.28,.02,gold,.36)
 slab(-1.64,.28,.28,.03,sage,.4)
 const key=group(lock,0,-.608,.55);disc(key,.58,.069,gold);disc(key,.49,.071,ivory,.011)
 ring(key,.51,.025,pale,0,0,.05)
 const keyway=group(key,0,.103,.057);disc(keyway,.166,.024,dark)
 mesh(key,new T.CylinderGeometry(.065,.13,.36,20),dark,0,-.132,.067).scale.z=.3
 lock.position.y=-.14;lock.rotation.z=-.1
 // A family of turned wooden figurines, with individual grain and brass collars.
 function person(x,y,z,size,m,lean){
  const g=group(pieces[3],x,y,z);g.rotation.z=lean;g.scale.setScalar(size)
  const curve=new T.SplineCurve([[0,0],[.65,0],[.735,.12],[.72,.92],[.655,1.48],[.54,1.88],[.28,2.1],[.02,2.12]].map(v=>new T.Vector2(...v)))
  mesh(g,new T.LatheGeometry(curve.getPoints(56),72),m)
  ball(g,.556,m,0,2.67,0)
  for(const [h,r,t] of [[2.084,.3,.047],[.16,.736,.023],[.25,.739,.011],[.34,.742,.008]]){
   ring(g,r,t,gold,0,h).rotation.x=pi/2
  }
 }
 person(-1.14,-1.6,0,1.09,olive,-.142)
 person(1.13,-1.6,0,1.01,ivory,.14)
 person(0,-1.66,1.02,.68,sage,-.035)
 pieces[3].position.y=-.12
 let yaw=0,pitch=0,dx=0,dy=0,drag=null,spin=0
 const motion=()=>enabled&&!reduced.matches
 function render(){
  if(broken)return
  const t=clock
  rig.rotation.set(.135+pitch+.09*sin(t*.71),yaw+.34*sin(t*.65+.46)+spin,.05*sin(t*.82),'YXZ')
  rig.position.y=.085*sin(t*1.13)
  pair.rotation.z=.34+.22*sin(t*.6)
  seconds.rotation.z=-2.8-Math.floor(t)*pi/30
  const open=(1-cos(t*1.26))*.5
  pivot.position.y=.27+Math.min(1,open*2.7)*.4
  pivot.rotation.y=-.6*Math.max(0,(open-.4)/.6)
  renderer.render(world,camera)
 }
 function frame(now){
  if(now-last>30){
   const dt=Math.min(.06,(now-last)/1000);last=now
   if(!drag)clock+=dt
   yaw+=(dx-yaw)*.12;pitch+=(dy-pitch)*.12;spin*=.82
   render()
  }
  raf=requestAnimationFrame(frame)
 }
 function sync(){
  cancelAnimationFrame(raf);last=0
  if(enabled&&shown&&!document.hidden&&!broken)raf=requestAnimationFrame(frame)
  const label=enabled?'Приостановить движение':'Включить движение'
  pause.setAttribute('aria-label',label);pause.title=label
  pause.querySelector('path').setAttribute('d',enabled?'M8 5V19 M16 5V19':'M6 4L19 12 6 20Z')
  render()
 }
 function change(i){
  index=i
  if(broken){still(i);return}
  pieces.forEach((g,n)=>g.visible=n===i)
  dx=dy=yaw=pitch=clock=0;spin=motion()?-.91:0
  canvas.setAttribute('aria-label',names[i]);render()
 }
 function resize(){
  const width=Math.min(1100,Math.round(canvas.clientWidth*Math.max(1.45,devicePixelRatio)))
  renderer.setSize(width,Math.round(width*.8),false);render()
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0)return
  drag={x:e.clientX,y:e.clientY,a:yaw,b:pitch}
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(drag){
   dx=drag.a+(e.clientX-drag.x)*5/canvas.clientWidth
   dy=Math.max(-.95,Math.min(.95,drag.b+(e.clientY-drag.y)*3/canvas.clientHeight))
   yaw=dx;pitch=dy;render()
  }else if(motion()&&e.pointerType==='mouse'){
   const r=canvas.getBoundingClientRect()
   dx=(e.clientX-r.left)/r.width-.5;dy=.54*((e.clientY-r.top)/r.height-.5)
  }
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null}
 canvas.onpointerleave=()=>{if(!drag&&motion())dx=dy=0}
 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return
  e.preventDefault()
  if(e.key==='Home')dx=dy=0
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')dx+=e.key==='ArrowLeft'?-.3:.3
  else dy=Math.max(-1,Math.min(1,dy+(e.key==='ArrowUp'?-.2:.2)))
  yaw=dx;pitch=dy;render()
 }
 pause.onclick=()=>{enabled=!enabled;sync()}
 reduced.addEventListener('change',()=>{enabled=!reduced.matches;sync()})
 new ResizeObserver(resize).observe(canvas)
 new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;sync()}).observe(canvas)
 document.addEventListener('visibilitychange',sync)
 change(0);resize();sync()
 return {change}
})()

;
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger)
 const media=gsap.matchMedia()
 media.add('(prefers-reduced-motion: no-preference)',()=>{
  const intro=gsap.timeline({defaults:{duration:.95,ease:'power3.out'}})
  intro.from('h1>span,h1 em',{yPercent:16,opacity:.35,stagger:.13,clearProps:'transform,opacity'},0)
   .from('.portraitFrame',{clipPath:'inset(0 0 0 12% round 12vw 0 0 0)',duration:1.1,clearProps:'clipPath'},0)
   .from('.signature path',{strokeDashoffset:1,duration:1.22,ease:'power2.inOut'},.31)
   .from('article p,.introActions',{y:15,opacity:.55,stagger:.09,clearProps:'transform,opacity'},.18)
  gsap.fromTo('.portraitFrame img',{scale:1.001},{scale:1.065,transformOrigin:'58% 25%',ease:'none',scrollTrigger:{trigger:'#intro',start:'top top',end:'bottom top',scrub:.6}})
  gsap.fromTo('.readline',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}})
  gsap.to('.still img',{scale:1.13,transformOrigin:'55% 60%',ease:'none',scrollTrigger:{trigger:'.still',start:'top bottom',end:'bottom top',scrub:.7}})
  const groups=['.sceneCopy h2,.choicesBar','#approach h2,.approachPane>p','.diagram','#topics details','.bio>h2,.bio>.lead,.credentials','.audiences>div','.storyHeading h2,.example>p','.formats>div','.steps>li','#faq details','#contact h2,#booking']
  groups.forEach(selector=>{
   const targets=many(selector)
   gsap.from(targets,{scrollTrigger:{trigger:targets[0],start:'clamp(top 93%)',once:true},y:selector==='.orb'?18:22,opacity:.45,duration:.85,ease:'power3.out',stagger:.095,clearProps:'transform,opacity'})
  })
  for(const node of many('.wave')){
   gsap.fromTo(node,{yPercent:-7},{yPercent:6,ease:'none',scrollTrigger:{trigger:'#reviews',start:'top bottom',end:'bottom top',scrub:.6}})
  }
  gsap.fromTo('.steps',{ '--lineFill':0},{'--lineFill':1,ease:'none',scrollTrigger:{trigger:'.steps',start:'top 78%',end:'bottom 68%',scrub:.4}})
  let timer
  const observer=new ResizeObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>ScrollTrigger.refresh(),140)})
  observer.observe($('main'))
  return ()=>{clearTimeout(timer);observer.disconnect()}
 })
}

updateLinks()
