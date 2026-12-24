import * as THREE from 'three';

/** Drops on the windscreen; the wipers clear two sectors. uv spans the whole screen, ~1.35 × 0.75 m. */
export function windscreenMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { time: { value: 0 }, wet: { value: 0 }, wipe: { value: 0 }, since: { value: 9 }, dark: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec2 u; uniform float time, wet, wipe, since, dark;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5); }
      vec2 drops(vec2 p, float s, float rate, float age){ vec2 g=p*s; vec2 i=floor(g); vec2 f=fract(g)-.5; float r=h(i); vec2 o=vec2(h(i+3.),h(i+7.))-.5; float t=fract(time*rate+r); float born = t*(1./rate);
        float alive = step(r, .75) * step(born, age); float d=length(f-o*.55); float R=.13+.22*h(i+11.); float k=smoothstep(R,R*.55,d)*alive*smoothstep(1.,.75,t); float rim=(f.y-o.y*.55)/R; return vec2(k, k*rim); }
      float sector(vec2 p, vec2 c, float r){ vec2 q=p-c; float a=atan(q.y,-q.x); return step(length(q), r)*step(.07*r, length(q))*step(-.05,a)*step(a, 1.95); }
      void main(){ if (wet < .01) discard; vec2 p=u*vec2(1.35,.75); float clean = max(sector(p, vec2(.555,.015), .58), sector(p, vec2(1.175,.015), .52));
        float age = mix(20., since, clean); vec2 a=drops(p, 26., .22, age)+drops(p+3.7, 48., .3, age)*.8+drops(p*vec2(1.,.6)+9.1, 15., .16, age);
        float film = clean>.5 ? .02+.05*min(1.,since) : .10; float al = clamp(a.x*.42 + film, 0., .6)*wet; vec3 c = mix(vec3(.62,.67,.72)*(1.-.85*dark), vec3(1.)*(1.-.6*dark), clamp(a.y*.5+.5,0.,1.)); gl_FragColor = vec4(c, al);
        #include <colorspace_fragment>
      }`,
  });
}

export class RainStreaks {
  mesh: THREE.LineSegments;
  private n = 1500;
  constructor() {
    const p = new Float32Array(this.n * 6); const s = new Float32Array(this.n * 2);
    for (let i = 0; i < this.n; i++) { const a = Math.random() * 6.283; const r = 3 + Math.random() * 26; const y = Math.random() * 14; for (let k = 0; k < 2; k++) { p[i * 6 + k * 3] = Math.cos(a) * r; p[i * 6 + k * 3 + 1] = y; p[i * 6 + k * 3 + 2] = Math.sin(a) * r; s[i * 2 + k] = k; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('end', new THREE.BufferAttribute(s, 1));
    this.mesh = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: { value: 0 }, vel: { value: new THREE.Vector3() }, op: { value: 0.3 } },
      vertexShader: 'attribute float end; uniform float time; uniform vec3 vel; void main(){ vec3 p=position; p.y = mod(p.y - time*11., 14.) - 1.; p += end*vec3(-vel.x*.028, .42, -vel.z*.028); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: 'uniform float op; void main(){ gl_FragColor = vec4(.75,.8,.86,op); }' }));
    this.mesh.frustumCulled = false; this.mesh.visible = false;
  }
}
