// Сердце: сетки из объёмной модели (BodyParts3D, © DBCLS, CC BY 4.0), мышца, жир, венечные сосуды, срез с «мясом»
import * as THREE from 'three';
const NOISE = `float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*n3(p)+.27*n3(p*2.03)+.15*n3(p*4.01)+.08*n3(p*8.1);}`;
const AXIS = `const vec3 APEX=vec3(.070,1.256,.056);const vec3 AX=vec3(-.6157,.6816,-.3954);`;
// сокращение: одно на все части, поэтому сосуды и клапаны не отрываются от стенки
export const U = { uV: { value: 0 }, uA: { value: 0 }, uTint: { value: 0 }, uHL: { value: new THREE.Vector4(0, 0, 0, 0) }, uGrey: { value: 0 }, uFade: { value: 1 } };
const DEF = `uniform float uV,uA;\n${AXIS}
vec3 beat(vec3 p){vec3 d=p-APEX;float t=dot(d,AX)/.0905;vec3 c=APEX+AX*dot(d,AX),r=p-c;float w=smoothstep(1.02,.5,t)*smoothstep(.16,.02,length(r)-.03);float s=uV*w;float an=.10*s;r=r*cos(an)+cross(AX,r)*sin(an);p=c+r*(1.-.085*s)+AX*(.0035*uV*smoothstep(.2,1.,t)*-1.*smoothstep(1.5,1.,t));
float at=smoothstep(.95,1.12,t)*smoothstep(.07,.045,length(r))*step(p.y,1.352);p-=normalize(r+1e-5)*.0016*uA*at;return p;}`;
function wire(m, kind, col) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U); s.uniforms.uC = { value: new THREE.Color(col || '#fff') };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 dat;varying vec4 vD;varying vec3 vP;\n${DEF}`).replace('#include <begin_vertex>', 'vD=dat;vP=position;vec3 transformed=beat(position);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vD;varying vec3 vP;uniform vec3 uC;uniform float uTint,uGrey,uFade;uniform vec4 uHL;\n${AXIS}\n${NOISE}\nfloat HH=0.,GL=0.;
vec3 bumpN(vec3 pos,vec3 n,float h,float k){vec3 sx=dFdx(pos),sy=dFdy(pos);vec3 r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(det)*n-k*g);}`)
      .replace('#include <color_fragment>', kind === 'heart' ? `
vec3 d=vP-APEX;float t=dot(d,AX)/.0905;vec3 rad=normalize(d-AX*dot(d,AX)+1e-5),tan_=cross(AX,rad);
float inn=abs(vD.z-.5)*2.,lft=step(.5,vD.z),ven=smoothstep(.35,.65,vD.w),fat=smoothstep(.1,.95,vD.y+(fbm(vP*330.)-.5)*.55);
vec3 F=normalize(mix(vec3(0.,1.,.25),tan_*.72+AX*.62,ven));vec3 q=vP-F*dot(vP,F)*.93;
float px=length(fwidth(vP));float a1=clamp(1.35-px*900.,0.,1.),a2=clamp(1.3-px*1900.,0.,1.),a3=clamp(1.2-px*4200.,0.,1.);float f1=mix(.5,n3(q*620.),a1),f2=n3(q*1500.+7.),f3=n3(q*3600.);
float fib=f1*.5+mix(.5,f2,a2)*.32+mix(.5,f3,a3)*.18,blot=fbm(vP*70.);
vec3 mus=mix(vec3(.105,.010,.009),vec3(.40,.058,.040),smoothstep(.22,.85,fib*.72+blot*.36));mus=mix(mus*vec3(.82,.72,.86)+vec3(.010,.003,.012),mus,ven);
float lob=mix(.5,n3(vP*520.),a1)*.65+mix(.5,n3(vP*1100.),a2)*.35;vec3 fc=mix(vec3(.50,.25,.07),vec3(.80,.52,.20),lob*.7+blot*.45);fc=mix(fc,vec3(.52,.13,.07),smoothstep(.42,.75,fbm(vP*190.+4.))*.55);
vec3 endo=mix(vec3(.20,.030,.026),vec3(.55,.145,.105),fib*.5+blot*.55);
vec3 c=mix(mus,fc,fat*(1.-inn)*.93);c=mix(c,endo,inn);
vec3 tc=mix(vec3(.035,.095,.36),vec3(.66,.040,.040),lft);c=mix(c,tc*(.50+.45*fib+.45*blot),inn*uTint*.78);
float hl=dot(uHL,vec4(lft*ven,(1.-lft)*ven,lft*(1.-ven),(1.-lft)*(1.-ven)))*inn;c+=mix(vec3(.05,.12,.40),vec3(.45,.05,.03),lft)*hl;
float ao=mix(1.,vD.x,.92);c*=mix(vec3(.30,.16,.16),vec3(1.),pow(ao,.85));diffuseColor.rgb=c;
HH=mix(mix(fib*.00030*mix(.45,1.,ven),lob*.00036,fat),fib*.00016+blot*.0003,inn);GL=mix(mix(.40,.30,fat),.27,inn)+blot*.10;`
        : kind === 'cap' ? `
vec3 d=vP-APEX;float px=length(fwidth(vP));vec2 g=vP.xy;float sw=fbm(vec3(g*38.,1.));vec2 e=vec2(cos(sw*9.),sin(sw*9.));vec3 q=vec3(g-e*dot(g,e)*.86,0.);
float f1=mix(.5,n3(q*300.),clamp(1.4-px*700.,0.,1.)),f2=n3(q*800.),fib=f1*.66+mix(.5,f2,clamp(1.2-px*2000.,0.,1.))*.34,bl=fbm(vP*90.);
vec4 cm=texture2D(uCut,vUvC);float fa=smoothstep(.35,.6,cm.r+(bl-.5)*.3);
vec3 c=mix(vec3(.21,.022,.020),vec3(.56,.115,.085),smoothstep(.2,.9,fib*.8+bl*.3));c=mix(c,mix(vec3(.60,.34,.11),vec3(.86,.60,.27),bl),fa*uFatOn);c=mix(c,uC*(.7+.4*fib),uOne);diffuseColor.rgb=c;HH=fib*.00012;GL=.36;`
        : `
float px=length(fwidth(vP)),bl=fbm(vP*160.),fi=n3(vP*vec3(1500.,500.,1500.));fi=mix(.5,fi,clamp(1.3-px*1600.,0.,1.));vec3 c=uC*(.72+.34*bl+.14*fi);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.05,1.,1.02)+.06,uGrey*${kind === 'lungv' ? '1.' : '0.'});
float ao=mix(1.,vD.x,.85);c*=mix(vec3(.36,.24,.26),vec3(1.),pow(ao,.8));if(!gl_FrontFacing)c*=.8;diffuseColor.rgb=c;HH=(bl*.6+fi*.25)*${kind === 'valve' ? '.0002' : '.0003'};GL=${kind === 'valve' ? '.38' : '.30'};`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(GL,.12,1.);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=bumpN(-vViewPosition,normal,HH,1.);');
    if (kind === 'cap') { s.uniforms.uCut = m.userData.uCut; s.uniforms.uOne = m.userData.uOne; s.uniforms.uFatOn = m.userData.uFatOn; s.vertexShader = s.vertexShader.replace('attribute vec4 dat;', 'varying vec2 vUvC;').replace('vD=dat;vP=position;vec3 transformed=beat(position);', 'vD=vec4(1.);vP=(modelMatrix*vec4(position,1.)).xyz;vUvC=(vP.xy-vec2(-.062,1.232))/vec2(.156,.18);vec3 transformed=position;'); s.fragmentShader = s.fragmentShader.replace('varying vec4 vD;', 'varying vec4 vD;varying vec2 vUvC;uniform sampler2D uCut;uniform float uOne,uFatOn;'); }
  }; m.customProgramCacheKey = () => 'ht-' + kind; return m;
}
export async function buildHeart(renderer, bar) {
  const man = await (await fetch('./heart.json')).json(), txt = (await (await fetch('./heart.txt')).text()).trim(); bar && bar();
  const buf = await new Response(new Blob([Uint8Array.from(atob(txt), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), .12), root = new THREE.Group(), P = {}, stencils = [], { lo, hi } = man;
  const uCut = { value: await new THREE.TextureLoader().loadAsync('./cut.png') }; const maps = [uCut.value, await new THREE.TextureLoader().loadAsync('./cut2.png')];
  const COL = { aorta: '#c43a30', pulmart: '#4a66b8', cava: '#3f5cae', pulmv: '#c2423a', cart: '#b3201c', cvein: '#46508f', mitral: '#ecd3a6', tricusp: '#ecd3a6', aortv: '#f0d9b0', pulmvalve: '#f0d9b0' };
  let ord = 1;
  for (const e of man.h) {
    const q = new Uint16Array(buf, e.p, e.nv * 3), p = new Float32Array(e.nv * 3); for (let i = 0; i < p.length; i++) p[i] = lo[i % 3] + q[i] / 65535 * (hi[i % 3] - lo[i % 3]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('dat', new THREE.BufferAttribute(new Uint8Array(buf, e.c, e.nv * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, e.i, e.ni), 1)); g.computeVertexNormals();
    const valve = /mitral|tricusp|aortv|pulmvalve/.test(e.k), kind = e.k === 'heart' ? 'heart' : valve ? 'valve' : /pulmart|pulmv/.test(e.k) ? 'lungv' : 'ves';
    const m = wire(new THREE.MeshPhysicalMaterial({ roughness: .35, clearcoat: valve ? .25 : .55, clearcoatRoughness: .28, envMapIntensity: .75, specularIntensity: .7, side: valve ? THREE.DoubleSide : THREE.FrontSide, clippingPlanes: valve ? null : [plane] }), kind, COL[e.k]);
    const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 20; mesh.frustumCulled = false; mesh.name = e.k; root.add(mesh); P[e.k] = mesh;
    if (/heart|aorta|pulmart|cava|pulmv/.test(e.k)) {
      for (const back of [1, 0]) { const sm = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, side: back ? THREE.BackSide : THREE.FrontSide, clippingPlanes: [plane], stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc }); const op = back ? THREE.IncrementWrapStencilOp : THREE.DecrementWrapStencilOp; sm.stencilFail = sm.stencilZFail = sm.stencilZPass = op; sm.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${DEF}`).replace('#include <begin_vertex>', 'vec3 transformed=beat(position);'); }; sm.customProgramCacheKey = () => 'st'; const x = new THREE.Mesh(g, sm); x.renderOrder = ord; x.frustumCulled = false; root.add(x); stencils.push(x); }
      const cm = new THREE.MeshPhysicalMaterial({ roughness: .35, clearcoat: .5, clearcoatRoughness: .3, envMapIntensity: .6, stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc, stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp }); cm.userData = { uCut, uOne: { value: e.k === 'heart' ? 0 : .8 }, uFatOn: { value: e.k === 'heart' ? 1 : 0 } }; wire(cm, 'cap', new THREE.Color(COL[e.k] || '#fff').lerp(new THREE.Color('#e8c9bd'), .55));
      const cap = new THREE.Mesh(new THREE.PlaneGeometry(.16, .19), cm); cap.position.set(.016, 1.322, 0); cap.renderOrder = ord + .1; cap.onAfterRender = (r) => r.clearStencil(); root.add(cap); stencils.push(cap); cap.isCap = 1; ord++;
    }
  }
  // снятая передняя часть сердца остаётся стеклянной: по ней видно, где идёт кровь
  const glass = new THREE.Group(), uZ = { value: 1 }; for (const [k, c] of [['heart', '#a83a34'], ['pulmart', '#3a56a2'], ['aorta', '#b03028']]) {
    const gm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uV: U.uV, uA: U.uA, uZ, c: { value: new THREE.Color(c) } }, vertexShader: `varying vec3 n,v;varying float z;\n${DEF}\nvoid main(){vec3 p=beat(position);z=p.z;vec4 q=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`, fragmentShader: 'uniform vec3 c;uniform float uZ;varying vec3 n,v;varying float z;void main(){if(z<uZ)discard;float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);gl_FragColor=vec4(c,clamp(f*.55+.015,0.,1.));}' });
    const x = new THREE.Mesh(P[k].geometry, gm); x.renderOrder = 36; x.frustumCulled = false; glass.add(x); } root.add(glass);
  const setCut = (z) => { uZ.value = z; uCut.value = maps[z > .034 ? 1 : 0]; plane.constant = z; const on = z < .085; for (const s of stencils) { s.visible = on && P[s.isCap ? 'heart' : 'heart'].visible; if (s.isCap) s.position.z = z - 1e-5; } };
  setCut(.12); return { root, P, glass, plane, setCut, U, COL };
}
