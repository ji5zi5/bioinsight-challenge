const $=s=>document.getElementById(s),all=s=>[...document.querySelectorAll(s)],put=(s,v)=>$(s).textContent=v,reduce=matchMedia('(prefers-reduced-motion:reduce)'),clamp=x=>Math.max(0,Math.min(1,x))


const A=D.Rhe,B=D.Pli,ce=x=>x[1]=='Cephalopoda',a=new Set(A.map(x=>x[0])),b=new Set(B.map(x=>x[0]))
const cv=$('current'),ctx=cv.getContext('2d'),layer=[]
// Each path corresponds to a named genus. The middle of the diagram compares endpoints only.
const traces=[],buffer=document.createElement('canvas')
function prepare(){
 const d=Math.min(devicePixelRatio,2),w=cv.width=cv.clientWidth*d,h=cv.height=cv.clientHeight*d
 layer.length=0;buffer.width=w;buffer.height=h
 const rank=arr=>new Map([...arr].sort((x,y)=>Number(ce(y))-Number(ce(x))||x[0].localeCompare(y[0])).map((v,i)=>[v[0],i/arr.length]))
 const L=rank(A),R=rank(B);traces.length=0
 for(let n=0;n<6;n++){
 let surface=document.createElement('canvas');surface.width=w;surface.height=h;layer.push(surface)
 let g=surface.getContext('2d'),side=n%3,hot=n>2
 g.strokeStyle=side==1?'#ffd599':side==0?'#d5cec1':'#b3ced2'
 g.lineWidth=d*.68;g.globalAlpha=.6
 let arr=(side==2?B:A).filter(x=>ce(x)==hot&&(side==1?b.has(x[0]):side==0?!b.has(x[0]):!a.has(x[0])))
 arr.forEach(([name],i)=>{
 const p=L.get(name),q=R.get(name),t=(i+.5)/arr.length,r=.5+.5*Math.sin(i*88.77)
 let left=side==2?.57+.22*r+.06*Math.sin(14*t):0,right=side==0?.42-.22*r+.06*Math.sin(14*t):1
 let y=h*(.24+.72*(p??t)),z=h*(.24+.72*(q??t)),mid=h*(.54+.16*(t-.5)+.018*Math.cos(30*t))
 let path=new Path2D()
 if(side==0){path.moveTo(0,y);path.bezierCurveTo(w*.14,y,w*right*.63,mid+h*(t-.5)*.85,w*right,h*(.14+.86*t))}
 else if(side==2){path.moveTo(w*left,h*(.14+.86*t));path.bezierCurveTo(w*(left+.1),mid+h*(t-.5)*.85,w*.86,z,w,z)}
 else{path.moveTo(0,y);path.bezierCurveTo(.25*w,y,.29*w,mid-.13*h,.5*w,mid);path.bezierCurveTo(.71*w,mid+.13*h,.75*w,z,w,z)}
 g.stroke(path);traces.push({name,path,p,q,side,hot})
 })
 }
}
const frames=[['811','대멸종 직전의 바다','가까운 종을 묶어 ‘속’이라 부릅니다. 선 하나가 한 속입니다. 트라이아스기 말의 811속 중 쥐라기 세 번째 구간에도 등장하는 이름은 몇 개일까요?'],['245','두 목록을 잇는 이름들','트라이아스기 마지막 구간과 쥐라기 세 번째 구간에 모두 등장하는 속은 245개입니다. 나머지 566속은 왼쪽에만 기록돼 있습니다.'],['801','거의 같은 수, 다른 구성','쥐라기 세 번째 구간에는 801속이 기록됐습니다. 멸종 직전과 10속 차이지만 양쪽 목록에 모두 있는 속은 세 속 중 한 속도 되지 않습니다.'],['556','새로 보이는 이름들','빛나는 선은 멸종 직전 목록에 없던 속입니다. 이들이 어디에서 살고 어떻게 움직이며 무엇을 먹었는지에 따라 같은 생활 방식을 가진 속끼리 묶었습니다.']]
let step=-1,last=-2,queued=false
function paint(){
 queued=false

 let book=$('book'),y=book.getBoundingClientRect().top,h=$('pin').offsetHeight,f=clamp(-y/(3.1*h)),intro=clamp(1-y/h)
 if(!reduce.matches){
 $('shell').style.transform='translateY(-46%) rotate('+intro*37+'deg) scale('+(1+.34*intro)+')'
 $('book').style.clipPath=intro>=1?'none':'ellipse('+(72+intro*72)+'% '+(100+intro*30)+'svh at 50% 100svh)'
 }
 if(f==last)return
 last=f
 let s=f<.22?0:f<.53?1:f<.81?2:3
 if(s!=step){
 step=s;let [num,title,text]=frames[s]
 $('count').innerHTML=num+'<sub>속</sub>';put('question',title);put('explain',text)
 all('.track button').forEach((b,i)=>b.setAttribute('aria-pressed',s==i))
 if(!reduce.matches)$('words').animate([{transform:'translateY(15px)'},{transform:'none'}],{duration:350})
 }
 $('meter').style.transform='scaleX('+f+')'
 if(reduce.matches)f=[.15,.48,.75,1][s]
 const w=cv.width,H=cv.height,hot=clamp((f-.76)*6),extend=clamp((f-.04)/.42),join=clamp((f-.48)/.26)
 ctx.clearRect(0,0,w,H)
 for(const i of [0,2,1,3,5,4]){
 let type=i%3,left=type==2?1-.6*join:0,right=type==1?.17+.83*extend:type==0?.18+.35*clamp(f*6):1
 ctx.save();ctx.beginPath();ctx.rect(w*left,0,w*(right-left),H);ctx.clip()
 if(right<1||left>0){
 const brush=ctx.createLinearGradient(0,0,w,0)
 brush.addColorStop(left,left>0?'#0000':'#000')
 brush.addColorStop(Math.min(right,left+.09),'#000')
 brush.addColorStop(Math.max(left,right-.09),'#000')
 brush.addColorStop(right,right<1?'#0000':'#000')
 ctx.fillStyle=brush
 }
 ctx.globalAlpha=(type==2?.56+.44*hot:(1-.82*hot)*(type==1?1:1-.44*clamp((f-.15)*8)))
 if((right<1||left>0)&&right>left){
 const mask=buffer.getContext('2d')
 mask.clearRect(0,0,w,H);mask.drawImage(layer[i],0,0)
 mask.globalCompositeOperation='destination-in'
 mask.fillStyle=ctx.fillStyle;mask.fillRect(0,0,w,H)
 mask.globalCompositeOperation='source-over';ctx.drawImage(buffer,0,0)
 }else ctx.drawImage(layer[i],0,0)
 ctx.restore()
 }
 $('rightLabel').style.opacity=join
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(paint)}}
addEventListener('scroll',schedule,{passive:true})
function resize(){prepare();last=-2;schedule()}
addEventListener('resize',resize);resize()
all('.track button').forEach((x,i)=>x.onclick=()=>scrollTo(0,$('book').offsetTop+(3.1*$('pin').offsetHeight)*[.1,.43,.73,.98][i]))
const events=['페름기 말','트라이아스기 말','백악기 말'],ids=['PT','TJ','KP'],stages=['Cha Ind Ole Ani','Rhe Het Sin Pli','Maa Dan Sel Tha'].map(s=>s.split(' ').map(k=>D[k])),ages=['251.9 Ma','201.4 Ma','66 Ma'],names=['Changhsingian Induan Olenekian Anisian','Rhaetian Hettangian Sinemurian Pliensbachian','Maastrichtian Danian Selandian Thanetian']
function sim(x,y){let m=new Map;for(let [arr,z] of [[x,1],[y,-1]])for(let v of arr)m.set(v[3],(m.get(v[3])||0)+z/arr.length);return Math.round(100-50*[...m.values()].reduce((s,x)=>s+Math.abs(x),0))}
$('overview').innerHTML=stages.map(([x,,,y],i)=>'<article><h3>'+events[i]+'</h3>'+[Math.round(y.length/x.length*100),sim(x,y)].map((v,j)=>'<label>'+(j?'구성 유사도':'직전 대비 속 수')+'<span><i style="width:'+v/1.2+'%"></i></span><strong>'+v+'%</strong></label>').join('')+'</article>').join('')
let e=1,omit=false,k=3
const txt=(x,y,t,size=19,color='#25221c',anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'">'+t+'</text>'
const sign=v=>v>0?'+'+v:v
function curve(p){return p.reduce((r,[x,y],i)=>i?r+' L'+x+' '+y:'M'+x+' '+y,'')}
function draw(){
 const arr=stages[e],n=arr.map(x=>x.length),t=arr.map(x=>x.filter(ce).length),rest=n.map((v,i)=>v-t[i]),v=omit?rest:n,max=Math.max(...n)
 all('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i==e))
 put('ex',omit?'전체로 복귀':'두족류 제외');put('key',omit?'실선　두족류 제외 · 점선　전체':'실선　전체 · 색 면　두족류')
 let points=a=>a.map((z,i)=>[56+i*169,290-235*z/max]),p=points(v)
 let svg='<path fill="#e44420" opacity="'+(omit?.04:.23)+'" d="'+curve([...points(n),...points(rest).reverse()])+'Z"/>'
 svg+='<path fill="none" stroke="#6b6356" stroke-width="2" stroke-dasharray="6 6" d="'+curve(points(omit?n:rest))+'"/><path fill="none" stroke="#cf3919" stroke-width="4" d="'+curve(p)+'"/>'
 p.forEach(([x,y],i)=>svg+='<circle fill="#c93616" cx="'+x+'" cy="'+y+'" r="'+(i==k?10:5)+'"/>'+txt(x,y-21,v[i],28)+txt(x,335,names[e].split(' ')[i],17))
 $('chart').innerHTML=svg
 $('chart').setAttribute('aria-label',v.join(' → ')+'속')
 if(!reduce.matches)$('chart').animate([{opacity:.4,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:400})
 put('age',ages[e]+'　/　'+names[e].split(' ')[k])
 put('eraTitle',k?'직전 대비 '+(100*v[k]/v[0]).toFixed(1)+'%':'대멸종 직전')
 put('tally',v[k]+'속　·　구성 유사도 '+sim(...[0,k].map(i=>arr[i].filter(x=>!omit||!ce(x))))+'%')
 put('detail','두족류 '+t[k]+'속 ('+sign(t[k]-t[0])+'), 나머지 '+rest[k]+'속 ('+sign(rest[k]-rest[0])+'). '+['마지막 관찰 구간까지 세라타이트목은 43속에서 199속으로 늘었습니다.','세라타이트목은 40속에서 0속으로, 암모나이트목은 11속에서 189속으로 바뀌었습니다. 직전 11속 중 직접 기록은 2속뿐입니다.','두족류는 마지막 구간에 12속만 남았습니다. 그중 11속은 앵무조개목입니다.'][e])
 put('cause',['시베리아 트랩 화산활동 뒤 수온이 오르고 해저의 산소 농도가 떨어졌습니다.','중앙대서양 마그마 지대의 화산활동과 산성화가 이어졌습니다. 굴 화석을 통해 복원한 최소 0.29의 pH 하락은 주 멸종 이후의 기록입니다.','칙술루브 충돌로 햇빛이 줄면서 해양 광합성이 약해지고 먹이망이 흔들렸습니다.'][e])
 all('.four button').forEach((x,i)=>x.setAttribute('aria-pressed',i==k))
}
function bind(selector,fn){all(selector+' button').forEach((x,i)=>x.onclick=()=>fn(i))}

document.querySelector('.four').innerHTML=['직전','이후 1','이후 2','이후 3'].map(v=>'<button>'+v+'</button>').join('')
bind('.four',i=>{k=i;draw()})
bind('.tabs',i=>{e=i;k=3;draw()})
$('ex').onclick=()=>{omit=!omit;draw()};draw()
let pathSvg=''
for(let j of [-30,0,30])pathSvg+='<path stroke="#ffffff47" d="M110 '+(188-j*3.7)+'h770"/>'+txt(98,195-j*3.7,sign(j)+'%p',22,'#ccc','end')
study.paths.forEach((v,i)=>{let color=i==0?'#fff':i==1?'#ff704d':'#b5aca160'
pathSvg+='<path pathLength="1" fill="none" stroke="'+color+'" stroke-width="'+(i<2?4:1.4)+'" d="'+curve(v.map((x,j)=>[110+j*255,188-(x-v[0])*3.7]))+'"/>'})
;['직전','이후 1','이후 2','이후 3'].forEach((t,i)=>pathSvg+=txt(110+i*255,356,t,24,'#eee'))
$('paths').innerHTML=pathSvg+txt(880,98,'포식자',22,'#ff704d')+txt(871,314,'여과섭식자',22,'#fff')
let within=false
const losses=[[.0821,.1222,.0629],[.0002,.0003,.0358]]
$('scores').innerHTML=events.map((x,i)=>'<article><div>'+x+'<small>'+['골격 광물','탄산염 부담','서식 위치'][i]+'</small></div><div><strong>'+['0.734','0.706','0.664'][i]+'</strong><small>ROC-AUC</small></div><div><small></small><i></i></div></article>').join('')
function shuffle(){
 all('#scores i').forEach((x,i)=>{let v=losses[+within][i];x.style.width=v/.13*100+'%';x.previousSibling.textContent='−'+v.toFixed(4)})
 put('shuffle',within?'전체에서 다시 섞기　↗':'같은 강 안에서만 섞기　↗')
 put('verdict',within?'페름기와 트라이아스기의 하락 폭은 거의 사라집니다. 같은 강 안에서 값이 달라질 수 있는 기록이 각각 184/763건, 87/757건뿐입니다. ':'각 사건에서 예측력에 가장 큰 영향을 준 형질을 전체 검증 자료에서 섞었다. 붉은 선이 길수록 예측력이 크게 떨어졌다.')
}
$('shuffle').onclick=()=>{within=!within;shuffle()};shuffle()
let loc=1,matched=false
function map(){
 const {regions,test}=study[ids[loc]],quota=regions.filter(x=>x[2])
 all('#places button').forEach((b,i)=>b.setAttribute('aria-pressed',i==loc))
 let svg=''
 for(let i=0;i<72;i++)svg+='<rect x="'+(i%12*48+12)+'" y="'+(Math.floor(i/12)*48+12)+'" width="46" height="46" fill="#ccc7b9"/>'
 regions.forEach(([lon,lat,q,...n])=>{
 let x=36+(lon+180)*1.6,y=36+(60-lat)*1.6
 svg+='<circle cx="'+x+'" cy="'+y+'" fill="'+(q?'#c23615':'#59564d')+'"><title>'+lon+'°, '+lat+'° / '+n.join(' → ')+' / 할당 '+q+'</title></circle>'})
 $('atlas').innerHTML=svg+txt(15,318,'180°W',15,'#222','start')+txt(300,318,'0°',15)+txt(585,318,'180°E',15,'#222','end')
 updateGrid()
 $('range').innerHTML='<h3>두족류 속 수 증감　·　직전 → 이후 3</h3>'+test.map(([lo,v,hi],i)=>'<article>'+(i?'지역·채집 수 통일　500회':'기록 수 통일　1,000회')+'<aside><i style="left:'+(lo+80)/2.4+'%;width:'+(hi-lo)/2.4+'%"></i><b style="left:calc('+(v+80)/2.4+'% - 6px)"></b></aside>중앙값 '+sign(v)+'속　('+sign(+lo.toFixed(1))+' ~ '+sign(+hi.toFixed(1))+')</article>').join('')+'<p class="caption">세로선은 변화 없음, 가로선은 반복값 가운데 95%입니다. 두족류의 증감 방향은 두 검사에서 유지됐습니다. </p>'
}
function updateGrid(){
 let r=study[ids[loc]].regions
 all('#atlas circle').forEach((c,i)=>{let q=r[i][2],n=matched?q:Math.max(...r[i].slice(3));c.style.r=(n?2+Math.log10(n+1)*5:0)+'px'})
 put('match',matched?'전체 채집 지역 보기　↗':'네 구간의 채집 수 맞추기　↗')
 put('gridnote','당시 위도와 경도를 30°씩 나눴습니다. 위쪽은 북극, 아래쪽은 남극입니다. '+(matched?'공통 '+r.filter(x=>x[2]).length+'칸에서 구간당 '+r.reduce((s,v)=>s+v[2],0)+'개 채집 단위를 뽑았습니다.':'총 '+r.length+'칸 중 붉은 칸만 네 구간에 모두 기록이 있습니다.')+' 원의 반지름은 '+(matched?'배정한 채집 수':'네 구간 중 최대 채집 수')+'의 로그에 따라 커집니다.')
}
bind('#places',i=>{loc=i;map()});$('match').onclick=()=>{matched=!matched;updateGrid()};map()
let openRates=false,filter=false
function rates(){
$('rates').innerHTML=[['암모나이트목',79,78],['앵무조개목',14,4]].map(([t,n,d])=>'<div>'+t+'　'+n+'속<br><strong>'+(openRates?(100*d/n).toFixed(1)+'%':'?')+'</strong><br>'+(openRates?'<i></i>'.repeat(d)+'<i class="pass"></i>'.repeat(n-d)+'<br>멸종 '+d+'속　경계 생존 '+(n-d)+'속':'<i class="pass"></i>'.repeat(n))+'</div>').join('')
$('reason').hidden=!openRates;put('show',openRates?'관찰값 숨기기　↑':'실제 멸종률 보기　↘')}
$('show').onclick=()=>{openRates=!openRates;rates()};rates()
function audit(){let n=['Maa','Tha'].map(k=>D[k].filter(x=>x[1]=='Gastropoda'&&(!filter||x[2])).length)
put('amount',n.join(' → '));put('label',filter?'직접 출현 기록 · 복족류 속 수':'전체 자료 · 복족류 속 수');put('filter',filter?'전체 자료 보기　↑':'해당 구간 출현 기록만 보기　↘');put('outcome',filter?'12속 감소했다. PBDB에서 따로 집계한 복족류도 393속에서 376속으로 줄었다.':'앞뒤 구간의 기록으로 존재를 추정한 속까지 포함하면 64속 증가했다.')}
$('filter').onclick=()=>{filter=!filter;audit()};audit()


const lens=document.createElement('output')
$('thread').append(lens)
function inspect(ev){
 const box=cv.getBoundingClientRect(),u=(ev.clientX-box.left)/box.width,v=((ev.clientY-box.top)/box.height-.24)/.72
 last=-2;paint()
 if(v<0||v>1||u>.5&&step<2||u>.15&&u<.85){lens.hidden=true;return}
 let side=u<.5?'p':'q',pick=null,best=2
 for(const line of traces){
 let diff=Math.abs(line[side]-v)
 if(diff<best){best=diff;pick=line}
 }
 if(!pick)return
 ctx.lineWidth=2.3*cv.width/box.width;ctx.strokeStyle='#fff';ctx.save();ctx.beginPath();ctx.rect(0,0,step===0?cv.width*.17:cv.width,cv.height);ctx.clip();ctx.stroke(pick.path);ctx.restore()
 lens.hidden=false;lens.textContent=pick.name+'　·　'+['직전만','두 시기 공통','마지막만'][pick.side]+(pick.hot?'　/　두족류':'')
}
cv.addEventListener('pointermove',inspect)
cv.addEventListener('click',inspect)
cv.addEventListener('pointerleave',()=>{lens.hidden=true;last=-2;schedule()})
addEventListener('scroll',()=>{if(!lens.hidden){lens.hidden=true;last=-2}},{passive:true})
lens.hidden=true
