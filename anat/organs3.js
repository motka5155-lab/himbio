// Процедурные сцены: мужская и женская половые системы (схема в разрезе, как в учебнике) + анимации
import * as THREE from 'three';
import {mergeGeometries} from './vendor/BufferGeometryUtils.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,metalness:0,envMapIntensity:.3,transparent:true,side:THREE.DoubleSide,emissive:c,emissiveIntensity:.22,...o});
const prep=g=>{g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(!['position','normal'].includes(k))g.deleteAttribute(k);if(!g.attributes.normal)g.computeVertexNormals();return g;};
const merge=gs=>mergeGeometries(gs.map(prep));
function part(G,root,k,ru,col,geos,anchor,op){
  const geo=Array.isArray(geos)?merge(geos):prep(geos);geo.computeBoundingBox();geo.computeBoundingSphere();
  const m=new THREE.Mesh(geo,mat(col));root.add(m);
  const g={k,ru,sys:'repr',col,mesh:m,home:new THREE.Vector3(),proc:true,anchor,size:geo.boundingSphere.radius*2};if(op)g.op=op;m.userData=g;G[k]=g;return g;}
const ell=(c,r,seg=28)=>{const g=new THREE.SphereGeometry(1,seg,Math.round(seg*.7));g.scale(r[0],r[1],r[2]);g.translate(c[0],c[1],c[2]||0);return g;};
const tube=(pts,r,n=48,rs=10)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,rs);
const flat=(pts,z=0)=>{const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const g=new THREE.ShapeGeometry(sh,24);g.translate(0,0,z);return g;};
const smooth=(ctrl,n=80)=>{const c=new THREE.CatmullRomCurve3(ctrl.map(p=>V(p[0],p[1])),true);return c.getPoints(n).map(p=>[p.x,p.y]);};
// объёмный разрез: задняя половина тела вращения + плоская грань среза (видна толщина стенки)
const lathe=(pr,seg=56)=>new THREE.LatheGeometry(pr.map(([r,y])=>new THREE.Vector2(Math.max(r,.0005),y)),seg,Math.PI/2,Math.PI);
const band=(out,inn,z=0)=>{const g=[];for(const sx of [1,-1]){const sh=new THREE.Shape();out.forEach(([r,y],i)=>i?sh.lineTo(sx*r,y):sh.moveTo(sx*r,y));inn.slice().reverse().forEach(([r,y])=>sh.lineTo(sx*r,y));const geo=new THREE.ShapeGeometry(sh,12);geo.translate(0,0,z);g.push(geo);}return g;};
const halfEll=(c,r,seg=40)=>{const g=new THREE.SphereGeometry(1,seg,Math.round(seg*.7),Math.PI,Math.PI);g.scale(r[0],r[1],r[2]);g.translate(c[0],c[1],c[2]||0);return g;};
const ellFace=(c,r,k=1)=>{const g=new THREE.CircleGeometry(1,48);g.scale(r[0]*k,r[1]*k,1);g.translate(c[0],c[1],c[2]||0);return g;};
const ellRing=(c,r,k)=>{const g=new THREE.RingGeometry(k,1,48,1);g.scale(r[0],r[1],1);g.translate(c[0],c[1],c[2]||0);return g;};
const lumpy=(g,a=.012,f=9)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=Math.sin(x*f*7.1+y*3.3)*Math.sin(y*f*6.3+z*2.1)*Math.sin(z*f*5.7+x*1.7);const l=Math.hypot(x,y,z)||1;p.setXYZ(i,x+x/l*a*n,y+y/l*a*n,z+z/l*a*n);}g.computeVertexNormals();return g;};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function stepper(stages,onStage){let i=-1,u=0;return{
  start(){i=0;u=0;onStage&&onStage(0);},stop(){i=-1;},get on(){return i>=0;},
  tick(dt,fn){if(i<0)return;if(performance.now()>=(globalThis.HB_HOLD||0))u+=dt/stages[i];if(u>=1){u=0;i++;if(i>=stages.length){i=-1;fn(stages.length,1);onStage&&onStage(stages.length);return;}onStage&&onStage(i);}fn(i,ease(Math.min(u,1)));}};}

// ---------- МУЖСКАЯ (вид сбоку, разрез; вперёд — +x)
export function buildMale(G,O){
  const root=new THREE.Group();root.position.copy(O);
  part(G,root,'mpub','Лобковое сращение (кость)','#efe6d2',ell([.33,.18,-.05],[.07,.12,.08]),V(.37,.24,.06));
  part(G,root,'mblad','Мочевой пузырь','#e7b36a',[halfEll([.02,.38,0],[.26,.22,.18]),halfEll([.02,.38,0],[.22,.18,.14]),ellRing([.02,.38,0],[.26,.22],.85)],V(.05,.5,.01));
  part(G,root,'mves','Семенные пузырьки','#d9a3c8',[ell([-.24,.24,.04],[.06,.13,.05]),ell([-.21,.16,-.04],[.05,.1,.05])],V(-.27,.3,.06));
  part(G,root,'mpros','Предстательная железа','#c9779b',[lumpy(halfEll([.0,.06,0],[.1,.09,.09])),ellRing([.0,.06,0],[.1,.09],.22)],V(-.06,.04,.01));
  const ur=[[0,.17,0],[0,.06,0],[.04,-.06,0],[.16,-.13,0],[.34,-.17,0],[.52,-.2,0],[.66,-.22,0]];
  part(G,root,'murt','Мочеиспускательный канал','#f2d27a',tube(ur,.018),V(.45,-.19,.03));
  part(G,root,'mpen','Половой член (пещеристые тела)','#d98b7c',[tube(ur.slice(3),.075,40,16),ell([.68,-.22,0],[.06,.07,.08])],V(.58,-.13,.08),.38);
  part(G,root,'mscr','Мошонка','#d9a08d',ell([.24,-.46,0],[.17,.21,.15]),V(.36,-.6,.1),.25);
  part(G,root,'mtest','Семенник (яичко)','#efc7b0',[halfEll([.25,-.47,0],[.085,.125,.08]),ellRing([.25,-.47,0],[.085,.125],.9)],V(.31,-.4,.01));
  const tub=[];for(let k=0;k<7;k++){const pts=[];for(let j=0;j<24;j++){const a=j/23*Math.PI*5,y=-.38-k*.025;pts.push([.22+.04*Math.cos(a)+(k%2)*.012,y-.03*Math.sin(a*.5),.03*Math.sin(a)]);}tub.push(tube(pts,.006,60,5));}
  part(G,root,'mtub','Извитые семенные канальцы','#c2185b',tub,V(.25,-.5,.09));
  const epi=[[.2,-.33,-.02],[.15,-.36,-.06],[.13,-.45,-.07],[.14,-.55,-.06],[.17,-.6,-.03]];
  part(G,root,'mepi','Придаток семенника','#b5658a',tube(epi,.028,30,10),V(.12,-.48,-.03));
  const vas=[[.17,-.6,-.03],[.12,-.58,-.02],[.08,-.35,0],[.12,-.05,.02],[.2,.25,.05],[.05,.55,.06],[-.2,.48,.05],[-.22,.3,0],[-.12,.1,0],[0,.06,0]];
  part(G,root,'mvas','Семявыносящий проток','#7b3f8c',tube(vas,.014,90,8),V(.18,.12,.08));
  // анимация: сперматозоиды по пути
  const path=new THREE.CatmullRomCurve3([[.22,-.45,0],[.2,-.34,-.02],...epi.slice(1),...vas.slice(1),...ur.slice(1)].map(p=>V(...p)));
  const sperm=[];const sg=new THREE.SphereGeometry(.014,10,8);sg.scale(1.4,1,1);const sm=new THREE.MeshBasicMaterial({color:'#2f5bd3',toneMapped:false});
  for(let i=0;i<9;i++){const s=new THREE.Mesh(sg,sm);s.visible=false;root.add(s);sperm.push(s);}
  const fluid=new THREE.Mesh(new THREE.SphereGeometry(.05,14,10),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,toneMapped:false}));fluid.visible=false;root.add(fluid);
  // доли пути для каждого этапа: каналец → придаток → проток → железы → канал
  const SEG=[[0,.04],[.04,.2],[.2,.62],[.62,.72],[.72,1]];
  let onStage=null;const st=stepper([4,4,5,4,4],i=>onStage&&onStage(i));
  function update(dt){st.tick(dt,(i,e)=>{
    if(i>=SEG.length){sperm.forEach(s=>s.visible=false);fluid.visible=false;return;}
    const [a,b]=SEG[i],u=a+(b-a)*e;
    sperm.forEach((s,k)=>{const t=Math.max(0,Math.min(1,u-k*.012));s.visible=true;s.position.copy(path.getPointAt(t));});
    fluid.visible=i===3;if(i===3){fluid.position.copy(path.getPointAt(u));fluid.scale.setScalar(.6+e);}
    if(i===0){const pulse=.5+.5*Math.sin(performance.now()/160);G.mtub.mesh.material.emissiveIntensity=.2+.5*pulse;}else G.mtub.mesh.material.emissiveIntensity=.22;});}
  return {root,keys:['mpub','mblad','mves','mpros','murt','mpen','mscr','mtest','mtub','mepi','mvas'],update,fire(){st.start();},set onStage(f){onStage=f;}};}
export const MALE=[
 {t:'1. Сперматогенез — извитые семенные канальцы',x:'В стенке извитых канальцев семенника всё время идёт сперматогенез: размножение (митоз) → рост → созревание (мейоз). Из одной клетки получается 4 сперматозоида с набором n = 23.',w:'Мейоз — только в зоне созревания. Семенники вынесены в мошонку: там на 2–3 °C прохладнее, это нужно для сперматогенеза.'},
 {t:'2. Придаток семенника',x:'Сперматозоиды переходят в придаток — здесь они дозревают и становятся подвижными, здесь же хранятся.',w:'Образуются сперматозоиды в канальцах семенника, а подвижность получают в придатке.'},
 {t:'3. Семявыносящий проток',x:'По семявыносящему протоку сперматозоиды поднимаются в полость таза, огибают мочевой пузырь и подходят к предстательной железе.',w:'Семявыносящий проток проходит в паховом канале вместе с сосудами — это семенной канатик.'},
 {t:'4. Семенные пузырьки и простата',x:'Семенные пузырьки и предстательная железа добавляют жидкость с питательными веществами (фруктоза) — вместе со сперматозоидами это сперма.',w:'Предстательная железа — железа внешней секреции, а не эндокринная.'},
 {t:'5. Мочеиспускательный канал',x:'Через мочеиспускательный канал сперма выводится наружу. У мужчин этот канал общий для мочи и спермы.',w:'Гормон семенников — тестостерон, его выделяют клетки между канальцами (внутренняя секреция). Семенник — железа смешанной секреции.'},
 {t:'Готово',x:'Путь: извитые канальцы семенника → придаток → семявыносящий проток → (семенные пузырьки, простата) → мочеиспускательный канал.',w:'В одном эякуляте — сотни миллионов сперматозоидов, а яйцеклетку оплодотворяет только один.'}];

// ---------- ЖЕНСКАЯ (вид спереди, фронтальный разрез)
export function buildFemale(G,O){
  const root=new THREE.Group();root.position.copy(O);
  const uO=[[0,.635],[.1,.628],[.18,.6],[.235,.54],[.252,.46],[.238,.37],[.195,.28],[.135,.2],[.1,.17]],
        uI=[[0,.535],[.07,.535],[.135,.52],[.118,.45],[.08,.35],[.045,.26],[.024,.17]],
        uE=uI.map(([r,y])=>[r?r+.028:0,y+(y>.5?.025:0)]);
  part(G,root,'futer','Матка (мышечная стенка — миометрий)','#d6707a',[lumpy(lathe(uO),.004,7),...band(uO,uE,0)],V(.21,.46,.01));
  part(G,root,'fendo','Эндометрий (слизистая матки)','#f3a7b3',[lathe(uI),...band(uE,uI,.001)],V(-.05,.43,.012));
  const cO=[[.1,.17],[.094,.12],[.088,.07],[.082,.035]],cI=[[.024,.17],[.018,.12],[.016,.07],[.02,.035]];
  part(G,root,'fcerv','Шейка матки','#c45a68',[lathe(cO),lathe(cI),...band(cO,cI,0)],V(.08,.1,.01));
  const vO=[[.082,.035],[.088,-.06],[.084,-.2],[.08,-.36]],vI=[[.02,.035],[.05,-.06],[.055,-.2],[.056,-.36]];
  part(G,root,'fvag','Влагалище','#e7a0a0',[lathe(vO),lathe(vI),...band(vO,vI,0)],V(.08,-.22,.01));
  const tubes=[],fimb=[],ova=[],foll=[];
  for(const s of [1,-1]){
    tubes.push(tube([[.2*s,.55,0],[.34*s,.6,0],[.48*s,.6,.01],[.58*s,.52,.02],[.62*s,.42,.03]],.022,50,10));
    for(let k=0;k<6;k++){const a=-.6+k*.24;const g=new THREE.ConeGeometry(.012,.07,6);g.rotateZ(Math.PI-a*s);g.translate(.62*s+.04*Math.sin(a)*s,.38-.02*Math.cos(a),.03);fimb.push(g);}
    ova.push(lumpy(halfEll([.46*s,.36,0],[.1,.066,.06]),.005,14),ellFace([.46*s,.36,.0005],[.1,.066]));
    for(let k=0;k<5;k++)foll.push(ellRing([.45*s+(-.05+k*.024)*s,.36+.022*Math.sin(k*2.1),.002],[.011+.004*(k%2),.011+.004*(k%2)],.55));}
  part(G,root,'ftube','Маточная (фаллопиева) труба','#e58a7c',tubes,V(-.42,.62,.03));
  part(G,root,'ffimb','Воронка трубы с бахромками','#f0a090',fimb,V(-.64,.4,.04));
  part(G,root,'fovar','Яичник','#f1c9a8',ova,V(.47,.3,.01));
  part(G,root,'ffoll','Фолликулы','#ffe08a',foll,V(.42,.38,.05));
  const graf=[ellRing([-.47,.36,.003],[.03,.03],.7),ell([-.47,.36,.003],[.012,.012,.012])];part(G,root,'fgraf','Зрелый (граафов) пузырёк','#ffd24a',graf,V(-.47,.4,.05));
  part(G,root,'flig','Связка яичника','#c99a8c',[tube([[.2,.5,-.01],[.38,.37,-.01]],.01,12,6),tube([[-.2,.5,-.01],[-.38,.37,-.01]],.01,12,6)],V(.3,.43,0));
  // анимация: овуляция → оплодотворение в трубе → дробление → имплантация
  const egg=new THREE.Mesh(new THREE.SphereGeometry(.024,18,14),new THREE.MeshBasicMaterial({color:'#fff1a8',toneMapped:false}));egg.visible=false;root.add(egg);
  const halo=new THREE.Mesh(new THREE.SphereGeometry(.034,18,14),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.35,toneMapped:false}));egg.add(halo);
  const cells=[];for(let k=0;k<8;k++){const c=new THREE.Mesh(new THREE.SphereGeometry(.012,10,8),new THREE.MeshBasicMaterial({color:'#ffcf6a',toneMapped:false}));c.visible=false;egg.add(c);cells.push(c);}
  const sp=[];const sg=new THREE.SphereGeometry(.009,8,6);sg.scale(1.4,1,1);const sm=new THREE.MeshBasicMaterial({color:'#2f5bd3',toneMapped:false});for(let i=0;i<14;i++){const s=new THREE.Mesh(sg,sm);s.visible=false;root.add(s);sp.push(s);}
  const eggPath=new THREE.CatmullRomCurve3([V(-.46,.37,.04),V(-.6,.42,.04),V(-.58,.52,.03),V(-.48,.6,.02),V(-.34,.6,.02),V(-.2,.55,.02),V(-.06,.45,.03),V(-.03,.4,.035)]);
  const spPath=new THREE.CatmullRomCurve3([V(0,-.35,.03),V(0,0,.03),V(0,.1,.03),V(0,.3,.03),V(-.1,.48,.03),V(-.2,.55,.02),V(-.34,.6,.02),V(-.42,.6,.02)]);
  const FERT=.6;   // место оплодотворения на пути яйцеклетки (ампула трубы)
  let onStage=null;const st=stepper([4,4,4.5,3.5,5,4],i=>onStage&&onStage(i));
  const gm=()=>G.fgraf.mesh;
  function cleave(n){cells.forEach((c,k)=>{c.visible=k<n;const a=k/n*Math.PI*2,r=n>1?.011:0;c.position.set(Math.cos(a)*r,Math.sin(a)*r,(k%2?.006:-.006)*(n>2));});halo.visible=n<1;}
  function update(dt){st.tick(dt,(i,e)=>{
    if(i>=6){egg.visible=false;sp.forEach(s=>s.visible=false);gm().scale.setScalar(1);gm().visible=true;return;}
    if(i===0){egg.visible=false;cleave(0);sp.forEach(s=>s.visible=false);gm().visible=true;gm().scale.setScalar(1+.6*e);}
    if(i===1){gm().scale.setScalar(Math.max(.01,1.6*(1-e)));egg.visible=true;egg.position.copy(eggPath.getPointAt(.25*e));}
    if(i===2){egg.position.copy(eggPath.getPointAt(.25+(FERT-.25)*e));sp.forEach((s,k)=>{const t=Math.max(0,Math.min(.98,e*1.05-k*.03));s.visible=t>0;s.position.copy(spPath.getPointAt(t)).add(V(0,(k%3-1)*.012,0));});}
    if(i===3){egg.position.copy(eggPath.getPointAt(FERT));sp.forEach((s,k)=>{s.visible=k===0?e<.6:e<.15;if(k===0)s.position.lerpVectors(spPath.getPointAt(.98),egg.position,Math.min(1,e*2));});halo.material.opacity=.35+.5*Math.sin(e*Math.PI);if(e>.6)cleave(1);}
    if(i===4){egg.position.copy(eggPath.getPointAt(FERT+(1-FERT)*.85*e));cleave(e<.3?2:e<.6?4:8);}
    if(i===5){egg.position.copy(eggPath.getPointAt(FERT+(1-FERT)*(.85+.15*e)));cleave(8);egg.scale.setScalar(1+.3*e);}
    if(i<5)egg.scale.setScalar(1);});}
  return {root,keys:['futer','fendo','fcerv','fvag','ftube','ffimb','fovar','ffoll','fgraf','flig'],update,fire(){st.start();},set onStage(f){onStage=f;}};}
export const FEMALE=[
 {t:'1. Созревание фолликула',x:'В яичнике в фолликулах созревают ооциты (овогенез). Раз в цикл (≈28 дней) один фолликул вырастает в зрелый — граафов пузырёк.',w:'Все ооциты закладываются ещё до рождения девочки; после рождения новые не образуются.'},
 {t:'2. Овуляция',x:'Зрелый фолликул лопается, яйцеклетка выходит из яичника и попадает в воронку маточной трубы — бахромки «ловят» её. На месте фолликула образуется жёлтое тело (гормон прогестерон).',w:'Яйцеклетка неподвижна: по трубе её двигают реснички эпителия и сокращения стенки.'},
 {t:'3. Сперматозоиды идут навстречу',x:'Сперматозоиды из влагалища проходят через шейку и полость матки в маточную трубу. Двигаются сами — жгутиком.',w:'Яйцеклетка сохраняет способность к оплодотворению около суток.'},
 {t:'4. Оплодотворение — в маточной трубе',x:'Один сперматозоид проникает в яйцеклетку, ядра сливаются: образуется зигота с диплоидным набором 2n = 46. Оболочка яйцеклетки меняется — другие сперматозоиды не входят.',w:'Оплодотворение происходит в маточной трубе, а не в матке. Пол ребёнка определяет сперматозоид (X или Y).'},
 {t:'5. Дробление',x:'Зигота делится митозом без роста клеток (2 → 4 → 8 → …), двигаясь по трубе к матке. Получается морула, затем бластоциста.',w:'Дробление — митоз, клетки становятся всё мельче.'},
 {t:'6. Имплантация',x:'Примерно на 7-е сутки зародыш внедряется в эндометрий матки — это имплантация. Дальше формируются плацента и пуповина, беременность длится ≈ 280 дней.',w:'Плод развивается в матке; через плаценту он получает O₂ и питательные вещества, кровь матери и плода не смешивается.'},
 {t:'Готово',x:'Яичник (овуляция) → воронка трубы → маточная труба (оплодотворение, дробление) → матка (имплантация).',w:'Гормоны яичников — эстрогены и прогестерон: яичник — железа смешанной секреции.'}];

// ---------- СЕРДЕЧНЫЙ ЦИКЛ В РАЗРЕЗЕ (фронтальный разрез, 4 камеры, клапаны; синхронно с ЭКГ)
export function buildCycle(G,O){
  const root=new THREE.Group();root.position.copy(O);
  const shp=(pts)=>{const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));return sh;};
  const hole=(pts)=>{const h=new THREE.Path();pts.forEach((p,i)=>i?h.lineTo(p[0],p[1]):h.moveTo(p[0],p[1]));return h;};
  const sm=(ctrl,n=60)=>smooth(ctrl,n);
  const ext=(outer,holes,d=.12)=>{const sh=shp(outer);(holes||[]).forEach(h=>sh.holes.push(hole(h)));const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:.012,bevelSize:.01,bevelSegments:2,curveSegments:16});g.translate(0,0,-d);return g;};
  const blood=(pts,col,z)=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(shp(pts),16),new THREE.MeshStandardMaterial({color:col,roughness:.5,emissive:col,emissiveIntensity:.25,side:THREE.DoubleSide}));m.position.z=z;return m;};
  const pivot=(par,x,y)=>{const g=new THREE.Group();g.position.set(x,y,0);par.add(g);return g;};
  // желудочки: общий блок со стенками и перегородкой
  const vOut=sm([[-.48,.08],[-.52,-.14],[-.38,-.44],[-.12,-.62],[.05,-.7],[.26,-.56],[.44,-.3],[.5,-.06],[.44,.08]]);
  const rvC=sm([[-.4,.05],[-.43,-.15],[-.3,-.38],[-.1,-.46],[-.06,-.2],[-.07,.05]]);
  const lvC=sm([[.05,.05],[.04,-.22],[.07,-.5],[.2,-.42],[.33,-.2],[.32,.05]]);
  const VG=pivot(root,0,-.25),vMesh=[];
  const vw=part(G,VG,'cvw','Стенка желудочков (миокард)','#c94a4f',ext(vOut.map(([x,y])=>[x,y+.25]),[rvC,lvC].map(c=>c.map(([x,y])=>[x,y+.25]))),V(.47,-.42,.02));
  // кровь в полостях (сжимается в систолу)
  const rvB=pivot(VG,-.22,.07),lvB=pivot(VG,.18,.05);
  // задняя стенка полостей: когда кровь выталкивается, видно утолщение миокарда
  for(const c of [rvC,lvC])VG.add(blood(c.map(([x,y])=>[x,y+.25]),'#a8363d',-.09));
  rvB.add(blood(rvC.map(([x,y])=>[x+.22,y+.25-.07]),'#3d6fd8',-.06));lvB.add(blood(lvC.map(([x,y])=>[x-.18,y+.25-.05]),'#e0393e',-.06));
  // предсердия
  const AG=pivot(root,0,.32);
  const raO=sm([[-.5,.0],[-.56,.2],[-.42,.38],[-.2,.36],[-.08,.12],[-.1,-.22],[-.46,-.24]]).map(([x,y])=>[x,y*.7]),raC=raO.map(([x,y])=>[(x+.3)*.78-.3,y*.74]);
  const laO=sm([[.06,-.22],[.06,.1],[.18,.3],[.4,.32],[.56,.16],[.52,-.22]]).map(([x,y])=>[x,y*.7]),laC=laO.map(([x,y])=>[(x-.3)*.78+.3,y*.74]);
  part(G,AG,'cra','Правое предсердие','#5a7fd6',ext(raO,[raC],.1),V(-.55,.42,.02));
  part(G,AG,'cla','Левое предсердие','#d6575c',ext(laO,[laC],.1),V(.58,.42,.02));
  AG.add(blood(raC,'#4a64b0',-.08));AG.add(blood(laC,'#b8424a',-.08));
  const raB=pivot(AG,-.3,0),laB=pivot(AG,.3,0);raB.add(blood(raC.map(([x,y])=>[x+.3,y]),'#3d6fd8',-.05));laB.add(blood(laC.map(([x,y])=>[x-.3,y]),'#e0393e',-.05));
  // сосуды: полые вены → ПП, лёгочный ствол из ПЖ, аорта из ЛЖ, лёгочные вены → ЛП
  part(G,root,'cvc','Верхняя и нижняя полые вены','#3d5fb8',[tube([[-.42,.95,-.05],[-.4,.7,-.05],[-.36,.46,-.05]],.07,20,14),tube([[-.5,-.15,-.06],[-.45,.05,-.06],[-.4,.2,-.06]],.07,20,14)],V(-.55,.85,0));
  part(G,root,'cpa','Лёгочный ствол','#4f78d8',tube([[-.14,.1,.06],[-.14,.45,.08],[-.2,.66,.08],[-.42,.74,.06],[-.62,.72,.04]],.06,40,14),V(-.6,.8,.06));
  part(G,root,'cao','Аорта','#d44a4f',tube([[.17,.1,.12],[.15,.5,.14],[.1,.8,.12],[.3,.92,.08],[.5,.82,.04],[.52,.55,0]],.075,50,16),V(.36,.98,.06));
  part(G,root,'cpv','Лёгочные вены','#e07074',[tube([[.85,.5,-.06],[.62,.45,-.06],[.48,.4,-.06]],.04,16,10),tube([[.85,.2,-.06],[.62,.25,-.06],[.48,.3,-.06]],.04,16,10)],V(.86,.36,0));
  // клапаны: створчатые (между предсердием и желудочком) и полулунные (у выхода в артерии)
  const leaf=(w,col,k,ru,anc)=>{const g=new THREE.BoxGeometry(w,.016,.09);g.translate(w/2,0,-.04);return g;};
  const avP=[[-.36,1],[-.12,-1],[.06,1],[.3,-1]],avL=[];
  const triG=[],mitG=[];
  avP.forEach(([x,s],i)=>{const p=pivot(root,x,.07);const m=new THREE.Mesh(leaf(.115),mat(i<2?'#efe6c8':'#f3d9b8'));m.scale.x=s;p.add(m);avL.push(p);(i<2?triG:mitG).push(m);});
  // регистрируем створки как части (для подписей/тапа) — подписи по якорю
  const tri=part(G,root,'ctri','Трёхстворчатый клапан','#efe6c8',new THREE.SphereGeometry(.001),V(-.24,.06,.06)),mit=part(G,root,'cmit','Двустворчатый (митральный) клапан','#f3d9b8',new THREE.SphereGeometry(.001),V(.18,.06,.06));
  const slP=[[-.2,.18,1,'#cfd9f2'],[-.08,.18,-1,'#cfd9f2'],[.1,.19,1,'#f2d0d0'],[.24,.19,-1,'#f2d0d0']],slL=[];
  slP.forEach(([x,y,s,c])=>{const p=pivot(root,x,y);p.position.z=.1;const m=new THREE.Mesh(leaf(.06),mat(c));m.scale.x=s;p.add(m);slL.push(p);});
  part(G,root,'cpvv','Клапан лёгочного ствола (полулунный)','#cfd9f2',new THREE.SphereGeometry(.001),V(-.14,.2,.12));
  part(G,root,'caov','Аортальный клапан (полулунный)','#f2d0d0',new THREE.SphereGeometry(.001),V(.17,.21,.14));
  // кровь-частицы по путям
  const P=(a)=>new THREE.CatmullRomCurve3(a.map(p=>V(...p)));
  const paths={rIn:P([[-.42,.9,.0],[-.36,.4,0],[-.3,.3,0],[-.25,.05,0],[-.25,-.25,0]]),lIn:P([[.8,.45,0],[.5,.38,0],[.3,.3,0],[.18,.05,0],[.18,-.25,0]]),
    rOut:P([[-.25,-.25,.02],[-.15,-.05,.04],[-.14,.4,.08],[-.25,.68,.08],[-.6,.72,.04]]),lOut:P([[.18,-.3,.04],[.17,.05,.1],[.15,.5,.14],[.15,.82,.12],[.42,.88,.06],[.52,.58,0]])};
  const pg=new THREE.SphereGeometry(.022,10,8),mk=(c)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});
  const drops={rIn:[],lIn:[],rOut:[],lOut:[]};
  for(const k of Object.keys(drops))for(let i=0;i<10;i++){const m=new THREE.Mesh(pg,mk(k[0]==='r'?'#2f5bd3':'#e3262f'));m.visible=false;root.add(m);drops[k].push({m,o:i/10});}
  let fl={rIn:0,lIn:0,rOut:0,lOut:0};
  function update(k,t,dt){ // k: {pa,pv}; t: время в цикле 0..0.8
    const pa=k.pa,pv=k.pv;
    VG.scale.set(1-.1*pv,1-.08*pv,1);rvB.scale.set(1-.55*pv,1-.45*pv,1);lvB.scale.set(1-.55*pv,1-.45*pv,1);
    AG.scale.set(1-.12*pa,1-.12*pa,1);raB.scale.setScalar(1-.5*pa);laB.scale.setScalar(1-.5*pa);
    const av=t<.1?1:t<.4?0:1, sl=t>=.12&&t<.4?1:0;   // открыты ли створчатые / полулунные
    avL.forEach((p,i)=>{const tgt=av?-1.25:0;p.userData.a=(p.userData.a??0)+(tgt-(p.userData.a??0))*Math.min(1,dt*18);p.rotation.z=(i%2?-1:1)*p.userData.a;});
    slL.forEach((p,i)=>{const tgt=sl?1.35:0;p.userData.a=(p.userData.a??0)+(tgt-(p.userData.a??0))*Math.min(1,dt*18);p.rotation.z=(i%2?-1:1)*p.userData.a;});
    // поток: в диастолу и систолу предсердий кровь идёт в желудочки, в систолу желудочков — в артерии
    const sp=dt*(.9+(t<.1?1.2:0)), so=dt*2.2*(sl?1:0);
    fl.rIn+=av?sp:dt*.15;fl.lIn+=av?sp:dt*.15;fl.rOut+=so;fl.lOut+=so;
    for(const [key,arr] of Object.entries(drops))arr.forEach(d=>{const u=(fl[key]*.6+d.o)%1;const on=key.includes('Out')?sl:1;d.m.visible=!!on&&!(key.includes('In')&&!av&&u>.55);d.m.position.copy(paths[key].getPointAt(key.includes('In')&&!av?Math.min(u,.55):u));});
  }
  return {root,keys:['cvw','cra','cla','cvc','cpa','cao','cpv','ctri','cmit','cpvv','caov'],update};}
