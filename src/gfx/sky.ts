/** Sky dome, sun or moon with shadow, fog and image-based lighting for day, dusk, night and rain. */
import * as THREE from 'three';
import { clamp, lerp } from '../sim/path';

export interface SkyState { dark: number; wet: number; sunAz: number }

export class Sky {
  sun = new THREE.DirectionalLight(0xffffff, 3);
  hemi = new THREE.HemisphereLight(0xbfd6f0, 0x7a7260, 0.6);
  dome: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  private pmrem: THREE.PMREMGenerator;
  private dir = new THREE.Vector3(0, 1, 0);
  private env: THREE.WebGLRenderTarget | null = null;

  constructor(private renderer: THREE.WebGLRenderer, private scene: THREE.Scene) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -62, right: 62, top: 62, bottom: -62, near: 1, far: 320 });
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.06;
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { sunDir: { value: this.dir }, dark: { value: 0 }, wet: { value: 0 }, haze: { value: new THREE.Color() }, time: { value: 0 } },
      vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: `varying vec3 d; uniform vec3 sunDir, haze; uniform float dark, wet, time;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
        void main(){
          vec3 v = normalize(d); float y = max(v.y, 0.);
          float dusk = clamp(1. - abs(dark-.45)/.45, 0., 1.);
          vec3 zen = mix(vec3(.13,.30,.66), vec3(.006,.012,.035), smoothstep(.1,.95,dark));
          vec3 col = mix(haze, zen, pow(y, .52));
          float s = max(dot(v, sunDir), 0.);
          col += dusk * vec3(1.,.42,.14) * pow(s, 5.) * (1.-y) * .7;
          col += (1.-dark) * (1.-wet) * vec3(1.,.9,.7) * (pow(s, 900.)*14. + pow(s, 24.)*.22);
          col += dark * (1.-wet) * smoothstep(.8,1.,dark) * step(.9975, h(floor(v.xz/(v.y+.25)*260.))) * vec3(.7) * smoothstep(.1,.4,v.y);
          if (v.y > 0.01) { vec2 p = v.xz/(v.y+.12)*1.15 + time*.004; float c = fbm(p*1.3); float cov = mix(.52, .12, wet);
            float k = smoothstep(cov, cov+.32, c) * smoothstep(0.01,.18,v.y); float shade = fbm(p*1.3 + sunDir.xz*.18);
            vec3 cl = mix(vec3(1.), vec3(.58,.62,.7), smoothstep(.35,.8,shade)); cl = mix(cl, vec3(.5,.53,.57), wet);
            cl *= mix(1., .035, smoothstep(.15,.95,dark)); cl += dusk*vec3(.5,.16,.05)*(1.-shade);
            col = mix(col, cl, k*.92); }
          // distant wooded hills
          float a = atan(v.z, v.x); float hill = .022 + .022*n(vec2(a*3.,1.)) + .010*n(vec2(a*11.,4.)); 
          col = mix(col, haze*.62*vec3(.82,.95,.9), smoothstep(hill, hill-.004, v.y));
          gl_FragColor = vec4(col, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -10;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    scene.add(this.dome, this.sun, this.sun.target, this.hemi);
    scene.fog = new THREE.Fog(0xffffff, 60, 700);
  }

  set({ dark, wet, sunAz }: SkyState) {
    const alt = lerp(0.82, 0.08, clamp(dark * 1.7, 0, 1));
    this.dir.set(Math.cos(sunAz) * Math.cos(alt), Math.sin(alt), Math.sin(sunAz) * Math.cos(alt));
    const dusk = clamp(1 - Math.abs(dark - 0.45) / 0.45, 0, 1);
    const haze = new THREE.Color(0xc3d7e8).lerp(new THREE.Color(0xd9a27c), dusk * 0.75).lerp(new THREE.Color(0x0b1120), clamp((dark - 0.5) * 2, 0, 1)).lerp(new THREE.Color(0x8b949c).multiplyScalar(1 - 0.88 * dark), wet * 0.85);
    const u = this.dome.material.uniforms;
    u.dark.value = dark; u.wet.value = wet; u.haze.value.copy(haze);
    const fog = this.scene.fog as THREE.Fog;
    fog.color.copy(haze); fog.near = lerp(90, 20, wet); fog.far = lerp(760, 380, wet);
    const night = clamp((dark - 0.55) / 0.35, 0, 1);
    this.sun.color.set(0xfff1dc).lerp(new THREE.Color(0xff9a5c), dusk).lerp(new THREE.Color(0x8fa9d8), night);
    this.sun.intensity = lerp(lerp(3.4, 1.5, dusk), 0.3, night) * (1 - 0.86 * wet);
    this.hemi.color.set(0xc4d8f2).lerp(new THREE.Color(0x5a6a90), night);
    this.hemi.intensity = lerp(0.55, 0.6, night) + wet * 0.5 * (1 - night);
    this.renderer.toneMappingExposure = lerp(0.82, 1.1, night);
    // environment from the dome itself
    const s = new THREE.Scene();
    const d = this.dome.clone(); d.position.set(0, 0, 0); d.scale.setScalar(0.05); s.add(d);
    const g = new THREE.Mesh(new THREE.CircleGeometry(60, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x6a675f).multiplyScalar(1 - 0.93 * dark) })); g.position.y = -1; s.add(g);
    this.env?.dispose();
    const tm = this.renderer.toneMapping; this.renderer.toneMapping = THREE.NoToneMapping;
    this.env = this.pmrem.fromScene(s, 0.02, 0.1, 200);
    this.renderer.toneMapping = tm;
    this.scene.environment = this.env.texture;
    this.scene.environmentIntensity = lerp(0.62, 0.9, night);
  }

  follow(p: THREE.Vector3) {
    this.dome.position.set(p.x, 0, p.z);
    // snap the shadow camera to texels so that shadows do not shimmer
    const step = 124 / 2048 * 8;
    const x = Math.round(p.x / step) * step; const z = Math.round(p.z / step) * step;
    this.sun.target.position.set(x, 0, z);
    this.sun.position.set(x, 0, z).addScaledVector(this.dir, 150);
  }
}
