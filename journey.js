;(()=>{
const book=$('book'),pin=$('pin'),sea=$('seascape'),sky=$('skyline'),g=sky.getContext('2d'),story=$('narrative'),timeline=$('timeline'),relic=$('relic')
book.insertAdjacentHTML('afterbegin','<span id="comparison"></span>')
const {sin,cos,PI}=Math,TAU=2*PI,red='#ff623a',white='#f8e9cd',blue='#79c4ce'
const mix=(a,b,t)=>a+(b-a)*t,ease=v=>(v=clamp(v),v*v*(3-2*v))
const captions=[
[.36,'트라이아스기 말  /  이후 세 구간','속 수는 늘고 <br>구성은 멀어졌다','멸종 직전의 811속을 기준으로 보면 속 수는 60%에서 99%로 늘었습니다. 같은 기간 생활 방식별 비율이 멸종 직전과 겹치는 정도는 84%에서 78%로 낮아졌습니다.'],
[1.54,'해양동물의 다양성  /  세 번째 구간','회복의 두 기준','위쪽 선은 멸종 직전 대비 속 수, 아래쪽 선은 생활 방식별 구성 유사도입니다. 페름기 말 이후 속 수는 직전을 넘어섰지만 구성 유사도는 세 사건 중 가장 낮았습니다.'],
[3.24,'페름기 말  /  약 2억 5,190만 년 전','811속에서 <br>887속으로','전체 속 수가 늘어나는 동안 바닷속 어디에서 어떤 동물들이 다양해졌는지, 서식 위치와 이동·섭식 방식이 같은 기능군을 따라갑니다.'],
[4.02,'페름기 말  /  수층','물속을 헤엄치는 <br>포식자들','빠르게 헤엄치며 사냥하는 동물은 멸종 직전 98속이었습니다. 이후 두 번째 구간에는 333속으로 늘어 전체의 52%를 차지했습니다.'],
[4.99,'페름기 말  /  해저','바닥에 붙어 <br>먹이를 거르는 동물들','같은 기간 해저에 붙어 물속 입자를 걸러 먹는 동물은 392속에서 104속으로 줄었습니다. 화산 활동에 따른 고온과 산소 부족이 정착할 수 있는 해저를 줄였을 가능성이 있습니다.'],
[5.91,'AI  /  기능군의 변화 경로 85개','한 경로가 <br>84개와 갈라졌다','멸종 직전과 비교해 전체 속에서 차지하는 비율이 비슷하게 변한 집단을 묶었습니다. 두 군집으로 나누자 페름기 말 유영 포식자만 따로 묶였습니다.'],
[6.98,'페름기 말  /  부착 여과섭식자','같은 방식으로 <br>먹이를 얻은 218속','세 번째 구간에 이르러 부착 여과섭식자는 218속으로 늘었습니다. 그중 멸종 직전에도 같은 생활 방식을 가진 속은 두 시기를 잇는 42속입니다.'],
[8.05,'페름기 말  /  부착 여과섭식자의 구성','완족동물은 줄고 <br>이매패류는 늘었다','이매패류가 차지하는 비중은 11.5%에서 32.1%로 늘었습니다. 같은 생활 방식은 이어졌지만 이 집단의 전체 속 수는 멸종 직전의 55.6%에 머물렀습니다.'],
[9.13,'유영 포식자  /  두족류의 비중','수층에서 늘어난 <br>두족류','페름기 말 이후 두 번째 구간에는 유영 포식자 333속 중 298속이 두족류였습니다. 트라이아스기 말 이후 세 번째 구간에는 유영 포식자 228속이 모두 두족류였습니다.'],
[10.12,'트라이아스기 말  /  전체 해양동물','811속과 801속 <br>그 안의 두족류','붉은 부분은 암모나이트가 속한 두족류입니다. 71속에서 228속으로 늘어난 이들을 양쪽에서 빼면 다른 생물군의 변화가 드러납니다.'],
[10.82,'트라이아스기 말  /  두족류 제외','10속 차이가 <br>167속 차이로','다른 생물군은 740속에서 573속으로 줄었습니다. 속 수가 늘어난 분류군들의 증가량 196속 중 두족류가 157속을 차지했습니다.'],
[11.77,'두족류  /  직전과 세 번째 구간','두 번은 늘고 <br>한 번은 줄었다','페름기 말과 트라이아스기 말 이후 두족류는 각각 156속과 157속 늘었습니다. 백악기 말 이후에는 93속 줄었습니다.'],
[12.74,'두족류  /  멸종 경계 생존율','경계를 넘은 속은 <br>모두 25% 미만','세 사건 모두 멸종 직전 두족류 가운데 다음 구간에도 기록된 속은 25% 미만이었습니다. 큰 차이는 그 이후에 나타났습니다.'],
[13.77,'두족류  /  세 구간의 다양화','비슷한 증가량, <br>서로 다른 계통','페름기 말 이후에는 세라타이트목이, 트라이아스기 말 이후에는 암모나이트목이 다양해졌습니다. 백악기 말 이후 마지막 구간에 남은 두족류 12속 중 11속은 앵무조개목이었습니다.'],
[14.29,'AI  /  과 단위 교차 검증','생존을 예측한 <br>일곱 가지 형질','멸종 경계를 넘은 속을 일곱 형질로 구별해 봤습니다. 3,047건의 기록을 사건별로 나누고 같은 과끼리 묶어 다섯 조를 만들었습니다. 네 조로 학습하고 한 조로 검증했습니다.'],
[15.39,'AI  /  백악기 말','선 하나가 <br>한 속의 예측이다','가운데 눈금은 모델의 멸종 점수입니다. 위로 갈수록 높습니다. 오른쪽에서는 실제 멸종과 생존이 갈립니다. 양 끝을 짚어 각 속의 점수와 실제 기록을 비교해 보세요.'],
[16.55,'AI  /  세 사건 비교','백악기 말에 <br>가장 많이 엇갈렸다','멸종한 속에 높은 점수를 줄수록 구분 성능인 AUC가 높아집니다. 무작위면 0.5, 완벽하면 1입니다. 백악기 말의 AUC는 0.664로 세 사건 중 가장 낮았습니다.'],
[17.65,'AI  /  형질별 중요도','어떤 단서를 빼면 <br>예측이 흔들릴까?','검증 자료에서 한 번에 한 형질만 무작위로 섞었습니다. 성능이 가장 크게 떨어진 형질은 페름기 말 골격 광물, 트라이아스기 말 탄산염 부담, 백악기 말 서식 위치였습니다.'],
[18.76,'AI  /  같은 강 안에서 다시 검증','형질을 본 걸까, <br>분류군을 본 걸까?','같은 강 안에서만 형질을 섞자 앞선 두 사건에서 성능 하락이 거의 사라졌습니다. 같은 강에서는 골격과 생리 특성이 비슷해 바꿀 수 있는 값이 적었습니다.'],
[19.86,'백악기 말  /  네 번째 검증 조','두 속의 기록을 <br>나란히 놓았다','네 번째 검증 조에서 에우트레포케라스와 키치니테스를 골랐습니다. 둘은 모두 물속을 빠르게 헤엄치는 포식자였고, 나머지 네 형질도 같았습니다.'],
[20.9,'AI  /  결정 트리 160개','두 속의 경로가 <br>매번 일치했다','결정 트리는 형질을 차례로 확인해 점수를 매깁니다. 두 속은 160개 트리 각각에서 같은 갈림길을 거쳤습니다. 트리를 바꿔 흰 선이 따라가는 형질의 순서와 점수를 비교해 보세요.'],
[21.94,'AI  /  두 속의 멸종 점수','같은 점수, <br>엇갈린 생존','두 속의 평균 점수는 0.937로 멸종 판정 기준인 0.5를 넘었습니다. 화석 기록에서 키치니테스는 사라졌고 에우트레포케라스는 살아남았습니다.'],
[22.98,'화석 기록  /  일곱 형질 일치','93속으로 <br>비교를 넓히면','일곱 형질이 모두 일치하는 암모나이트목 79속과 앵무조개목 14속을 골랐습니다. 붉은 선은 멸종한 속, 푸른 선은 살아남은 속입니다.'],
[23.88,'화석 기록  /  형질이 일치하는 두 집단','멸종률 격차 <br>70.2%p','암모나이트목은 79속 중 78속, 앵무조개목은 14속 중 4속이 사라졌습니다. 두 집단은 알에서 갓 깨어났을 때부터 몸집이 달랐습니다.'],
[25.04,'가설 1  /  부화 크기와 먹이','누가 굶주림을 <br>더 오래 견뎠을까?','소행성 충돌로 햇빛이 줄면서 해양 먹이망이 흔들렸습니다. 일부 암모나이트류 화석에는 플랑크톤을 먹은 흔적이 있습니다. 부화할 때 몸집이 더 크고 에너지 소모가 적은 앵무조개류가 먹이 부족을 더 오래 견뎠을까요?'],
[26.17,'가설 2  /  지리적 분포','살아남을 곳이 <br>더 많았을까?','넓게 분포한 계통은 충격이 덜한 해역에서 살아남았을 가능성도 있습니다. 화석이 직접 발견된 속만 남겨도 두 집단의 멸종률은 98.7%와 40%로 갈립니다.'],
[27.3,'화석 기록 검증  /  183,290건','발굴이 집중된 <br>지역들','발굴이 집중된 지역을 찾기 위해 트라이아스기 말 전후 네 구간의 채집 기록을 지도에 옮겼습니다. 빛나는 점 하나가 채집 단위 하나입니다.'],
[28.72,'지역 편향 검증  /  30° × 30°','같은 지역에서 <br>같은 수만큼','네 구간에 모두 화석이 있는 곳만 남겼습니다. 각 칸에서 가장 적게 채집한 시기를 기준으로 나머지 세 시기에도 같은 수의 표본을 뽑았습니다.'],
[29.52,'공간 표본 추출  /  500회','지역을 맞춰도 <br>결과는 유지됐다','트라이아스기 말에는 공통 12칸에서 구간당 299개씩 뽑았습니다. 세 사건에서 각각 500회 반복해도 두족류는 두 번 늘고 한 번 줄었습니다. '],
[30.50,'트라이아스기 말  /  세 번째 구간','전체는 98.8% <br>두족류를 빼면 77.4%','화석 기록량과 채집 지역을 조정해도 두족류의 증감 방향은 같았습니다. 전체 자료에서 두족류의 증가는 다른 생물군의 감소를 대부분 상쇄했습니다.'],
[31.57,'After Extinction','생활 방식은 이어지고 <br>바다의 구성은 달라졌다','해저에서는 완족동물이 줄며 이매패류의 비중이 커졌고, 수층에서는 시대마다 다른 두족류가 유영 포식자의 자리를 이어 갔습니다. 전체 속 수가 회복돼도 모든 집단이 함께 회복되지는 않았습니다.']
]
const sortByClass=arr=>[...arr].sort((x,y)=>Number(ce(y))-Number(ce(x))||x[0].localeCompare(y[0]))
const pairs=stages.map(a=>[sortByClass(a[0]),sortByClass(a[3])])
const cells=new Map(study.TJ.regions.map(([lon,lat,q])=>[lon+','+lat,q]))
const points=locations.map(([x,y,k])=>{
 const lon=(Math.floor((180+x)/30)*30-180),lat=Math.floor((90+y)/30)*30-90
 return [x*PI/180,y*PI/180,lon+15,lat+15,cells.get(lon+','+lat),k]
})
let W,H,d,X,Y,R,small,u,clock=0,active=-1,frame=0,visible=true
const at=(a,b)=>ease((u-a)/(b-a))
function size(){
 W=pin.clientWidth;H=pin.offsetHeight;small=W<=H;d=Math.min(2,devicePixelRatio)
 sky.width=Math.round(W*d);sky.height=Math.round(H*d)
 X=W*(small?.5:.7);Y=H*(small?.293:.475);R=Math.min(W*(small?.424:.25),H*(small?.197:.35))
}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function line(x,y,x2,y2,c,w=1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
function text(s,x,y,c=white,n=1,anchor='center'){
 g.fillStyle=c;g.textAlign=anchor;g.font=(n>1.38?'500 ':'540 ')+(Math.max(small?12:14,R*.072)*n)+(n>1.38?'px OceanSerif,Georgia,serif':'px OceanSans,"Noto Sans KR",sans-serif');g.fillText(s,x,y)
}
function glow(x,y,r,c){const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2)}
function spiral(x,y,r,t,strength){
 g.save();g.globalAlpha=strength
 for(let j=0;j<46;j++){
 g.beginPath()
 for(let k=0;k<=130;k++){
 const a=k*.135,rho=r*Math.exp((a-17.55)*.16)*(1+j*.005),theta=a+t+.12*j/46
 g.lineTo(x+rho*cos(theta),y+rho*sin(theta))
 }
 g.lineWidth=.6;g.strokeStyle=j%4?'#ff63354d':'#ffe5be9c';g.stroke()
 }
 g.restore()
}
function intro(){
 const t=at(-1,-.04),rect=$('thread').getBoundingClientRect(),top=rect.top-pin.getBoundingClientRect().top,x=mix(W*.72,W*.17,t),y=mix(H*.51,top+rect.height*.62,t),r=Math.min(W,H)*mix(.34,.105,t)
 const opacity=at(-1,-.52)*(1-at(-.05,.23))
 if(!opacity)return
 g.globalAlpha=opacity
 spiral(x,y,r,t*5,opacity)
 for(let j=0;j<160;j++){
 let v=j/160,a=v*TAU*2+t*5
 g.beginPath();g.moveTo(x+cos(a)*r*v,y+sin(a)*r*v)
 g.bezierCurveTo(x+r*1.6,y-r,x+r*1.1,y+sin(j)*r,W*.05,top+rect.height*(.24+.72*v))
 g.lineWidth=.6;g.strokeStyle='#ff71364d';g.stroke()
 }
 g.globalAlpha=1
}
// All diagram coordinates use the same canvas origin and radius as the ocean.
function labelAt(str,x,y,c=white,n=1,align='center'){
 text(str,X+x*R,Y+y*R,c,n,align)
}
function recovery(){
 if(u>=3.98)return
 const enter=at(.02,.72),split=at(1.38,2.19),fade=1-at(3.22,3.95)
 const box=cv.getBoundingClientRect()
 const profile=study.TJ.profile.slice(1)
 const ratio=(e,j)=>j?study[e].profile[3][1]:study[e].profile[3][0]/study[e].profile[0][0]*100
 for(let i=0;i<3;i++){
  for(let j=0;j<2;j++){
   const val=j?profile[i][1]:profile[i][0]/811*100
   const color=j?red:white
   const point=k=>[X+R*mix((i-1)*.79,-.95+ratio(ids[i],j)/60*k,split),Y+R*mix((80-val)/34,(i-1)*.69+.19*j,split)]
   const [x,y]=point(1)
   const [x0,y0]=point(0)
   g.globalAlpha=fade*(1-split)*enter
   if(i<2){
    const next=j?profile[i+1][1]:profile[i+1][0]/811*100
    line(x,y,x+R*.79*(1-split),Y+R*(80-next)/34,color,2)
   }
   g.globalAlpha=fade*enter
   for(let k=0;k<64;k++){
    const a=k/64,p=ease((enter-a*.12)/.88)
    const fx=mix(box.right,box.left,a*.43),fy=box.top+box.height*(.28+.63*((i+j*3+a)/6))
    const r=(1-p)*R*.35
    const px=mix(fx,mix(x0,x,a),p),py=mix(fy,y,p)+r*sin(12*a)
    line(px,py,mix(fx-18,x,p),mix(fy,y,p),color,.6)
   }
   g.globalAlpha=fade*enter
   dot(x,y,R*.014+1,color)
   const show=split>.5?ratio(ids[i],j):val
   g.globalAlpha*=Math.abs(1-2*split)
   text(show.toFixed(1)+'%',x+(split>.5?R*.06:0),y+R*(split>.5?.03:(i===2?!j:j)?.18:-.11),color,.96,split>.5?'left':'center')
  }
  g.globalAlpha=fade*enter*(1-split)
  labelAt('이후 '+(i+1),(i-1)*.79,.92)
  g.globalAlpha=fade*split
  labelAt(events[i],-.95,(i-1)*.69-.115,white,.91,'left')
 }
 g.globalAlpha=fade*enter
 labelAt('직전 대비 속 수',-.52,-1.07)
 labelAt('구성 유사도',.53,-1.07,red)
 g.globalAlpha=1
}
const sortedFeeders=study.feeders.map(rows=>rows.slice().sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0])))
const feederIndex=sortedFeeders.map(rows=>new Map(rows.map(([name],i)=>[name,i])))
const ribbons=sortedFeeders.flatMap((rows,j)=>rows.flatMap(([name,group],i)=>{
 const other=feederIndex[1-j].get(name)
 if(j&&other!==undefined)return []
 return [{group,i:j?undefined:i,k:j?i:other}]
}))
function feeders(){
 if(u<6.58||u>=9.43)return
 const enter=at(6.58,7.37),sort=at(7.8,8.54),pull=at(8.95,9.43)
 const shade=[white,blue,'#ad9779']
 const offsets=[[0,262,307],[0,104,174]],sizes=[[262,45,85],[104,70,44]]
 const rank=(j,m,t)=>mix((m/sortedFeeders[j].length-.5)*1.42,(t-1)*.61+((m-offsets[j][t])/sizes[j][t]-.5)*.36,sort)
 const edge=.89
 g.save()
 g.translate(X,Y);g.scale(R,R)
 for(const {group:t,i,k} of ribbons){
  const connected=i!==undefined&&k!==undefined
  const seed=i??k,theta=seed*.87
  const py=(v,j)=>mix(.76*sin(theta),rank(j,v,t),enter)*(1-pull)
  const y=i===undefined?py(k,1):py(i,0),z=k===undefined?y:py(k,1)
  const x=edge*enter*(1-pull),end=(.12+.26*(.5+.5*cos(theta)))*enter
  const wave=(.06+.085*cos(seed*.168+clock*.37))*(1-sort*.62)
  g.globalAlpha=enter*(1-pull)*(connected?.91:.36+sort*.21)
  g.lineWidth=(connected?1.32:.85)/R
  g.strokeStyle=sort>.15?shade[t]:connected?blue:white
  g.beginPath()
  const xa=i===undefined?end:-x,xb=k===undefined?-end:x
  g.moveTo(xa,y)
  g.bezierCurveTo(mix(xa,xb,.4),y+wave,mix(xa,xb,.6),z-wave,xb,z)
  g.stroke()
 }
 g.restore()
 g.globalAlpha=enter*(1-pull)
 labelAt('직전 392속',-.78,-.98);labelAt('이후 3  ·  218속',.73,-.98)
 g.globalAlpha*=1-sort
 labelAt('두 시기에 공통인 42속',0,1,blue)
 g.globalAlpha=enter*(1-pull)*sort
 ;['완족동물','이매패류','그 외'].forEach((name,i)=>{
  const y=(i-1)*.61
  glow(X,Y+y*R,R*.49,'#100f0eff')
  labelAt(name,0,y-.05,shade[i],1.02)
  labelAt(sizes[0][i]+' → '+sizes[1][i]+'속',0,y+.1,shade[i],1)
 })
 g.globalAlpha=1
}
function school(){
 if(u<8.94||u>10.36)return
 const show=at(8.94,9.56),close=at(9.82,10.36)
 for(let j=0;j<2;j++){
 const [n,ceph]=j?[228,228]:[333,298]
 const cx=j?.54:-.54
 for(let k=0;k<n;k++){
 const rad=.44*Math.sqrt(k/n),theta=k*2.39996+clock*.085
 let a=ease((show*1.5-k/n*.5))
 let x=mix(.05*cos(theta),cx+cos(theta)*rad,a),y=mix((k/n-.5)*.6,sin(theta)*rad,a)
 x=mix(x,.48+(k%17-8)*.027,close);y=mix(y,-.79+Math.floor(k/17)*.026,close)
 g.globalAlpha=show*(1-close)
 dot(X+x*R,Y+y*R,Math.max(1.4,R*.016),k<ceph?red:white)
 }
 g.globalAlpha=show*(1-close)
 labelAt(j?'트라이아스기 말':'페름기 말',cx,-.76)
 labelAt(j?'이후 3':'이후 2',cx,-.61,white,.91)
 labelAt(ceph+' / '+n+'속',cx,.69,red,1.08)
 }
 labelAt('두족류',-.35,1,red);labelAt('다른 유영 포식자',.38,1)
 g.globalAlpha=1
}
function survivors(){
 if(u<12.42||u>=14.79)return
 const v=at(12.42,13.05),later=at(13.49,14.12),exit=at(14.09,14.79)
 for(let j=0;j<3;j++){
 const n=stages[j].map(arr=>arr.filter(ce).length),m=study[ids[j]].cross
 const y=(j-1)*.69
 g.globalAlpha=v*(1-exit)
 labelAt(events[j],-.97,y-.16,white,1,'left')
 if(later<.5)labelAt(m+' / '+n[0]+'속  ·  '+(100*m/n[0]).toFixed(1)+'%',1,y-.16,blue,.98,'right')
 else labelAt(['세라타이트목 199속','암모나이트목 189속','앵무조개목 11속'][j],1,y-.16,red,.96,'right')
 const vals=[m,...n.slice(1)]
 for(let k=0;k<n[0];k++){
 const a=k/n[0],p=mix((j-1)*.78,-.97+1.94*a,v)
 let tx=mix(p,-.97+.32*(k%5),later)
 let ty=mix(.35,y+.07+(k%2)*.063,v)
 g.globalAlpha=v*(1-later)*(1-exit)
 dot(X+tx*R,Y+ty*R,R*.016,k<m?blue:'#756d61')
 }
 g.globalAlpha=v*later*(1-exit)
 vals.forEach((value,k)=>{
 let x=-.96+k*.616
 let end=y+.2-.235*value/315
 if(k<3)line(X+x*R,Y+end*R,X+(x+.616)*R,Y+(y+.2-.235*vals[k+1]/315)*R,white,1.6)
 dot(X+x*R,Y+end*R,R*.019,k?red:blue)
 labelAt(String(value),x,end-.062,k?white:blue,.96)
 if(j===2)labelAt(k?'이후 '+k:'경계 생존',x,1.095,k?white:blue,.89)
 })
 }
 g.globalAlpha=v*(1-exit)*(1-later)
 labelAt('경계 생존',-.4,1.12,blue);labelAt('멸종',.43,1.12,'#c3b7a8')
 g.globalAlpha=1
}

function columns(){
 const fold=at(0,.76),lift=at(1.15,1.85)*(1-at(2.05,2.38)),wide=at(2.3,2.76),focus=0,fade=1-at(2.92,3.54)
 const box=cv.getBoundingClientRect(),base=Y+R*.53,step=R*1.34/mix(mix(811,1649,wide),887,focus)
 for(const e of [0,2,1]){
 const side=at(2.65,2.92),alpha=fade*(e===0?side:(e===1?1:side)*(1-at(3.04,3.26)))
 if(alpha<=0)continue
 let center=X+(e-1)*R*.78*(1-focus)
 for(let j=0;j<2;j++){
 const arr=pairs[e][j],hotCount=arr.filter(ce).length,off=j?1:-1
 const x=center+off*R*mix(.48,.151,wide*(1-focus)),bw=R*mix(.5,.19,wide*(1-focus))
 let high=base-(arr.length-lift*hotCount)*step
 for(let m=0;m<arr.length;m++){
 const fromX=box.left+box.width*j,fromY=box.top+box.height*(.24+.72*m/arr.length)
 let hot=m<hotCount,r=e===1?ease(clamp(fold*1.2-.2*m/arr.length)):1
 let y=base-(arr.length-m)*step-(hot?lift*R*.41:0)
 let start=mix(fromX,x+off*bw*.5,r),end=mix(fromX-off*box.width*.16,x-off*bw*.5,r)
 let z=mix(fromY,y,r)
 g.globalAlpha=at(0,.65)*alpha*(hot?1-lift:.72)*(.35+.65*r)
 g.beginPath();g.moveTo(start,z);g.quadraticCurveTo((start+end)*.5,z-R*sin(r*PI)*(.1+.45*m/arr.length),end,z);g.lineWidth=Math.max(.63,step+.12);g.strokeStyle=hot?red:white;g.stroke()
 }
 g.globalAlpha=alpha*at(.7,.81)
 if(lift<.2||lift>.88)text(lift>.88?arr.length-hotCount:arr.length,x,high-10,white,small?.96:1.16)
 if((wide<.25||focus>.88)&&e!==2)text(j?'마지막':'직전',x,base+24)
 }
 g.globalAlpha=at(.6,.78)*alpha
 text(events[e],center,base+R*.39,white,small?.9:1)
 if(wide>.85&&focus<.25)text(['+156','+157','−93'][e],center,base+R*.57,red,1.05)
 if(e===1&&wide>.96&&focus<.05)text('직전  /  마지막     ·     붉은색은 두족류',X,Y-R,white,.96)
 }
 g.globalAlpha=1
}
function ocean(){
 const bright=at(3.42,4.1)*(1-at(5.55,6.42))
 sea.style.opacity=bright
 if(!bright)return
 const depth=at(4.55,5.36)
 for(let i=1;i<=260;i++){
 let x=W*((i*.618+clock*.004*(i%5))%1),y=H*(1-((i*.3812+clock*.016*(1+i%3))%1))
 g.globalAlpha=bright*(.22+.17*sin(i+clock*2))
 dot(x+10*sin(i+clock),y,.55+i%4*.34,white)
 }
 g.globalAlpha=bright
 // Position the inspection ring in the same crop as the illustration.
 const imageHeight=small?.67*H:Math.max(H,W*827/1902),imageWidth=imageHeight*1902/827
 let x=(W-imageWidth)*(small?.86:.78)+imageWidth*mix(.82,.85,depth)
 let y=(small?0:(H-imageHeight)*.5)+imageHeight*mix(.25,.76,depth)
 g.save()
 g.globalCompositeOperation='lighter'
 for(let m=0;m<9;m++){
 const start=x+R*(m-4)*.19
 const beam=g.createLinearGradient(start,0,start-R*.6,H*.8)
 beam.addColorStop(0,'#ffca7924');beam.addColorStop(1,'#ffca7900')
 g.fillStyle=beam;g.beginPath();g.moveTo(start,0)
 g.lineTo(start-R*(.7+.12*sin(clock*.49+m)),H*.83);g.lineTo(start-R*(.4+.12*sin(clock*.49+m)),H*.83);g.fill()
 }
 g.restore()
 // A distant school crossing the lit water, separate from the measured series.
 for(let j=0;j<18;j++){
 const phase=(.89+sin(j*15)*.11-clock*.028+1000)%1
 const px=W*phase,py=H*((small?.34:.48)+.05*cos(j*35)+.016*sin(clock*1.6+j*.53))
 g.save();g.translate(px,py);g.rotate(.08*cos(clock+j));g.scale(R*.003,R*.003)
 g.globalAlpha=bright*.55*ease((phase-.35)*6)*ease((1-phase)*10)
 g.fillStyle='#bc915f';g.beginPath();g.moveTo(-14,0);g.quadraticCurveTo(-6,-6,7,-.6)
 const flick=sin(clock*6+j)*1.5
 g.lineTo(13,-4+flick);g.lineTo(12,4+flick);g.lineTo(7,.6);g.quadraticCurveTo(-6,5,-14,0);g.fill();g.restore()
 }
 glow(x,y,R*.55,'#ff8f3740')
 for(let j=0;j<3;j++){
 g.beginPath();g.arc(x,y,R*(.26+j*.044),clock*.2+j,clock*.2+j+4.8);g.strokeStyle='#fff6cf99';g.lineWidth=.8;g.stroke()
 }
 g.globalAlpha=1
}
function streams(){
 const a=at(5.63,6.27)*(1-at(6.55,7.12)),roll=at(6.55,7.21)
 if(a<=0)return
 for(let j=84;j>=0;j--){
 let v=study.paths[j],c=j===1?red:j===0?white:'#e7ceb941'
 g.globalAlpha=a
 g.strokeStyle=c;g.lineWidth=j<2?3:.87;g.beginPath()
 for(let k=0;k<=120;k++){
 let t=k/120,i=Math.min(2,Math.floor(t*3)),q=mix(v[i],v[i+1],t*3-i)
 let x=R*(2*t-1),y=-(q-v[0])*R/52
 let theta=TAU*t+j*.14,r=R*cos(j*.093)
 g.lineTo(X+mix(x,r*cos(theta),roll),Y+mix(mix(j===1?-.54*R:.62*R,y,at(5.42,6.2)),r*sin(theta),roll))
 }
 g.stroke()
 if(j<2){
 g.globalAlpha=a*a*(1-at(6.68,6.98))
 text(j?'유영 포식자':'해저 부착 여과섭식자',X,Y+(j?-.95:.91)*R,c)
 text(j?'12.1 → 50.1 → 52.0 → 30.9%':'48.3 → 18.2 → 16.2 → 24.6%',X,Y+(j?-.8:1.04)*R,c)
 }
 }
 g.globalAlpha=1
}
function globe(){
 const show=at(6.93,7.42)*(1-at(9.98,10.47))
 if(!show)return
 let flat=at(7.97,8.96),filter=at(8.98,9.83),turn=(u-7.78)*2.95-.88+sin(clock*.2)*.21,wind=at(9.89,10.46)
 function project(lon,lat){
 let v=lon+turn,c=cos(lat),z=c*cos(v)
 return [X+mix(R*c*sin(v),R*1.1*lon/PI,flat),Y-mix(R*sin(lat),R*1.1*lat/PI,flat),z]
 }
 g.globalAlpha=show*(1-flat)
 glow(X,Y,1.36*R,'#ff482bba')
 g.beginPath();g.arc(X,Y,R,0,TAU);let shade=g.createRadialGradient(X-R*.31,Y+R*.14,R*.16,X,Y,R)
 shade.addColorStop(0,'#0c0b0a');shade.addColorStop(.88,'#2c1915');shade.addColorStop(1,'#863220')
 g.fillStyle=shade;g.fill();g.strokeStyle='#ff9471';g.lineWidth=1.5;g.stroke()
 g.globalAlpha=show*(1-wind)
 for(let i=0;i<20;i++){
 g.beginPath()
 for(let j=0;j<=120;j++){
 let [x,y,z]=i<13?project(PI*(i/6-1),PI*(j/120-.5)):project(PI*(j/60-1),PI*((i-13)/6-.5))
 if(z<0&&flat<.15)g.moveTo(x,y);else g.lineTo(x,y)
 }
 g.strokeStyle='#ffc4a05c';g.lineWidth=.85;g.stroke()
 }
 g.globalCompositeOperation='lighter'
 for(let i=0;i<points.length;i++){
 let [lon,lat,cx,cy,q,k]=points[i],[x,y,z]=project(lon,lat)
 const theta=i*.016,r=R*Math.exp((theta-121)*.027)
 let tx=X+R*1.1*cx/180,ty=Y-R*1.1*cy/180
 let toCell=q?filter:0
 g.globalAlpha=show*mix(z<0?.045:.65,.45,flat)*(q?1:1-filter)
 dot(mix(mix(x,tx,toCell),X+cos(theta)*r,wind),mix(mix(y,ty,toCell),Y+sin(theta)*r,wind),small?1.25:2,red)
 }
 g.globalCompositeOperation='source-over'
 if(filter>.2){
 g.globalAlpha=show*filter*(1-wind)
 study.TJ.regions.forEach(([x,y,q])=>{
 if(!q)return
 let a=X+R*1.1*(x+15)/180,b=Y-R*1.1*(y+15)/180
 dot(a,b,Math.min(R*.076,3+Math.sqrt(q)*1.25),red)
 })
 text('공통 지역 12칸  /  전체 '+study.TJ.regions.length+'칸',X,Y-R*.79,white)
 text('구간마다 299개 채집 단위',X,Y+R*.84,white)
 }
 g.globalAlpha=1
}
const treePicker=document.createElement('label')
treePicker.id='pickTree'
treePicker.innerHTML='<span>트리 선택</span><input aria-label="결정 트리 선택" type="range" min="1" max="160" value="17"><output>17 / 160</output>'
story.append(treePicker)
let selectedTree=16
treePicker.oninput=ev=>{
 selectedTree=Number(ev.target.value)-1
 treePicker.lastChild.textContent=(selectedTree+1)+' / 160'
 request()
}
const traitNames=['서식 위치','이동','섭식','산소 운반','번식','골격 광물','탄산염 부담']
const shortNames=['서식','이동','섭식','산소','번식','광물','탄산염']
const sortedTrees=forest.paths.map(([score,path],i)=>({score,path,i})).sort((a,b)=>b.score-a.score)
const dataFlow=ids.map(id=>{
 const grouped=study[id].pred.slice().sort((a,b)=>a[2]-b[2]||b[0]-a[0])
 const sizes=[0,0,0,0,0],sides=[0,0]
 grouped.forEach(([s,y,f])=>{sizes[f]++;sides[y]++})
 const pos=sizes.map(()=>0),rank=[0,0]
 return grouped.map(([score,y,f,name],i)=>({
  score,y,f,name,start:(f-2)*.36+.263*(pos[f]++/sizes[f]-.5),
  finish:(y?-.42:.42)+.64*(rank[y]++/sides[y]-.5),i
 }))
})
const focusPair=dataFlow[2].filter(row=>forest.names.includes(row.name))
let focus=focusPair.find(row=>row.y===0)
function pickRecord(ev){
 if(u<15.39||u>16.36)return
 let x=(ev.clientX-X)/R,y=(ev.clientY-Y)/R
 if(Math.abs(x)>1.13||Math.abs(y)>.86)return
 const key=x<-.34?r=>r.start:x>.34?r=>r.finish:r=>(1-2*r.score)*.77
 focus=dataFlow[2].reduce((best,row)=>Math.abs(key(best)-y)<=Math.abs(key(row)-y)?best:row,focus)
 request()
}
pin.addEventListener('pointerdown',pickRecord)
pin.addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse')pickRecord(ev)})
const memo=document.createElement('canvas')
let memoKey=''
function experiment(){
 if(u<10.23||u>=19.28)return
 const zoom=at(12,12.88),perm=at(13.24,14.01),within=at(14.39,15.13),isolate=at(15.31,16.18)
 const merge=at(16.37,17.03),average=at(17.77,18.19),spread=at(18.58,19.27)
 const reach=at(11.11,11.66),grow=at(10.25,10.8)
 const px=(n)=>X+n*R,py=(n)=>Y+n*R
 const cap=(s,x,y,c=white,scale=1,align='center')=>text(s,px(x),py(y),c,scale,align)
 const opacity=t=>{g.globalAlpha=clamp(t)}
 const bead=(x,y,r,c)=>dot(px(x),py(y),r,c)
 const stroke=(x,y,x1,y1,c,w)=>line(px(x),py(y),px(x1),py(y1),c,w)
 const arc=(x1,y1,x2,y2,c,w,mid=.5)=>{
  const m=mix(x1,x2,mid)
  g.beginPath();g.moveTo(px(x1),py(y1));g.bezierCurveTo(px(m),py(y1),px(m),py(y2),px(x2),py(y2))
  g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 const curve=(a,b,t)=>mix(a,b,(3-2*t)*t*t)
 const grey='#a89880'
 g.save()
 if(perm<1){
  const highlighted=Math.min(4,Math.floor(clamp((u-10.34)/.93)*5))
  // Cache the strands between scroll events. Travelling highlights are drawn separately.
  const key=[W,H,d,u].join('/')
  if(key!==memoKey){
   memoKey=key;memo.width=sky.width;memo.height=sky.height
   const m=memo.getContext('2d')
   m.scale(d,d)
   for(let j=0;j<3;j++){
    if(j!==2&&zoom===0)continue
    const offset=(j-1)*.648*zoom,scale=mix(1,.237,zoom)
    const alpha=(j===2?1:zoom)*(1-perm)
    m.save();m.globalCompositeOperation='lighter'
    for(const row of dataFlow[j]){
     const {score,y,start,finish,f,i}=row
     const act=f===highlighted && !zoom
     const color=y?'#ff5526':'#50d8fb'
     const h=scale*(1-perm)
     const mid=offset+(1-2*score)*.77*h
     const origin=offset+start*h
     const dest=offset+finish*h
     const forward=clamp((reach-f*.111)*2.12)
     const x0=mix(-.14,-1,grow),x1=mix(-.56,0,forward),x2=mix(-.56,1,forward)
     const yy=mix(origin,mid,forward),end=mix(origin,dest,forward)
     m.strokeStyle=forward>.4?color:act?'#ffbe77':'#99a5ab'
     m.lineWidth=small?.66:.92
     m.globalAlpha=alpha*grow*(act&&reach<.88?.29:.102)*(j===2?1:1.4)
     m.beginPath()
     m.moveTo(px(x0),py(origin))
     m.bezierCurveTo(px(mix(x0,x1,.48)),py(origin),px(mix(x0,x1,.64)),py(yy),px(x1),py(yy))
     m.bezierCurveTo(px(mix(x1,x2,.36)),py(yy),px(mix(x1,x2,.5)),py(end),px(x2),py(end))
     m.stroke()
    }
    m.restore()
   }
  }
  const trace=at(11.37,11.66)*(1-at(12.06,12.48))
  opacity(1-.74*trace);g.drawImage(memo,0,0,W,H)
  if(trace>0){
   const {score,y,start,finish,name,f}=focus
   const mid=(1-2*score)*.77,c=y?red:blue
   const cy=.648*zoom,scale=mix(1,.237,zoom)
   g.save()
   opacity(trace);g.shadowBlur=9;g.shadowColor=c
   g.beginPath();g.moveTo(px(-1),py(cy+start*scale))
   g.bezierCurveTo(px(-.52),py(cy+start*scale),px(-.36),py(cy+mid*scale),X,py(cy+mid*scale))
   g.bezierCurveTo(px(.36),py(cy+mid*scale),px(.5),py(cy+finish*scale),px(1),py(cy+finish*scale))
   g.strokeStyle=c;g.lineWidth=2;g.stroke()
   for(const [xx,yy] of [[-1,start],[0,mid],[1,finish]])bead(xx,cy+yy*scale,3.8,white)
   g.restore()
   opacity(trace*(1-ease(zoom*2)))
   cap(name+'   /   '+(f+1)+'조   /   '+score.toFixed(3)+'   →   '+(y?'멸종':'생존'),0,1.07,c,1.02)
  }
  if(reach<.45){
   opacity(grow*(1-at(11.09,11.24)))
   for(let f=0;f<5;f++){
    const y=(f-2)*.36
    if(f===highlighted)continue
    for(let k=0;k<37;k++){
     g.globalAlpha=grow*(1-at(11.09,11.24))*.21
     arc(-.56,y+(k-18)*.007,.12,0,white,.7,.4+k*.004)
    }
   }
   opacity(grow*(1-at(11.09,11.24)))
   glow(px(.12),Y,R*.21,'#ffad4955')
   bead(.12,0,4,white);cap('학습',.12,.17,white,.95)
  }
  if(zoom<1){
   opacity((1-ease(zoom*2))*grow)
   for(let f=0;f<5;f++){
    let y=(f-2)*.36
    cap(String(f+1),-1.078,y+.03,highlighted===f?white:grey,.91)
    if(reach<.65&&highlighted===f){
     opacity((1-ease(zoom*2))*grow*(1-at(11.14,11.31)))
     cap('검증 '+dataFlow[2].filter(x=>x.f===f).length+'속',.65,y+.03,white,1.1)
     opacity((1-ease(zoom*2))*grow)
    }
   }
   cap(reach<.32?'다섯 조':'검증 조',-.94,-.975)
   cap(reach<.32?'네 조로 학습':'멸종 점수',0,-.975)
   cap(reach<.32?'한 조로 검증':'실제 기록',.89,-.975)
   if(reach>.26){
    opacity((1-ease(zoom*2))*at(11.1,11.61))
    stroke(0,-.78,0,.78,'#ffdbaa84',1)
    cap('1',0,-.815,white,.94);cap('0',0,.88,white,.94)
    cap('멸종',.94,-.8,red);cap('생존',.94,.865,blue)
   }
   if(reach<.45)cap('백악기 말  ·  1,527속',0,1,white)
   else if(trace<.1)cap('백악기 말   /   AUC  0.664',0,1.085,white,1.1)
  }
  // Each pulse follows a real out-of-fold prediction and its observed status.
  opacity(grow*(1-perm))
  for(let j=0;j<3;j++){
   if(j!==2&&zoom===0)continue
   const arr=dataFlow[j],offset=(j-1)*.648*zoom,scale=mix(1,.237,zoom)
   for(let k=0;k<48;k++){
    const row=arr[(k*137+39)%arr.length]
    let t=(clock*.21+k*.618)%1
    let x=2*t-1
    const {score,finish,start,y,f}=row
    const mid=(1-2*score)*.77
    if(reach<.25&&f===highlighted&&x<-.56){
     bead(x,start,1.6,white);continue
    }
    if((reach-f*.111)*2.12<1)continue
    const q=t<.5?t*2:2*t-1
    const m=q*(1-q)
    x=t<.5?-1+3*m*((1-q)*.48+q*.64)+q*q*q:3*m*((1-q)*.36+q*.5)+q*q*q
    let sy=t<.5?curve(start,mid,q):curve(mid,finish,q)
    opacity((1-perm)*(j===2?1:zoom)*(1-trace*.92))
    bead(x,offset+sy*scale*(1-perm),small?1.1:1.65,y?red:blue)
   }
  }
 }
 if(zoom>0&&isolate<1){
  const labels=ease(zoom*2-1)*(1-ease(isolate*2))
  const names=['골격 광물','탄산염 부담','서식 위치']
  for(let j=0;j<3;j++){
   const y=(j-1)*.648,base=losses[0][j],target=losses[1][j],v=mix(base,target,within)
   opacity(labels)
   const top=y-.22
   cap(events[j],-1,top,white,.98,'left')
   cap(perm<.5?'AUC  '+study[ids[j]].auc.toFixed(3):names[j],1,top,perm<.5?white:red,1,'right')
   if(!perm)continue
   const length=v*12.55
   opacity(perm*(1-isolate))
   stroke(-1,y,-1+base*12.55,y,'#635447',3)
   for(let k=0;k<46;k++){
    const offset=(k/45-.5)*.218
    const r=.5+.5*sin(k*43.3+j)
    const t=clamp(within*1.6-.6*r)
    const width=mix(base,target,t)*12.55
    const amplitude=mix(.11,.028,within)
    opacity(perm*(1-isolate)*(.2+r*.52))
    g.beginPath();g.moveTo(px(-1),py(y+offset))
    g.bezierCurveTo(px(-1+width*.46),py(y-offset*(1+r)),px(-1+width*.53),py(y+amplitude*sin(k*7.2+clock*.49)),px(-1+width),py(y+offset*.16))
    g.strokeStyle=red;g.lineWidth=1;g.stroke()
   }
   opacity(labels*perm)
   bead(-1+length,y,3,white)
   if(within<.04||within>.96)cap('−'+(within>.5?target:base).toFixed(4),1,y+.033,white,1,'right')
  }
  opacity(labels)
  cap(perm<.5?'검증 조    →    모델 점수    →    실제 기록':within>.5?'같은 강 안에서만 섞은 결과':'형질을 섞은 뒤 AUC 하락 폭',0,1.065,white,.95)
 }
 if(isolate>0){
  const strength=ease(isolate*2-1)
  const traitY=n=>(n-3)*.219
  const centers=[-.77,.77]
  if(merge<1){
   opacity(strength*(1-ease(merge*2)))
   for(let j=0;j<2;j++){
    const x=centers[j]
    cap(forest.names[j],x,-.89,white,small?.92:1.2)
    cap(j?'앵무조개목':'암모나이트목',x,-.75,grey,.88)
    for(let k=0;k<7;k++){
     const y=traitY(k),dir=j?1:-1
     for(let t=0;t<12;t++){
      opacity(strength*(1-merge)*.27)
      arc(x,.065+(t-6)*.014,dir*.307,y+(t-6)*.006,j?blue:red,.95,.3+.44*t/12)
     }
     opacity(strength*(1-ease(merge*2)));bead(dir*.307,y,2.1,j?blue:red)
    }
    spiral(px(x),py(.065),R*.174,clock*.05,strength*(1-merge))
   }
   opacity(strength*(1-ease(merge*2)));for(let j=0;j<7;j++)cap(traitNames[j],0,traitY(j)+.033,white,.95)
   cap('같은 검증 조  ·  같은 일곱 형질',0,1,white,1)
  }
  if(merge>0&&spread<1){
   const opacityTree=merge*(1-ease(spread*1.5))
   const sel=sortedTrees.findIndex(t=>t.i===selectedTree)
   const nodes=(path,n)=>{
    const coords=[[-.995,mix((n/159-.5)*1.22,-.06,average)]]
    path.forEach((field,l)=>{
     const f=(l+1)/(path.length+1)
     const x=mix(-.94,.79,f)
     const targetY=(1-sortedTrees[n].score*2)*.66
     coords.push([x,mix(traitY(field),mix((n/159-.5)*1.45,targetY,f),average)])
    })
    coords.push([mix(.89,.53,average),mix((n/159-.5)*1.44,(1-sortedTrees[n].score*2)*.66,average)])
    return coords
   }
   g.save();g.globalCompositeOperation='lighter'
   for(let n=0;n<160;n++){
    const tr=sortedTrees[n],p=nodes(tr.path,n)
    let chosen=n===sel
    opacity(opacityTree*(chosen?.87:.07+.12*average))
    for(let k=1;k<p.length;k++){
     arc(...p[k-1],...p[k],chosen?white:tr.score>=.5?red:blue,chosen?2.2:.85)
    }
    if(chosen){
     p.slice(1,-1).forEach(([x,y])=>{bead(x,y,4,white);glow(px(x),py(y),15,'#ff921480')})
    }
    if(n%3===0){
     let k=(clock*.22+n*.141)%1*(p.length-1),i=Math.floor(k),s=k-i
     let [x1,y1]=p[i],[x2,y2]=p[i+1]
     opacity(.89*opacityTree)
     bead(mix(x1,x2,s),curve(y1,y2,s),1.25,white)
    }
   }
   g.restore()
   const tr=forest.paths[selectedTree]
   if(average<.5){
    opacity(ease(merge*2-1)*(1-ease(average*2)))
    cap('트리 '+(selectedTree+1)+'    /    160',-.98,-.922,white,1,'left')
    cap('점수  '+tr[0].toFixed(3),.98,-.922,red,1.04,'right')
    const seq=tr[1].map(k=>shortNames[k])
    const rows=seq.length>6?[seq.slice(0,6),seq.slice(6)]:[seq]
    rows.forEach((r,i)=>cap(r.join(' → '),0,.91+i*.145,white,small?.86:1))
   }else{
    opacity(ease(average*2-1)*(1-ease(spread*2)))
    cap('160개 점수의 평균',0,-.91)
    cap(forest.score.toFixed(3),0,.14,white,small?3.2:4.1)
    for(let j=0;j<2;j++){
     const yy=.57+.29*j
     cap(forest.names[j],-1,yy,white,small?1:1.14,'left')
     cap('멸종',.02,yy,red)
     cap('→',.39,yy,grey)
     cap(forest.actual[j]?'멸종':'생존',.97,yy,forest.actual[j]?red:blue,1.12,'right')
    }
    cap('예측',.02,.368,grey,.84);cap('실제',.87,.368,grey,.84)
   }
  }
  if(spread>0){
   for(let j=0;j<2;j++){
    const direction=j?1:-1
    const N=study.paired[j].length
    for(let i=0;i<N;i++){
     const t=TAU*i/N-PI*.5
     const x=direction*.54+.315*cos(t),y=.315*sin(t)
     opacity(sin(spread*PI)*.76)
     arc(mix(-.82,x,spread),mix(.53+.29*j,y,spread),x,y,white,.89)
    }
   }
  }
 }
 g.restore()
}

function cohort(){
 if(u<10||u>=20)return
 const alpha=1-at(19.02,19.32)
 const pair=at(14.78,15.31)
 const truth=at(15.55,16.25),life=at(16.71,17.46),filter=at(17.89,18.64),end=at(19,19.91)
 const label=(s,x,y,c=white,n=1,align='center')=>text(s,X+x*R,Y+y*R,c,n,align)
 const fade=v=>{g.globalAlpha=alpha*clamp(v)}
 if(pair>0){
 const living=life*(1-filter)
 if(living>0){
 fade(ease(2*living-1))
 const scarcity=at(17.12,17.95)
 const light=g.createRadialGradient(X,Y-R*.22,0,X,Y-R*.22,R*1.27)
 light.addColorStop(0,'#74c4d832');light.addColorStop(1,'#11304200')
 g.fillStyle=light;g.fillRect(X-1.3*R,Y-1.52*R,R*2.6,R*2.6)
 for(let i=0;i<170;i++){
 const x=X+R*(sin(i*13.83)*.93+.04*sin(clock+i))
 const y=Y+R*((i*.618+clock*.042)%1*1.8-.9)
 fade(ease(2*living-1)*(.2+.65*(.5+.5*cos(clock*1.2+i)))*(i%5?1-scarcity:1))
 dot(x,y,i%4*.5+.7,blue)
 }
 }
 study.paired.forEach((rows,j)=>{
 const dir=j?1:-1,cx=X+R*dir*.54,cy=Y
 const n=rows.filter(r=>r[2]).length
 const dead=rows.filter(r=>r[1]).length
 let selected=filter>.6?n:rows.length
 const radius=R*(.315+.083*truth)
 rows.forEach(([name,extinct,records],k)=>{
 const theta=TAU*k/rows.length-PI/2
 const x=cx+radius*cos(theta),y=cy+radius*sin(theta)
 fade(ease(pair*2-1)*(records?1:1-filter)*(1-living))
 const color=truth>.02&&truth>=k/rows.length?(extinct?red:blue):white
 line(x,y,cx+(radius+R*.056)*cos(theta),cy+(radius+R*.056)*sin(theta),color,Math.max(2,R*.013))
 })
 fade(ease(pair*2-1))
 label(j?'앵무조개목':'암모나이트목',dir*.54,-.73,white,1.04)
 fade(ease(pair*2-1)*(1-ease(living*2)))
 text(truth>.84?(100*dead/selected).toFixed(1)+'%':rows.length+'속',cx,Y+R*.05,white,small?1.42:1.62)
 if(truth>.84)label(dead+' / '+selected+'속 멸종',dir*.54,.69,white,.96)
 if(living>0){
 fade(ease(2*living-1))
 const r=R*(j?.21:.077)
 glow(cx,cy,r*2.25,j?'#86dcfa66':'#ff693956')
 spiral(cx,cy,r,clock*.06,ease(2*living-1))
 if(!j)label('부화 직후의 상대적 크기',0,.56,white,1)
 }
 })
 fade(ease(pair*2-1))
 if(living>.52)label('부화 크기와 먹이 공급  [11, 12]',0,.99,white,.9)
 else if(truth<.5)label('한 가닥은 한 속',0,.99)
 else{
 label(filter>.6?'직접 출현 기록만':'전체 기록',0,.96,white,.95)
 label('멸종',-.61,.96,red,.95);label('생존',.61,.96,blue,.95)
 }
 }
 g.globalAlpha=1
}

// Carry the geometry across changes of scale without implying continuity of the samples.
function bridge(){
 const out=at(18.99,19.94)
 if(out<=0||out>=1)return
 const p=out
 g.save()
 g.globalAlpha=Math.pow(sin(PI*p),1.1)*.92
 for(let j=0;j<2;j++){
 const dir=j?1:-1
 g.beginPath()
 for(let k=0;k<=144;k++){
 const f=k/144,turn=TAU*f-PI*.5
 let x,y
 const arc=turn+sin(PI*p)*dir*1.1
 x=mix(dir*.54+.43*cos(turn),(j?.76:.93)*cos(arc),p)
 y=mix(.43*sin(turn),(j?.76:.93)*sin(arc),p)
 g.lineTo(X+x*R,Y+y*R)
 }
 g.strokeStyle=j?red:white;g.lineWidth=Math.max(1.5,R*.009);g.stroke()
 }
 g.restore()
}
function finale(){
 const unfold=at(19.04,19.73),out=at(20.28,21.12)
 relic.style.opacity=(.32+.35*out)*unfold
 if(!unfold)return
 spiral(X,Y,R*.81,2.28+out*.48,unfold*.58)
 for(let i=0;i<2;i++){
 let ratio=i?.774:.988,r=R*(i?.76:.93),a=unfold*Math.min(1,ratio)*TAU
 g.globalAlpha=unfold*(1-out)
 g.beginPath();g.arc(X,Y,r,-PI/2,-PI/2+a);g.strokeStyle=i?red:white;g.lineWidth=4;g.stroke();if(ratio>1&&unfold>.91){g.beginPath();g.arc(X,Y,r+8,-PI/2,-PI/2+TAU*(ratio-1)*ease((unfold-.91)/.09));g.stroke()}
 }
 g.globalAlpha=unfold*(1-out)
 glow(X,Y,R,'#100e0bf5')
 text('98.8%',X-R*.43,Y+R*.05,white,small?2:2.35);text('77.4%',X+R*.43,Y+R*.05,red,small?2:2.35)
 text('전체',X-R*.43,Y+R*.25,white,.96);text('두족류 제외',X+R*.43,Y+R*.25,white,.96)
 g.globalAlpha=1
}
const original=[pin.querySelector('.line'),$('words'),pin.querySelector('.track'),$('meter'),$('leftLabel')]
function update(){
 u=-book.getBoundingClientRect().top/H-3.1
 pin.style.cursor=u>=15.39&&u<=16.36?'crosshair':''
 pin.classList.toggle('experiment',u>=14.29&&u<23.88)
 treePicker.hidden=u<20.9||u>=21.94
 const progress=at(0,.29)
 pin.querySelector('.track').inert=u>.12
 timeline.inert=u<.27
 for(let el of original)el.style.opacity=1-progress
 $('rightLabel').style.visibility=u>.15?'hidden':''
 cv.style.opacity=1-at(.02,.55)
 $('film').style.pointerEvents=u>.15?'none':''
 timeline.style.opacity=progress
 timeline.style.pointerEvents=u>.3?'auto':'none'
 timeline.style.setProperty('--travel',clamp(u/32.7)*100+'%')
 const idx=captions.findLastIndex(row=>row[0]<=u)
 if(idx!==active){
 active=idx
 if(idx>=0&&!reduce.matches){
  story.getAnimations().forEach(a=>a.cancel())
  story.animate([{opacity:.64,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:230,easing:'ease-out'})
 }
 if(idx>=0){
 const [,k,title,copy]=captions[idx]
 story.children[0].textContent=k;story.children[1].innerHTML=title;story.children[2].textContent=copy
 }
 }
 if(idx>=0){
 story.style.opacity=1
 story.style.marginTop='0'
 }else story.style.opacity=0
 pin.classList.toggle('closing',idx===captions.length-1)
 sky.style.opacity=1
}
function draw(time){
 frame=0
 if(!visible)return
 update()
 clock=reduce.matches?0:time*.001
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H)
 if(u<.24){
 const hold=u;u+=3.1;intro();u=hold;g.globalAlpha=1
 sea.style.opacity=0;relic.style.opacity=0
 if(u<0)return
 }
 const t=u
 recovery()
 ocean()
 streams()
 feeders()
 school()
 if(t>=9.5&&t<13.05){u=t-9.5;columns();u=t}
 survivors()
 if(t>=14.23&&t<23.28){u=t-4;experiment()}
 if(t>=22.35&&t<27.36){u=t-8;cohort()}
 if(t>=26.96&&t<30.67){u=t-20.2;globe()}
 if(t>=30.18){u=t-11.2;bridge();finale()}else relic.style.opacity=0
 u=t
 if(!reduce.matches&&((u>3.42&&u<6.42)||(u>6.7&&u<10.36)||(u>14.24&&u<23.95)||(u>24.8&&u<29.2)))request()
}
function request(){if(!frame)frame=requestAnimationFrame(draw)}
function go(t){scrollTo(0,book.offsetTop+(3.1+t)*H)}
timeline.children[0].onclick=()=>go(active<=0?-.06:captions[active-1][0]+.48)
timeline.children[2].onclick=()=>active===captions.length-1?$('paper').scrollIntoView():go(captions[Math.max(0,active+1)][0]+.48)

addEventListener('scroll',request,{passive:true})
addEventListener('resize',()=>{size();request()})
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request()}).observe(pin)
size();request()
document.fonts.ready.then(request)
})()
