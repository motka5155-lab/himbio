// Мир сосудов. Развилка строится функцией расстояния (капсулы со сглаженным стыком), прямые участки — обычной трубкой.
import * as THREE from '../anat/vendor/three.module.min.js';
export function field(caps, k = 1.1, bump = .1) {
  const C = caps.map(([a, b, ra, rb]) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; return { a, d, l: d[0] * d[0] + d[1] * d[1] + d[2] * d[2] || 1e-6, ra, rb: rb ?? ra }; });
  return (x, y, z) => {
    let m = 1e9;
    for (const c of C) {
      const px = x - c.a[0], py = y - c.a[1], pz = z - c.a[2]; let t = (px * c.d[0] + py * c.d[1] + pz * c.d[2]) / c.l; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = px - c.d[0] * t, qy = py - c.d[1] * t, qz = pz - c.d[2] * t, s = Math.sqrt(qx * qx + qy * qy + qz * qz) - (c.ra + (c.rb - c.ra) * t), h = Math.max(k - Math.abs(m - s), 0) / k;
      m = Math.min(m, s) - h * h * k * .25;
    }
    return m + bump * (Math.sin(x * 1.1 + z * .7) * Math.sin(y * 1.3 - z * .5) + .5 * Math.sin(x * 2.3 - y * 1.9 + z * 1.7));
  };
}
export function surfaceNets(f, lo, hi, h) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1, g = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) g[I(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], N = [], T = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], v = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let c = 0; c < 8; c++) { v[c] = g[I(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; }
    if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of E) { if ((m >> a & 1) === (m >> b & 1)) continue; const t = v[a] / (v[a] - v[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    x = lo[0] + (i + x / n) * h; y = lo[1] + (j + y / n) * h; z = lo[2] + (k + z / n) * h; id[I(i, j, k)] = P.length / 3; P.push(x, y, z);
    const e = .02, gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1; N.push(-gx / l, -gy / l, -gz / l);
  }
  const q = (a, b, c, d) => { if (a >= 0 && b >= 0 && c >= 0 && d >= 0) T.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = g[I(i, j, k)] < 0;
    if (s !== (g[I(i + 1, j, k)] < 0)) q(id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], id[I(i, j, k)], id[I(i, j - 1, k)]);
    if (s !== (g[I(i, j + 1, k)] < 0)) q(id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], id[I(i, j, k)], id[I(i, j, k - 1)]);
    if (s !== (g[I(i, j, k + 1)] < 0)) q(id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], id[I(i, j, k)], id[I(i - 1, j, k)]);
  }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setIndex(T); return G;
}
// кривая с равномерным шагом и устойчивыми осями: at(s) -> {p, t, u, r}
export class Path {
  constructor(pts, rad) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal'); this.len = c.getLength(); this.n = Math.ceil(this.len / .5); this.rad = rad; this.F = []; const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= this.n; i++) { const t = c.getTangentAt(i / this.n), r = new THREE.Vector3().crossVectors(t, up).normalize(), u = new THREE.Vector3().crossVectors(r, t); this.F.push({ p: c.getPointAt(i / this.n), t, u, r }); }
  }
  R(s) { return typeof this.rad === 'function' ? this.rad(s / this.len) : this.rad; }
  at(s, o) {
    const k = s / this.len * this.n, i = Math.max(0, Math.min(this.n - 1, Math.floor(k))), f = k - i, a = this.F[i], b = this.F[i + 1], g = Math.max(0, Math.min(1, f));
    o.p.lerpVectors(a.p, b.p, g); o.t.lerpVectors(a.t, b.t, g).normalize(); o.u.lerpVectors(a.u, b.u, g).normalize(); o.r.lerpVectors(a.r, b.r, g).normalize(); if (f < 0 || f > 1) o.p.addScaledVector(o.t, (f - g) * this.len / this.n); return o;
  }
}
export const frame = () => ({ p: new THREE.Vector3(), t: new THREE.Vector3(), u: new THREE.Vector3(), r: new THREE.Vector3() });
export function tube(path, seg = 30, bump = .1, cap = 0) {
  const P = [], T = [], f = frame(), step = .55, n = Math.ceil((path.len + 10) / step);
  for (let j = 0; j <= n; j++) { const s = -9 + j * step; path.at(s, f); let R = path.R(Math.max(0, Math.min(path.len, s))); if (cap && s > path.len - cap) R *= 1; for (let i = 0; i <= seg; i++) { const a = i / seg * 6.28318, q = f.p.clone().addScaledVector(f.r, Math.cos(a) * R).addScaledVector(f.u, Math.sin(a) * R), k = 1 + bump * (Math.sin(q.x * 1.1 + q.z * .7) * Math.sin(q.y * 1.3 - q.z * .5) + .5 * Math.sin(q.x * 2.3 - q.y * 1.9 + q.z * 1.7)) / R; q.sub(f.p).multiplyScalar(k).add(f.p); P.push(q.x, q.y, q.z); } }
  for (let j = 0; j < n; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i; T.push(a, a + seg + 1, a + 1, a + 1, a + seg + 1, a + seg + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(T); g.computeVertexNormals(); return g;
}
export function cellTex(n = 256, cnt = 60) {
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, p = []; for (let i = 0; i < cnt; i++) p.push([r(), r()]);
  const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), im = x.createImageData(n, n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let a = 9, b = 9; for (const q of p) { let dx = Math.abs(i / n - q[0]), dy = Math.abs(j / n - q[1]); if (dx > .5) dx = 1 - dx; if (dy > .5) dy = 1 - dy; const d = Math.sqrt(dx * dx * 2.6 + dy * dy); if (d < a) { b = a; a = d; } else if (d < b) b = d; } const e = Math.min(1, (b - a) * 16), o = (j * n + i) * 4; im.data[o] = 255 * (e * e * (3 - 2 * e)); im.data[o + 1] = 255 * Math.min(1, Math.max(0, 1 - a * 26) * 1.6); im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
const C = (c) => new THREE.Color(c), L2 = (l) => [0, 1].map((i) => new THREE.Vector4(...((l || [])[i] || [0, 0, 0, 0]))), LC = (l) => [0, 1].map((i) => C((l || [])[i] || '#000'));
export function wallMat(tex, U, o = {}) {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: !!o.alpha, depthWrite: !o.alpha, uniforms: { t: { value: tex }, tm: U.tm, pu: U.pu, s: { value: o.scale ?? .16 }, am: { value: o.am ?? 1 }, c1: { value: C(o.c1) }, c2: { value: C(o.c2) }, rim: { value: C(o.rim ?? '#ff9a7a') }, fog: { value: C(o.fog) }, fd: { value: o.fd ?? .045 }, al: { value: o.alpha ?? 1 }, lp: { value: L2(o.lights) }, lc: { value: LC(o.lc) } },
    vertexShader: `uniform float pu,am;varying vec3 vP,vN;varying float vD;
    #ifdef USE_INSTANCING
    #define M4 modelMatrix*instanceMatrix
    #else
    #define M4 modelMatrix
    #endif
    void main(){mat4 M=M4;vN=normalize(mat3(M)*normal);vP=(M*vec4(position,1.)).xyz-vN*pu*.16*am;vec4 m=viewMatrix*vec4(vP,1.);vD=-m.z;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `uniform sampler2D t;uniform float s,fd,al;uniform vec3 c1,c2,rim,fog;uniform vec4 lp[2];uniform vec3 lc[2];varying vec3 vP,vN;varying float vD;
    void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);if(dot(n,v)<0.)n=-n;vec3 p=vP*s,w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec2 q=texture2D(t,p.yz).rg*w.x+texture2D(t,p.xz).rg*w.y+texture2D(t,p.xy).rg*w.z;float h=q.x;
    vec3 dx=dFdx(vP),dy=dFdy(vP);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);vec3 nb=normalize(abs(det)*n-g*.22*smoothstep(26.,4.,vD)+n*1e-7);
    float nl=max(dot(nb,v),0.),at=1./(1.+vD*vD*.012);vec3 base=mix(c2,c1,.35+.65*h);base=mix(base,c1*1.25+.05,q.y*.35);vec3 col=base*(.16+1.05*nl*at);col+=pow(max(dot(nb,normalize(v+vec3(0.,.35,0.))),0.),46.)*.5*at*vec3(1.,.82,.74);
    float fr=pow(1.-max(dot(n,v),0.),3.);col+=rim*fr*.42*(.35+at);
    for(int i=0;i<2;i++){vec3 L=lp[i].xyz-vP;float d=length(L)+.001;col+=(base*.9+.08)*lc[i]*lp[i].w*(.35+.65*max(dot(nb,L/d),0.))/(1.+d*d*.35);}
    col=mix(col,fog,1.-exp(-pow(max(vD,0.)*fd,1.6)));gl_FragColor=vec4(col,al<1.?mix(al,1.,min(1.,fr*.95)):1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
}
export function rbcGeo(seg = 28, N = 16) { const p = []; for (let i = 0; i <= N; i++) { const r = Math.sin(i / N * Math.PI / 2), z = .5 * Math.sqrt(Math.max(0, 1 - r * r)) * (.21 + 2 * r * r - 1.12 * r * r * r * r); p.push(new THREE.Vector2(r, -z)); } for (let i = N - 1; i >= 0; i--) p.push(new THREE.Vector2(p[i].x, -p[i].y)); const g = new THREE.LatheGeometry(p, seg); g.computeVertexNormals(); return g; }
export function cellMat(o = {}) {
  return new THREE.ShaderMaterial({ uniforms: { c1: { value: C(o.c1) }, c2: { value: C(o.c2) }, rim: { value: C(o.rim) }, fog: { value: C(o.fog ?? '#400') }, fd: { value: o.fd ?? .045 }, gl: { value: o.glow ?? 0 }, lp: { value: L2(o.lights) }, lc: { value: LC(o.lc) } },
    vertexShader: `varying vec3 vP,vN,vC;varying float vD,vR;void main(){mat4 M=modelMatrix;vC=vec3(1.);
    #ifdef USE_INSTANCING
    M=M*instanceMatrix;
    #endif
    #ifdef USE_INSTANCING_COLOR
    vC=instanceColor;
    #endif
    vR=length(position.xz);vP=(M*vec4(position,1.)).xyz;vN=normalize(mat3(M)*normal);vec4 m=viewMatrix*vec4(vP,1.);vD=-m.z;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `uniform vec3 c1,c2,rim,fog;uniform float fd,gl;uniform vec4 lp[2];uniform vec3 lc[2];varying vec3 vP,vN,vC;varying float vD,vR;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);if(dot(n,v)<0.)n=-n;vec3 l=normalize(v+vec3(-.45,.75,.1));float nl=max(dot(n,l),0.),fr=pow(1.-max(dot(n,v),0.),2.6);
    vec3 base=mix(c2,c1,smoothstep(0.,.8,vR)*.55+.4*nl)*vC,col=base*(.28+.95*nl)+rim*fr*.55*vC;col+=pow(max(dot(n,normalize(l+v)),0.),60.)*.55;
    for(int i=0;i<2;i++){vec3 L=lp[i].xyz-vP;float d=length(L)+.001;col+=(base+.05)*lc[i]*lp[i].w*(.3+.7*max(dot(n,L/d),0.))/(1.+d*d*.35);}
    col+=c1*gl*(.25+.8*fr);col*=mix(1.,1./(1.+vD*vD*.004),.6);gl_FragColor=vec4(mix(col,fog,1.-exp(-pow(max(vD,0.)*fd,1.6))),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
}
export function glowTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.42)'); g.addColorStop(.6, 'rgba(255,255,255,.09)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
// полулунный клапан: три кармашка, set(0) закрыт, set(1) открыт
export function valve(R, mat, n = 3) {
  const W = 6.28318 / n, G = new THREE.Group(), nu = 22, nv = 12, A = [];
  for (let q = 0; q < n; q++) {
    const T = [], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((nu + 1) * (nv + 1) * 3), 3));
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; T.push(a, a + 1, a + nu + 2, a, a + nu + 2, a + nu + 1); } g.setIndex(T); A.push(g); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; G.add(m);
  }
  G.set = (o) => { for (let q = 0; q < n; q++) { const a0 = q * W + (n === 2 ? 0 : 1.5708), P = A[q].attributes.position; let c = 0; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, a = a0 + u * W, s = u < .5 ? u * 2 : 2 - u * 2, ea = u < .5 ? a0 : a0 + W, ca = Math.cos(a), sa = Math.sin(a), ex = Math.cos(ea) * R * (1 - s) * (1 - o) + ca * R * .93 * o, ey = Math.sin(ea) * R * (1 - s) * (1 - o) + sa * R * .93 * o, ez = -(1 - o) - R * o, b = Math.sin(v * Math.PI) * Math.sin(u * Math.PI), k = 1 + b * .06 * o; P.setXYZ(c++, (ca * R * (1 - v) + ex * v) * k, (sa * R * (1 - v) + ey * v) * k, ez * v + b * R * .42 * (1 - o)); } P.needsUpdate = true; A[q].computeVertexNormals(); } }; G.set(0); return G;
}
