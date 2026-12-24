(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=Math.PI*2,X=(e,t,n)=>e<t?t:e>n?n:e,Z=(e,t,n)=>e+(t-e)*n,ll=e=>{let t=X(e,0,1);return t*t*(3-2*t)},i=e=>{let t=(e+Math.PI)%lr;return t<0&&(t+=lr),t-Math.PI},a=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n);function o(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var s=class{xs;zs;ss;length;constructor(e){let t=[];for(let n of e){let e=t[t.length-1];(!e||Math.hypot(e.x-n.x,e.z-n.z)>.001)&&t.push(n)}t.length===1&&t.push({x:t[0].x+.01,z:t[0].z});let n=t.length;this.xs=new Float64Array(n),this.zs=new Float64Array(n),this.ss=new Float64Array(n);for(let e=0;e<n;e++)this.xs[e]=t[e].x,this.zs[e]=t[e].z,e&&(this.ss[e]=this.ss[e-1]+Math.hypot(t[e].x-t[e-1].x,t[e].z-t[e-1].z));this.length=this.ss[n-1]}seg(e){let{ss:t}=this,n=0,r=t.length-2;for(;n<r;){let i=n+r+1>>1;t[i]<=e?n=i:r=i-1}return n}at(e,t=0,n={x:0,z:0,a:0}){let{xs:r,zs:a,ss:o}=this,s=this.seg(e),c=o[s+1]-o[s],l=(e-o[s])/c,u=r[s+1]-r[s],d=a[s+1]-a[s],f=Math.atan2(d,u);if(l>.5&&s+2<r.length){let e=Math.atan2(a[s+2]-a[s+1],r[s+2]-r[s+1]);f+=i(e-f)*(Math.min(l,1)-.5)}else if(l<.5&&s>0){let e=Math.atan2(a[s]-a[s-1],r[s]-r[s-1]);f+=i(e-f)*(.5-Math.max(l,0))}return n.x=r[s]+u*l-Math.sin(f)*t,n.z=a[s]+d*l+Math.cos(f)*t,n.a=f,n}project(e,t){let{xs:n,zs:r,ss:i}=this,a=1/0,o=0,s=0;for(let c=0;c+1<n.length;c++){let l=n[c+1]-n[c],u=r[c+1]-r[c],d=l*l+u*u,f=X(((e-n[c])*l+(t-r[c])*u)/d,0,1),p=e-n[c]-l*f,m=t-r[c]-u*f,h=p*p+m*m;if(h<a){a=h;let e=Math.sqrt(d);o=i[c]+e*f,s=(l*m-u*p)/e}}let c=Math.sqrt(a);return{s:o,lat:Math.abs(s)<c-1e-6?Math.sign(s||1)*c:s,d:c}}slice(e,t,n=0,r=2){let i=Math.max(1,Math.ceil(Math.abs(t-e)/r)),a=[];for(let r=0;r<=i;r++){let o=this.at(e+(t-e)*r/i,n);a.push({x:o.x,z:o.z})}return a}};function c(e,t,n,r,i){let a=[];for(let o=0;o<=i;o++){let s=o/i,c=1-s,l=c*c*c,u=3*c*c*s,d=3*c*s*s,f=s*s*s;a.push({x:l*e.x+u*t.x+d*n.x+f*r.x,z:l*e.z+u*t.z+d*n.z+f*r.z})}return a}function l(e,t=3){if(e.length===2)return new s(e).slice(0,Math.hypot(e[0].x-e[1].x,e[0].z-e[1].z),0,t);let n=[];for(let r=0;r+1<e.length;r++){let i=e[r],a=e[r+1],o=e[r-1]??{x:2*i.x-a.x,z:2*i.z-a.z},s=e[r+2]??{x:2*a.x-i.x,z:2*a.z-i.z},l=Math.hypot(a.x-i.x,a.z-i.z),u=Math.hypot(a.x-o.x,a.z-o.z)||1,d=Math.hypot(s.x-i.x,s.z-i.z)||1,f=l/3,p=c(i,{x:i.x+(a.x-o.x)/u*f,z:i.z+(a.z-o.z)/u*f},{x:a.x-(s.x-i.x)/d*f,z:a.z-(s.z-i.z)/d*f},a,Math.max(2,Math.ceil(l/t)));r&&p.shift(),n.push(...p)}return n}var u=new URL(`engine.worklet-DTUKGwHr.js`,import.meta.url).href,d=class{ctx=null;mix={master:.9,engine:.8,world:.8,voice:1};out;eng;world;fx;voice;relay;noise;engine=null;engFilter=null;loops={};cars=[];siren=null;horn=null;buffers=new Map;queue=[];speaking=!1;current=null;spec=null;outside=!1;async start(){if(this.ctx){await this.ctx.resume();return}let e=this.ctx=new AudioContext({latencyHint:`interactive`}),t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,t.connect(e.destination);let n=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r};this.out=n(this.mix.master,t),this.eng=n(this.mix.engine,this.out),this.world=n(this.mix.world,this.out),this.fx=n(.8,this.out),this.voice=n(this.mix.voice,this.out),this.relay=n(this.mix.master*1.8,e.destination);let r=e.sampleRate*3;this.noise=e.createBuffer(1,r,e.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<r;e++)i[e]=Math.random()*2-1;let a=(t,r,i,a,o)=>{let s=e.createBufferSource();s.buffer=this.noise,s.loop=!0,s.loopStart=Math.random();let c=e.createBiquadFilter();c.type=r,c.frequency.value=i,c.Q.value=a;let l=n(0,o);s.connect(c).connect(l),s.start(0,Math.random()*2),this.loops[t]={gain:l,filter:c}};a(`tyre`,`lowpass`,220,.6,this.eng),a(`wind`,`bandpass`,600,.4,this.eng),a(`rain`,`highpass`,1800,.3,this.world),a(`rainroof`,`bandpass`,420,.8,this.world),a(`spray`,`bandpass`,2600,.5,this.eng),a(`city`,`lowpass`,260,.4,this.world),a(`skid`,`bandpass`,950,7,this.eng),a(`brake`,`bandpass`,2300,14,this.eng),a(`rumble`,`lowpass`,90,1,this.eng);for(let t=0;t<7;t++){let t=e.createPanner();t.panningModel=`equalpower`,t.distanceModel=`inverse`,t.refDistance=4,t.rolloffFactor=1.5,t.connect(this.world);let r=n(0,t),i=e.createBufferSource();i.buffer=this.noise,i.loop=!0;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=400,i.connect(a).connect(r),i.start(0,Math.random()*2);let o=e.createOscillator();o.type=`sawtooth`;let s=n(.12,a);o.connect(s),o.start(),this.cars.push({gain:r,pan:t,filter:a,osc:o,sub:s,owner:null})}{let t=e.createPanner();t.refDistance=9,t.rolloffFactor=1,t.connect(this.world);let r=n(0,t),i=e.createOscillator();i.type=`square`;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=1500,i.connect(a).connect(r),i.start(),this.siren={gain:r,pan:t};let o=e.currentTime;for(let e=0;e<1500;e++)i.frequency.setValueAtTime(e%2?580:435,o+e*.7)}this.horn=n(0,this.fx);for(let t of[415,520]){let n=e.createOscillator();n.type=`sawtooth`,n.frequency.value=t;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=1900,n.connect(r).connect(this.horn),n.start()}await e.audioWorklet.addModule(u),this.spec&&this.setCar(this.spec);for(let e of[`c_hallo`,`n_start`])this.load(e)}setMix(e){Object.assign(this.mix,e),this.ctx&&(this.out.gain.value=this.mix.master,this.relay.gain.value=this.mix.master*1.8,this.eng.gain.value=this.mix.engine,this.world.gain.value=this.mix.world,this.voice.gain.value=this.mix.voice)}setCar(e){if(this.spec=e,this.ctx){this.engine?.disconnect(),this.engFilter?.disconnect();try{this.engine=new AudioWorkletNode(this.ctx,`engine`,{outputChannelCount:[1],processorOptions:{cylinders:e.cylinders||1,kind:e.drive===`ev`?`ev`:e.fuel===`Diesel`?`diesel`:`petrol`,sport:e.id===`falke`||e.id===`albatros`}})}catch{this.engine=null;return}this.engFilter=this.ctx.createBiquadFilter(),this.engFilter.type=`lowpass`,this.engFilter.frequency.value=1500,this.engine.connect(this.engFilter).connect(this.eng)}}update(e){let t=this.ctx;if(!t||t.state!==`running`)return;let n=t.currentTime,r=(e,t,r=.05)=>e?.setTargetAtTime(t,n,r),i=this.engine?.parameters;r(i?.get(`rpm`),e.rpm,.02),r(i?.get(`load`),e.load,.03),r(i?.get(`on`),e.on||e.rpm>60?1:0,.05),r(i?.get(`speed`),Math.abs(e.v),.05),r(this.engFilter?.frequency,this.outside?5200:1900+1700*Math.max(0,e.load)+e.rpm*.12);let a=Math.abs(e.v),o=this.loops,s=this.outside?1.6:1;r(o.tyre.gain.gain,X(a/30,0,1)**1.2*.5*s*(e.cobble?1.7:1)),r(o.tyre.filter.frequency,160+a*12+(e.cobble?120:0)),r(o.rumble.gain.gain,e.cobble?X(a/9,0,1)*.55:e.rough*X(a/4,0,1)*.9),r(o.wind.gain.gain,(a/38)**2*.35),r(o.wind.filter.frequency,350+a*22),r(o.spray.gain.gain,e.wet*X(a/22,0,1)*.12),r(o.rain.gain.gain,e.wet*(this.outside?.11:.035),.4),r(o.rainroof.gain.gain,this.outside?0:e.wet*.16,.4),r(o.city.gain.gain,.07,.5);let c=Math.max(e.slip,e.spin);r(o.skid.gain.gain,c*X(a/4+e.spin,0,1)*.55*(1-e.wet*.7),.03),r(o.skid.filter.frequency,780+a*14+c*160),r(o.brake.gain.gain,e.brake>.15&&a>.3&&a<3.5?e.brake*.035:0,.06),r(this.horn.gain,e.horn?.22:0,.012);let l=t.listener,u=Math.cos(e.lookA),d=Math.sin(e.lookA);l.forwardX?(l.positionX.value=e.x,l.positionZ.value=e.z,l.positionY.value=1.2,l.forwardX.value=u,l.forwardZ.value=d,l.forwardY.value=0,l.upX.value=0,l.upY.value=1,l.upZ.value=0):(l.setPosition(e.x,1.2,e.z),l.setOrientation(u,0,d,0,1,0));let f=e.traffic?e.traffic.vehicles.filter(e=>e.kind!==`bike`).map(t=>({q:t,d:Math.hypot(t.x-e.x,t.z-e.z)})).filter(e=>e.d<75).sort((e,t)=>e.d-t.d).slice(0,this.cars.length):[],p=new Set(f.map(e=>e.q));for(let e of this.cars)e.owner&&!p.has(e.owner)&&(e.owner=null,r(e.gain.gain,0,.1));for(let{q:e}of f){let t=this.cars.find(t=>t.owner===e);if(!t){if(!(t=this.cars.find(e=>!e.owner)))continue;t.owner=e}let n=e.kind===`kolibri`||e.kind===`albatros`,i=e.kind===`bus`||e.kind===`truck`,a=e.kind===`tram`;t.pan.positionX.value=e.x,t.pan.positionZ.value=e.z,t.pan.positionY.value=.6,r(t.gain.gain,(.1+e.v*.045+(i?.12:0)+(a?e.v*.05:0))*(this.outside?1.5:.8),.12),r(t.filter.frequency,(a?220:260)+e.v*(a?60:45),.1),r(t.sub.gain,n||a?.01:i?.5:.28),r(t.osc.frequency,a?60+e.v*22:(i?24:32)+e.v*9%60+e.acc*3,.1),e.honk>.98&&(e.honk=.97,this.beepAt(e.x,e.z,a))}let m=e.traffic?.vehicles.find(e=>e.siren);this.siren&&(r(this.siren.gain.gain,m?.35:0,.1),m&&(this.siren.pan.positionX.value=m.x,this.siren.pan.positionZ.value=m.z)),e.v<25&&Math.random()<.0022&&!e.wet&&this.bird(e.x+Math.random()*30-15,e.z+Math.random()*30-15)}silence(){for(let e of Object.values(this.loops))e.gain.gain.value=0;for(let e of this.cars)e.gain.gain.value=0,e.owner=null;this.siren&&(this.siren.gain.gain.value=0),this.horn&&(this.horn.gain.value=0),this.engine?.parameters.get(`on`).setValueAtTime(0,this.ctx.currentTime),this.engine?.parameters.get(`rpm`).setValueAtTime(0,this.ctx.currentTime)}tone(e,t,n,r,i=`sine`,a=0,o=this.fx){let s=this.ctx;if(!s)return;let c=s.currentTime+a,l=s.createOscillator();l.type=i,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(1,t),c+n);let u=s.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+.004),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(u).connect(o),l.start(c),l.stop(c+n+.02)}burst(e,t,n,r,i=0,a=`bandpass`,o=this.fx){let s=this.ctx;if(!s)return;let c=s.currentTime+i,l=s.createBufferSource();l.buffer=this.noise;let u=s.createBiquadFilter();u.type=a,u.frequency.value=e,u.Q.value=t;let d=s.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(r,c+.003),d.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(u).connect(d).connect(o),l.start(c,Math.random()*2),l.stop(c+n+.02)}tick(e){let t=this.relay;this.burst(e?2400:1600,2.5,.05,1.5,0,`bandpass`,t),this.tone(e?1150:760,e?850:560,.045,.34,`triangle`,0,t),this.tone(e?330:250,180,.04,.22,`sine`,0,t)}gear(e){this.burst(320,1.4,.07,.9),this.tone(150,70,.08,.5,`triangle`),this.burst(1700,3,.03,e?.5:.25,.055),this.tone(e?260:190,90,.06,.4,`triangle`,.06)}clutch(e){this.burst(e?260:340,1,e?.09:.06,.22),e||this.tone(95,60,.05,.12)}grind(){if(this.ctx)for(let e=0;e<16;e++)this.burst(1500+e%3*420,7,.03,.75,e*.028),this.tone(210+e%2*40,160,.026,.2,`sawtooth`,e*.028)}selector(){this.burst(900,2,.03,.4),this.tone(210,120,.05,.3,`triangle`,.02)}autoshift(){this.tone(70,48,.09,.14)}starter(e){for(let e=0;e<9;e++)this.tone(118+e%2*12,84,.085,.28,`sawtooth`,e*.09),this.burst(700,1.4,.07,.22,e*.09);e&&this.tone(60,130,.35,.35,`sawtooth`,.82)}evStart(){[523,659,988].forEach((e,t)=>this.tone(e,e,.5,.12,`sine`,t*.12))}evStop(){[988,659,440].forEach((e,t)=>this.tone(e,e,.4,.09,`sine`,t*.1))}engineOff(){this.tone(80,28,.4,.4,`triangle`),this.burst(120,1,.3,.4)}stall(){for(let e=0;e<4;e++)this.tone(70-e*8,30,.1,.7,`triangle`,e*.095),this.burst(130,1.2,.09,.8,e*.095)}handbrake(e,t){if(t)this.tone(e?190:260,e?260:170,.55,.09,`sawtooth`);else if(e)for(let e=0;e<7;e++)this.burst(2300+e*90,6,.018,.65,e*.04);else this.burst(1500,3,.025,.6),this.burst(300,1.5,.08,.6,.07)}belt(e){this.burst(1100,1.2,.25,.1),this.burst(2900,4,.03,.7,e?.27:0),this.tone(900,500,.025,.2,`square`,e?.27:0)}switch(){this.burst(1800,4,.02,.4)}chime(){this.tone(880,880,.4,.14),this.tone(660,660,.5,.12,`sine`,.2)}beltWarn(){this.tone(1050,1050,.13,.13,`triangle`)}faultTone(e){e?(this.tone(330,320,.22,.3,`square`),this.tone(220,210,.4,.3,`square`,.2)):this.tone(440,330,.28,.26,`triangle`)}goodTone(){this.tone(659,659,.16,.14),this.tone(988,988,.3,.14,`sine`,.1)}success(){[523,659,784,1047].forEach((e,t)=>this.tone(e,e,.5,.18,`triangle`,t*.13))}fail(){[392,349,294].forEach((e,t)=>this.tone(e,e*.98,.45,.2,`triangle`,t*.2))}crash(e){if(this.burst(180,.7,.4,1.2*e,0,`lowpass`),this.burst(2400,.7,.5,.8*e,.02),this.tone(95,35,.35,+e,`triangle`),e>.5)for(let e=0;e<12;e++)this.tone(2500+Math.random()*3500,2e3,.12,.05,`sine`,.06+Math.random()*.4)}bump(e){this.tone(75,40,.12,.7*e,`triangle`),this.burst(200,1,.08,.6*e,0,`lowpass`)}abs(){this.tone(48,40,.035,.6,`square`)}wiper(){this.burst(520,1.6,.45,.13),this.tone(120,95,.4,.03,`sawtooth`)}click(){this.tone(1400,1100,.03,.08,`triangle`)}place(e,t){let n=this.ctx.createPanner();return n.refDistance=7,n.positionX.value=e,n.positionZ.value=t,n.connect(this.world),n}beepAt(e,t,n){let r=this.place(e,t);if(n)for(let e=0;e<4;e++)this.tone(1480,1470,.5,.5,`sine`,e*.17,r),this.tone(2950,2940,.25,.2,`sine`,e*.17,r);else this.tone(405,405,.55,.45,`sawtooth`,0,r),this.tone(505,505,.55,.35,`sawtooth`,0,r)}tramDoors(e,t){let n=this.place(e,t);for(let e=0;e<3;e++)this.tone(1100,1100,.12,.2,`sine`,e*.24,n);this.burst(900,.8,.5,.25,.7,`bandpass`,n)}bird(e,t){let n=this.place(e,t),r=2600+Math.random()*1600,i=2+Math.floor(Math.random()*5);for(let e=0;e<i;e++)this.tone(r*(1+Math.random()*.2),r*(.8+Math.random()*.5),.07+Math.random()*.06,.14,`sine`,e*.13,n)}load(e){let t=this.buffers.get(e);return t||(t=fetch(`./voice/${e}.mp3`).then(e=>e.ok?e.arrayBuffer():Promise.reject(Error(String(e.status)))).then(e=>this.ctx.decodeAudioData(e)).catch(()=>null),this.buffers.set(e,t)),t}say(e,t=!1){!this.ctx||this.mix.voice<=0||(t&&(this.queue.length=0,this.current?.stop()),this.queue.includes(e)||this.queue.length>2||(this.queue.push(e),this.pump()))}async pump(){if(!this.speaking){for(this.speaking=!0;this.queue.length;){let e=this.queue.shift(),t=await this.load(e);if(!t)continue;let n=this.ctx;this.eng.gain.setTargetAtTime(this.mix.engine*.5,n.currentTime,.1),this.world.gain.setTargetAtTime(this.mix.world*.5,n.currentTime,.1),await new Promise(e=>{let r=n.createBufferSource();r.buffer=t,r.connect(this.voice),r.onended=()=>e(),r.start(),this.current=r}),this.current=null,this.eng.gain.setTargetAtTime(this.mix.engine,n.currentTime,.25),this.world.gain.setTargetAtTime(this.mix.world,n.currentTime,.25)}this.speaking=!1}}hush(){this.queue.length=0,this.current?.stop()}},f=1e3,p=1001,m=1002,h=1003,g=1004,_=1005,v=1006,y=1007,b=1008,x=1009,S=1010,C=1011,w=1012,T=1013,E=1014,D=1015,O=1016,k=1017,A=1018,j=1020,M=35902,N=35899,P=1021,F=1022,ee=1023,I=1026,te=1027,ne=1028,re=1029,ie=1030,L=1031,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,st=37821,R=36492,ct=36494,lt=36495,ut=36283,z=36284,dt=36285,B=36286,V=2300,ft=2301,pt=2302,mt=2303,ht=2400,gt=2401,_t=2402,vt=3200,yt=`srgb`,bt=`srgb-linear`,xt=`linear`,St=`srgb`,Ct=7680,wt=35044,Tt=35048,Et=2e3;function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var tn={};function nn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function an(...e){let t=e.join(` `);t in tn||(tn[t]=!0,H(...e))}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log2(e))}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new K,_n=new hn,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return an(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return an(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return an(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new q,yn=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:bt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=en(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new K,ir=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=p,i=p,a=v,o=b,s=ee,c=x,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=dn(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case f:e.x-=Math.floor(e.x);break;case p:e.x=e.x<0?0:1;break;case m:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case f:e.y-=Math.floor(e.y);break;case p:e.y=e.y<0?0:1;break;case m:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:v,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:v,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new K,dr=new J,fr=new K(0,0,0),pr=new K(1,1,1),mr=new K,hr=new K,gr=new K,_r=new J,vr=new hn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new K,Cr=new hn,wr=new J,Tr=new K,Er=new K,ei=new K,ti=new hn,ni=new K(1,0,0),ri=new K(0,1,0),ii=new K(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new yr,r=new hn,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new q}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new K(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=hi[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return xn.workingToColorSpace(yi.copy(this),e),Math.round(W(yi.r*255,0,255))*65536+Math.round(W(yi.g*255,0,255))*256+Math.round(W(yi.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=yt){xn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=fn(gi.h,_i.h,t),r=fn(gi.s,_i.s,t),i=fn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new Y;Y.NAMES=hi;var bi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new K,ea=new K,ta=new K,na=new K,ra=new K,ia=new K,aa=new ar,oa=new ar,sa=new ar,ca=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new K,new K,new K,new K,new K,new K,new K,new K],da=new K,fa=new la,pa=new K,ma=new K,ha=new K,ga=new K,_a=new K,va=new K,ya=new K,ba=new K,xa=new K,Sa=new K,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new K,Ea=new G,eo=0,to=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wt,this.updateRanges=[],this.gpuType=D,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new la,oo=new K,so=new K,co=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new J,fo=new di,po=new K,mo=new la,ho=new la,go=new K,_o=new K,vo=new K,yo=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new io(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=new K,xo=new K,So=new q,Co=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ct,this.stencilZFail=Ct,this.stencilZPass=Ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=new K,es=new K,ts=new K,ns=new K,t=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Eo.copy(this.origin).addScaledVector(this.direction,t),Eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){es.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ts),o=ns.dot(this.direction),s=-ns.dot(ts),c=ns.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(es).addScaledVector(ts,d),f}intersectSphere(e,t){if(e.radius<0)return null;Eo.subVectors(e.center,this.origin);let n=Eo.dot(this.direction),r=Eo.dot(Eo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Eo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,L=M-F*N,ae=ie*re-L*ne,oe=I*L-te*ie,se=ne*te-re*I;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=ee*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=new J,as=new t,os=new co,ss=new K,cs=new K,ls=new K,us=new K,ds=new K,fs=new K,ps=new K,ms=new G,hs=new G,gs=new G,_s=new ar,vs=new ar,ys=new K,bs=new K,xs=class extends di{constructor(e=new yo,t=new rs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_s.fromBufferAttribute(a[e],t),o?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(n),r))}n.add(vs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),as.copy(e.ray).recast(e.near),os.containsPoint(as.origin)===!1&&(as.intersectSphere(os,ss)===null||as.origin.distanceToSquared(ss)>(e.far-e.near)**2)||(is.copy(i).invert(),as.copy(e.ray).applyMatrix4(is),(n.boundingBox===null||as.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ss(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cs),e.getVertexAttribute(`position`,c,ls),e.getVertexAttribute(`position`,l,us);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}(e,t,n,r,cs,ls,us,ys);if(u){let t=new K;ca.getBarycoord(ys,cs,ls,us,t),i&&(e.getVertexAttribute(`uv`,s,ms),e.getVertexAttribute(`uv`,c,hs),e.getVertexAttribute(`uv`,l,gs),u.uv=new G().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ms),e.getVertexAttribute(`uv1`,c,hs),e.getVertexAttribute(`uv1`,l,gs),u.uv1=new G().addScaledVector(ms,t.x).addScaledVector(hs,t.y).addScaledVector(gs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ds),e.getVertexAttribute(`normal`,c,fs),e.getVertexAttribute(`normal`,l,ps),u.normal=new K().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ca.getNormal(cs,ls,us,n.normal),u.face=n,u.barycoord=t}return u}var Cs=class extends ir{constructor(e=null,t=1,n=1,r,i,a,o,s,c=h,l=h,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ws=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new J,Es=new J,ec=[],tc=new la,nc=new J,rc=new xs,ic=new co,ac=class extends xs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),tc.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ic.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ic)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rc.geometry=this.geometry,rc.material=this.material,rc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(n),e.ray.intersectsSphere(ic)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ts),Es.multiplyMatrices(n,Ts),rc.matrixWorld=Es,rc.raycast(e,ec);for(let e=0,n=ec.length;e<n;e++){let n=ec[e];n.instanceId=i,n.object=this,t.push(n)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(r*this.count),r,this.count,ne,D));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oc=new co,sc=new G(.5,.5),cc=new K,lc=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oc)}intersectsSprite(e){return oc.center.set(0,0,0),oc.radius=.7071067811865476+sc.distanceTo(e.center),oc.applyMatrix4(e.matrixWorld),this.intersectsSphere(oc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=new J,dc=class e{constructor(){this.coordinateSystem=Et,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new lc),n[e].setFromProjectionMatrix(uc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fc=class extends To{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new K,mc=new K,hc=new J,gc=new t,_c=new co,vc=new K,yc=new K,bc=class extends di{constructor(e=new yo,t=new fc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)pc.fromBufferAttribute(t,e-1),mc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=pc.distanceTo(mc);e.setAttribute(`lineDistance`,new io(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),_c.radius+=i,e.ray.intersectsSphere(_c)===!1)return;hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=xc(this,e,gc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=xc(this,e,gc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=xc(this,e,gc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=xc(this,e,gc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(pc.fromBufferAttribute(s,i),mc.fromBufferAttribute(s,a),n.distanceSqToSegment(pc,mc,vc,yc)>r)return;vc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(vc);if(!(c<t.near||c>t.far))return{distance:c,point:yc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Sc=new K,Cc=new K,wc=class extends bc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Sc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Sc.distanceTo(Cc);e.setAttribute(`lineDistance`,new io(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Tc=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},el=class extends ir{constructor(e,t,n=E,r,i,a,o=h,s=h,c,l=I,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends el{constructor(e,t=E,n=301,r,i,a=h,o=h,s,c=I){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},il=class e extends yo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new io(a,3)),this.setAttribute(`normal`,new io(o,3)),this.setAttribute(`uv`,new io(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},al=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class e extends al{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cl=class extends sl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends cl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ul=new K,dl=new K,fl=new r,pl=new r,ml=new r,hl=class extends sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(dl.subVectors(n[0],n[1]).add(n[0]),s=dl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ul.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ul),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ml.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ml.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fl.calc(o),pl.calc(o),ml.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _l(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var yl=class extends sl{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vl(e,n.x,r.x,i.x,a.x),vl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends sl{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vl(e,n.x,r.x,i.x,a.x),vl(e,n.y,r.y,i.y,a.y),vl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends sl{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends sl{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends sl{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(_l(e,n.x,r.x,i.x),_l(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends sl{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(_l(e,n.x,r.x,i.x),_l(e,n.y,r.y,i.y),_l(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends sl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gl(a,o.x,s.x,c.x,l.x),gl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},El=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:hl,CubicBezierCurve:yl,CubicBezierCurve3:bl,EllipseCurve:cl,LineCurve:xl,LineCurve3:Sl,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:wl,SplineCurve:Tl}),eu=class extends sl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new El[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new El[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},tu=class extends eu{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xl(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cl(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new yl(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new cl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nu=class extends tu{constructor(e){super(e),this.uuid=dn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new tu().fromJSON(n))}return this}};function ru(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=iu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=iu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hu(o))}i.sort(du);for(let e=0;e<i.length;e++)n=fu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ou(a,o,n,s,c,l,0),o}function iu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Eu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Eu(i/r|0,e[i],e[i+1],a);return a&&bu(a,a.next)&&(ed(a),a=a.next),a}function au(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bu(n,n.next)||yu(n.prev,n,n.next)===0)){if(ed(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ou(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=mu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cu(e,r,i,a):su(e))t.push(c.i,e.i,l.i),ed(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lu(au(e),t),ou(e,t,n,r,i,a,2)):o===2&&uu(e,t,n,r,i,a):ou(au(e),t,n,r,i,a,1);break}}}function su(e){let t=e.prev,n=e.next;if(yu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_u(r,o,i,s,a,c,p.x,p.y)&&yu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cu(e,t,n,r){let i=e.prev,a=e.next;if(yu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=mu(f,p,t,n,r),_=mu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_u(o,l,s,u,c,d,v.x,v.y)&&yu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_u(o,l,s,u,c,d,y.x,y.y)&&yu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_u(o,l,s,u,c,d,v.x,v.y)&&yu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_u(o,l,s,u,c,d,y.x,y.y)&&yu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bu(r,i)&&xu(r,n,n.next,i)&&wu(r,i)&&wu(i,r)&&(t.push(r.i,n.i,i.i),ed(n),ed(n.next),n=e=i),n=n.next}while(n!==e);return au(n)}function uu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vu(o,e)){let s=Tu(o,e);o=au(o,o.next),s=au(s,s.next),ou(o,t,n,r,i,a,0),ou(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function du(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function fu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bu(e,n))return n;do{if(bu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Tu(n,e);return au(r,r.next),au(n,n.next)}function pu(e,t){return yu(e.prev,e,t.prev)<0&&yu(t.next,e,e.next)<0}function mu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _u(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gu(e,t,n,r,i,a,o,s)}function vu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wu(e,t)&&wu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yu(e.prev,e,t.prev)||yu(e,t.prev,t))||bu(e,t)&&yu(e.prev,e,e.next)>0&&yu(t.prev,t,t.next)>0)}function yu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bu(e,t){return e.x===t.x&&e.y===t.y}function xu(e,t,n,r){let i=Cu(yu(e,t,n)),a=Cu(yu(e,t,r)),o=Cu(yu(n,r,e)),s=Cu(yu(n,r,t));return!!(i!==a&&o!==s||i===0&&Su(e,n,t)||a===0&&Su(e,r,t)||o===0&&Su(n,e,r)||s===0&&Su(n,t,r))}function Su(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cu(e){return e>0?1:e<0?-1:0}function wu(e,t){return yu(e.prev,e,e.next)<0?yu(e,t,e.next)>=0&&yu(e,e.prev,t)>=0:yu(e,t,e.prev)<0||yu(e,e.next,t)<0}function Tu(e,t){let n=td(e.i,e.x,e.y),r=td(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Eu(e,t,n,r){let i=td(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ed(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function td(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var nd=class{static triangulate(e,t,n=2){return ru(e,t,n)}},rd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];id(e),ad(n,e);let a=e.length;t.forEach(id);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ad(n,t[e]);let o=nd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function id(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ad(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var od=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sd=class e extends yo{constructor(e=new nu([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new io(r,3)),this.setAttribute(`normal`,new io(i,3)),this.setAttribute(`uv`,new io(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;rd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];rd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=rd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},cd=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ld(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(dd(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(dd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ud(e){let t={};for(let n=0;n<e.length;n++){let r=ld(e[n]);for(let e in r)t[e]=r[e]}return t}function dd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var pd={clone:ld,merge:ud},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gd=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ld(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_d=class extends gd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vd=class extends To{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yd=class extends vd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return W(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){an(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bd=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xd=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Td=class extends wd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ed=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ef=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tf=class extends wd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=af(n,t,g,y,r);i[p]=nf(x,o,_,b,m)}return i}};function nf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function af(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var of=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Sd(t,this.TimeBufferType),this.values=Sd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sd(e.times,Array),values:Sd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cd(e.settings)&&(n.settings={inTangents:Sd(e.settings.inTangents,Array),outTangents:Sd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case V:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return V;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cd(this.settings)&&(sf(this.settings.inTangents,e),sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cd(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}of.prototype.ValueTypeName=``,of.prototype.TimeBufferType=Float32Array,of.prototype.ValueBufferType=Float32Array,of.prototype.DefaultInterpolation=ft;var lf=class extends of{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`bool`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=V,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`color`;var df=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName=`number`;var ff=class extends wd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}};pf.prototype.ValueTypeName=`quaternion`,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends of{constructor(e,t,n){super(e,t,n)}};mf.prototype.ValueTypeName=`string`,mf.prototype.ValueBufferType=Array,mf.prototype.DefaultInterpolation=V,mf.prototype.InterpolantFactoryMethodLinear=void 0,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`vector`;var gf=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_f=class extends gf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vf=new J,yf=new K,bf=new K,xf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=x,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sf=new K,Cf=new hn,wf=new K,Tf=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=Et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sf,Cf,wf),wf.x===1&&wf.y===1&&wf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,Cf,wf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sf,Cf,wf),wf.x===1&&wf.y===1&&wf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,Cf,wf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ef=new K,ep=new G,tp=new G,np=class extends Tf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ef.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ef.x,Ef.y).multiplyScalar(-e/Ef.z),Ef.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ef.x,Ef.y).multiplyScalar(-e/Ef.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rp=class extends xf{constructor(){super(new np(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=un*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ip=class extends gf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new rp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ap=class extends xf{constructor(){super(new np(90,1,.5,500)),this.isPointLightShadow=!0}},op=class extends gf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sp=class extends Tf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cp=class extends xf{constructor(){super(new sp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lp=class extends gf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new cp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},up=-90,dp=1,fp=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new np(up,dp,e,t);r.layers=this.layers,this.add(r);let i=new np(up,dp,e,t);i.layers=this.layers,this.add(i);let a=new np(up,dp,e,t);a.layers=this.layers,this.add(a);let o=new np(up,dp,e,t);o.layers=this.layers,this.add(o);let s=new np(up,dp,e,t);s.layers=this.layers,this.add(s);let c=new np(up,dp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pp=class extends np{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mp=RegExp(`[\\[\\]\\.:\\/]`,`g`),hp=`[^\\[\\]\\.:\\/]`,gp=`((?:WC+[\\/:])*)`.replace(`WC`,hp),_p=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hp),vp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hp),yp=RegExp(`^`+gp+`([^\\[\\]:\\/]+)?`+_p+vp+`$`),bp=[`material`,`materials`,`bones`,`map`],xp=[`__proto__`,`constructor`,`prototype`],Sp=class{constructor(e,t,n){let r=n||Cp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(mp,``)}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);bp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(xp.includes(r)||xp.includes(n.objectIndex)||xp.includes(i)||xp.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function wp(e,t,n,r){let i=function(e){switch(e){case x:case S:return{byteLength:1,components:1};case w:case C:case O:return{byteLength:2,components:1};case k:case A:return{byteLength:2,components:4};case E:case T:case D:return{byteLength:4,components:1};case M:case N:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case P:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case ie:case L:return e*t*2/i.components*i.byteLength;case F:return e*t*3/i.components*i.byteLength;case ee:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case R:case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ut:case z:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dt:case B:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Cp.Composite=Sp,Cp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cp.prototype.GetterByBindingType=[Cp.prototype._getValue_direct,Cp.prototype._getValue_array,Cp.prototype._getValue_arrayElement,Cp.prototype._getValue_toArray],Cp.prototype.SetterByBindingTypeAndVersioning=[[Cp.prototype._setValue_direct,Cp.prototype._setValue_direct_setNeedsUpdate,Cp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cp.prototype._setValue_array,Cp.prototype._setValue_array_setNeedsUpdate,Cp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cp.prototype._setValue_arrayElement,Cp.prototype._setValue_arrayElement_setNeedsUpdate,Cp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cp.prototype._setValue_fromArray,Cp.prototype._setValue_fromArray_setNeedsUpdate,Cp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ep(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},em=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rl(5,5,5),i=new gd({name:`CubemapFromEquirect`,uniforms:ld(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=v),new fp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fp(1,10,null),this._boxMesh=new xs(new rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nm(e,t,n){return new em(e,{minFilter:b,generateMipmaps:t,type:O,colorSpace:bt,depthBuffer:n})}function rm(e,t,n){return new gd({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function im(e){return rm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function am(e){return rm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var om=256,sm=256,cm=512,lm=class{constructor(e){this._cubeMapGenerator=new tm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),om),o=Math.min(2*a,sm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nm(a,!1,!1),n.texture.minFilter=v);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),sm),cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},um={basic:{uniforms:ud([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:ud([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:ud([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:ud([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:ud([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Y(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:ud([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:ud([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:ud([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:ud([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:ud([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:ud([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:ud([$.common,$.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:ud([$.lights,$.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};um.physical={uniforms:ud([um.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var dm={r:0,b:0,g:0},fm=new J,pm=new q;pm.set(-1,0,0,0,1,0,0,0,1);function mm(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(dm,fd(e)),n.buffers.color.setClear(dm.r,dm.g,dm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new xs(new rl(1,1,1),new gd({name:`BackgroundCubeMaterial`,uniforms:ld(um.backgroundCube.uniforms),vertexShader:um.backgroundCube.vertexShader,fragmentShader:um.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pm),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xs(new od(2,2),new gd({name:`BackgroundMaterial`,uniforms:ld(um.background.uniforms),vertexShader:um.background.vertexShader,fragmentShader:um.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function hm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _m(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ym=256,bm=3,xm=20,Sm=256,Cm=16,wm=3,Tm=new K,Em=new Y,eh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Em));let h=new fp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ym,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ym:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nm(e,!1,!1),n=Math.log2(e)-bm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=rm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function th(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new em(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function nh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ih(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ah(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function oh(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cr(h,p,m,u);g.type=D,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ch={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lh(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new io([0,2,0,0,2,0],2));let d=new _d({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xs(u,d),p=new sp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sr(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new el(t,n),a===!0&&(l.format=te,l.type=j)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ch[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var uh=new ir,dh=new el(1,1),fh=new tl(1),ph=new cr,mh=new e,hh=new Tc,gh=[],_h=[],vh=new Float32Array(16),yh=new Float32Array(9),bh=new Float32Array(4);function xh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gh[i];if(a===void 0&&(a=new Float32Array(i),gh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ch(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wh(e,t){let n=_h[t];n===void 0&&(n=new Int32Array(t),_h[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2fv(this.addr,t),Ch(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sh(n,t))return;e.uniform3fv(this.addr,t),Ch(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4fv(this.addr,t),Ch(n,t)}}function ng(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;bh.set(r),e.uniformMatrix2fv(this.addr,!1,bh),Ch(n,r)}}function rg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;yh.set(r),e.uniformMatrix3fv(this.addr,!1,yh),Ch(n,r)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;vh.set(r),e.uniformMatrix4fv(this.addr,!1,vh),Ch(n,r)}}function ag(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2iv(this.addr,t),Ch(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sh(n,t))return;e.uniform3iv(this.addr,t),Ch(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4iv(this.addr,t),Ch(n,t)}}function lg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2uiv(this.addr,t),Ch(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sh(n,t))return;e.uniform3uiv(this.addr,t),Ch(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4uiv(this.addr,t),Ch(n,t)}}function pg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?pg(dh):uh,n.setTexture2D(t||a,i)}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mh,i)}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?pg(fh):hh,n.setTextureCube(t||a,i)}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ph,i)}function vg(e,t){e.uniform1fv(this.addr,t)}function yg(e,t){let n=xh(t,this.size,2);e.uniform2fv(this.addr,n)}function bg(e,t){let n=xh(t,this.size,3);e.uniform3fv(this.addr,n)}function xg(e,t){let n=xh(t,this.size,4);e.uniform4fv(this.addr,n)}function Sg(e,t){let n=xh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cg(e,t){let n=xh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wg(e,t){let n=xh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tg(e,t){e.uniform1iv(this.addr,t)}function Eg(e,t){e.uniform2iv(this.addr,t)}function e_(e,t){e.uniform3iv(this.addr,t)}function t_(e,t){e.uniform4iv(this.addr,t)}function n_(e,t){e.uniform1uiv(this.addr,t)}function r_(e,t){e.uniform2uiv(this.addr,t)}function i_(e,t){e.uniform3uiv(this.addr,t)}function a_(e,t){e.uniform4uiv(this.addr,t)}function o_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i),o;Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pg(dh):uh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i);Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mh,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i),o;Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?pg(fh):hh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i);Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ph,a[e])}var u_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Th;case 35664:return Eh;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return rg;case 35676:return ig;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return sg;case 35669:case 35673:return cg;case 5125:return lg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}(t.type)}},d_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return vg;case 35664:return yg;case 35665:return bg;case 35666:return xg;case 35674:return Sg;case 35675:return Cg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return r_;case 36295:return i_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}(t.type)}},f_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p_=/(\w+)(\])?(\[|\.)?/g;function m_(e,t){e.seq.push(t),e.map[t.id]=t}function h_(e,t,n){let r=e.name,i=r.length;for(p_.lastIndex=0;;){let a=p_.exec(r),o=p_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m_(n,l===void 0?new u_(s,e,t):new d_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f_(s),m_(n,e)),n=e}}}var g_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function __(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v_=37297,y_=0,b_=new q;function x_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var S_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},C_=new K;function w_(e){return e!==``}function T_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function t1(e){return e.replace(e1,n1)}function n1(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t1(n)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i1(e){return e.replace(r1,a1)}function a1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var s1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c1={302:`ENVMAP_MODE_REFRACTION`},l1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(g+=`
`)):(h=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w_).join(`
`),g=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=S_[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(b_,xn.workingColorSpace,e);let t=`mat3( ${b_.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case xt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(C_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${C_.x.toFixed(4)}, ${C_.y.toFixed(4)}, ${C_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w_).join(`
`)),o=t1(o),o=T_(o,n),o=E_(o,n),s=t1(s),s=T_(s,n),s=E_(s,n),o=i1(o),s=i1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=__(i,i.VERTEX_SHADER,v),x=__(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=x_(i,b,`vertex`),n=x_(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d1=0,f1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p1(e),t.set(e,n)),n}},p1=class{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}};function m1(e,t,n,r,i,a){let o=new br,s=new f1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=um[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,R=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?lt.length-1:null,envMapSize:te?lt[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=um[t];n=pd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g1),r.length>1&&r.sort(t||_1),i.length>1&&i.sort(t||_1)}}}function y1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v1,e.set(t,[i])):n>=r.length?(i=new v1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var x1=0;function S1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function C1(e){let t=new b1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(S1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=x1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function w1(e){let t=new C1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function T1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new w1(e),t.set(n,[a])):r>=i.length?(a=new w1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],n0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],r0=new J,i0=new K,a0=new K;function o0(e,t,n){let r=new lc,i=new G,a=new G,o=new ar,s=new bd,c=new xd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:E1,fragmentShader:e0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new yo;m.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new xs(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new sr(i.x,i.y,{format:ie,type:O,minFilter:v,magFilter:v,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new el(i.x,i.y,D),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=I,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h}else l.isPointLight?(d.map=new em(i.x),d.map.depthTexture=new tl(i.x,E)):(d.map=new sr(i.x,i.y),d.map.depthTexture=new el(i.x,i.y,E)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=I,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=v,d.map.depthTexture.magFilter=v):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),i0.setFromMatrixPosition(l.matrixWorld),e.position.copy(i0),a0.copy(e.position),a0.add(t0[t]),e.up.copy(n0[t]),e.lookAt(a0),e.updateMatrixWorld(),n.makeTranslation(-i0.x,-i0.y,-i0.z),r0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(r0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:ie,type:O}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function s0(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new ar().fromArray(F),te=new ar().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function c0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function D(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xt:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,ee),F(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function re(t){t.removeEventListener(`dispose`,I),F(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let L=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xn.getPrimaries(xn.workingColorSpace),r=o.colorSpace===``?null:xn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===te,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let se={[f]:e.REPEAT,[p]:e.CLAMP_TO_EDGE,[m]:e.MIRRORED_REPEAT},ce={[h]:e.NEAREST,[g]:e.NEAREST_MIPMAP_NEAREST,[_]:e.NEAREST_MIPMAP_LINEAR,[v]:e.LINEAR,[y]:e.LINEAR_MIPMAP_NEAREST,[b]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&an(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=h,s=s!==1003&&s!==1006&&a.mipmaps.length>0?g:h),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=o.colorSpace===``?null:xn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=N(o,r);if(o.isDepthTexture)h=M(o.format===te,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=wp(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=wp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,I),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),d.clear()}}function l0(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var u0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,f0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gd({vertexShader:u0,fragmentShader:d0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new od(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p0=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new f0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],C=new G,w=null,T=null,D=new np;D.viewport=new ar;let O=new np;O.viewport=new ar;let k=[D,O],A=new pp,M=null,N=null;function P(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=S[e];t!==null&&(S[e]=null,b[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new mi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new mi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new mi,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?te:I,a=_.stencil?j:E);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new sr(d.textureWidth,d.textureHeight,{format:ee,type:x,depthTexture:new el(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new sr(f.framebufferWidth,f.framebufferHeight,{format:ee,type:x,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(M!==A.near||N!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),M=A.near,N=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;re(A,i);for(let e=0;e<a.length;e++)re(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ie=null,L=new Tp;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new np,o.layers.enable(n),o.viewport=new ar,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=S[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},m0=new J,h0=new q;h0.set(-1,0,0,0,1,0,0,0,1);function g0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(m0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(h0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var v0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y0=null,b0=class{constructor(e={}){let{canvas:t=function(){let e=en(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=x}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=f,g=new Set([ae,L,re]),_=new Set([x,E,w,j,k,A]),y=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,D=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,ee=!1,I=null,te=null,ne=null,oe=null;this._outputColorSpace=yt;let se=0,ce=0,le=null,ue=-1,de=null,fe=new ar,pe=new ar,me=null,he=new Y(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new ar(0,0,_e,ve),Ce=new ar(0,0,_e,ve),we=!1,Te=new lc,Ee=new dc,et=!1,tt=!1,nt=new J,rt=new K,it=new ar,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let R=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,z,dt,B,V,ft,pt,mt,ht,gt,_t,vt,bt,xt,St,Ct,wt,Tt,tn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),R===null){let t=`webgl2`;if((R=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),U(`WebGLRenderer: `+e.message),e}function sn(){lt=new nh(R),lt.init(),rn=new l0(R,lt),ut=new _m(R,lt,e,rn),z=new s0(R,lt),ut.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),te=R.createFramebuffer(),ne=R.createFramebuffer(),oe=R.createFramebuffer(),dt=new ah(R),B=new h1,V=new c0(R,lt,z,B,ut,rn,dt),ft=new th(F),pt=new Ep(R),an=new hm(R,pt),mt=new rh(R,pt,dt,an),ht=new sh(R,mt,pt,an,dt),wt=new oh(R,ut,V),xt=new vm(B),gt=new m1(F,ft,lt,ut,an,xt),_t=new g0(F,B),vt=new y1,bt=new T1(lt),Ct=new mm(F,ft,z,ht,m,s),St=new o0(F,ht,ut),on=new _0(R,dt,ut,z),Tt=new gm(R,lt,dt),tn=new ih(R,lt,dt),dt.programs=gt.programs,F.capabilities=ut,F.extensions=lt,F.properties=B,F.renderLists=vt,F.shadowMap=St,F.state=z,F.info=dt}h!==1009&&(P=new lh(h,t.width,t.height,o,r,i));let cn=new p0(F,R);function ln(e){e.preventDefault(),nn(`WebGLRenderer: Context Lost.`),ee=!0}function un(){nn(`WebGLRenderer: Context Restored.`),ee=!1;let e=dt.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;sn(),dt.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function dn(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function W(e){let t=e.target;t.removeEventListener(`dispose`,W),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function fn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),et===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=cn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=g.has(t)}if(e){let e=le.texture.type,t=_.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,R.clearBufferuiv(R.COLOR,0,y)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,R.clearBufferiv(R.COLOR,0,S))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),P!==null&&P.dispose(),Ct.dispose(),vt.dispose(),bt.dispose(),V.dispose(),B.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,G),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=at),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?F.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:xn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(g=F.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=B.get(r),x=D.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;xt.setState(r,e,t)}let S=!1,w=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===u&&b.vertexTangents===d&&b.morphTargets===f&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===bn(D.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(w=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let T=b.currentProgram;(S===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):Sn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,T,b));let E=!1,k=!1,A=!1,j=T.getUniforms(),M=b.uniforms;if(z.useProgram(T.program)&&(A=k=E=!0),r.id!==ue&&(ue=r.id,k=!0),E||de!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),j.setValue(R,`projectionMatrix`,e.projectionMatrix),j.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=j.map.cameraPosition;t!==void 0&&t.setValue(R,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&j.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&j.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,A=k=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&j.setValue(R,`sunShadowMap`,x.state.sunShadowMap,V),x.state.directionalShadowMap.length>0&&j.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,V),x.state.spotShadowMap.length>0&&j.setValue(R,`spotShadowMap`,x.state.spotShadowMap,V),x.state.pointShadowMap.length>0&&j.setValue(R,`pointShadowMap`,x.state.pointShadowMap,V)),i.isSkinnedMesh){j.setOptional(R,i,`bindMatrix`),j.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),j.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(j.setOptional(R,i,`batchingTexture`),j.setValue(R,`batchingTexture`,i._matricesTexture,V),j.setOptional(R,i,`batchingIdTexture`),j.setValue(R,`batchingIdTexture`,i._indirectTexture,V),j.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&j.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&wt.update(i,n,T),(k||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,j.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(y0===null&&(y0=new Cs(v0,16,16,ie,O),y0.name=`DFG_LUT`,y0.minFilter=v,y0.magFilter=v,y0.wrapS=p,y0.wrapT=p,y0.generateMipmaps=!1,y0.needsUpdate=!0),y0)),k){if(j.setValue(R,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,A),a&&r.fog===!0&&_t.refreshFogUniforms(M,a),_t.refreshMaterialUniforms(M,r,ye,ve,D.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=C,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}g_.upload(R,Cn(b),M,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g_.upload(R,Cn(b),M,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&j.setValue(R,`center`,i.center),j.setValue(R,`modelViewMatrix`,i.modelViewMatrix),j.setValue(R,`normalMatrix`,i.normalMatrix),j.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,T),on.bind(n,T)}}return T}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,m=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),m=Math.min(m,d.count)):(f=Math.max(f,0),m=Math.min(m,c.count));let h=m-f;if(h<0||h===1/0)return;an.setup(i,r,s,n,c);let g,_=Tt;if(c!==null&&(g=pt.get(c),(_=tn).setIndex(g)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*st()),_.setMode(R.LINES)):_.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*st()),i.isLineSegments?_.setMode(R.LINES):i.isLineLoop?_.setMode(R.LINE_LOOP):_.setMode(R.LINE_STRIP)}else i.isPoints?_.setMode(R.POINTS):i.isSprite&&_.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,h,t)}else _.render(f,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),D=bt.get(n),D.init(t),N.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),I!==null&&I.updateLights(D.state.lightsArray),tt=this.localClippingEnabled,(et=xt.init(this.clippingPlanes,tt))===!0&&xt.setGlobalState(this.clippingPlanes,t),I!==null&&St.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),D=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){hn.stop()}function G(){hn.start()}let hn=new Tp;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=ht.update(e),a=e.material;a.visible&&T.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,it.z,s,t)}}else a.visible&&T.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),et===!0&&xt.setGlobalState(F.clippingPlanes,n),r&&z.viewport(fe.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function q(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?O:x,minFilter:b,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(he),(ge=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),ot&&Ct.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),et===!0&&xt.setGlobalState(F.clippingPlanes,r),vn(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(he,ge),d!==void 0&&(r.viewport=d),F.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=at);let r=B.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,W),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=gt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?hn.stop():hn.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,G),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(le===null||n)&&P.begin(F,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,le),D=bt.get(e,N.length),D.init(t),D.state.textureUnits=V.getTextureUnits(),N.push(D),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,Et,t.reversedDepth),tt=this.localClippingEnabled,et=xt.init(this.clippingPlanes,tt),T=vt.get(e,M.length),T.init(),M.push(T),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,F.sortObjects)}gn(e,t,0,F.sortObjects),T.finish(),I!==null&&I.updateLights(D.state.lightsArray),F.sortObjects===!0&&T.sort(be,xe),(ot=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Ct.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&xt.beginShadows();let i=D.state.shadowsArray;if(St.render(i,e,t),et===!0&&xt.endShadows(),(r&&P.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)q(n,r,e,i[t]);ot&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(T,e,n,n.viewport)}}else r.length>0&&q(n,r,e,t),ot&&Ct.render(e),_n(T,e,t)}le!==null&&ce===0&&(V.updateMultisampleRenderTarget(le),V.updateRenderTargetMipmap(le)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),ue=-1,de=null,N.pop(),N.length>0?(D=N[N.length-1],V.setTextureUnits(D.state.textureUnits),et===!0&&xt.setGlobalState(F.clippingPlanes,D.state.camera)):D=null,M.pop(),T=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,z.viewport(fe),z.scissor(pe),z.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=te),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(fe),z.scissor(pe),z.setScissorTest(me),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ne),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,z.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},x0=class{mesh;n=1500;constructor(){let e=new Float32Array(this.n*6),t=new Float32Array(this.n*2);for(let n=0;n<this.n;n++){let r=Math.random()*6.283,i=3+Math.random()*26,a=Math.random()*14;for(let o=0;o<2;o++)e[n*6+o*3]=Math.cos(r)*i,e[n*6+o*3+1]=a,e[n*6+o*3+2]=Math.sin(r)*i,t[n*2+o]=o}let n=new yo;n.setAttribute(`position`,new to(e,3)),n.setAttribute(`end`,new to(t,1)),this.mesh=new wc(n,new gd({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},vel:{value:new K},op:{value:.3}},vertexShader:`attribute float end; uniform float time; uniform vec3 vel; void main(){ vec3 p=position; p.y = mod(p.y - time*11., 14.) - 1.; p += end*vec3(-vel.x*.028, .42, -vel.z*.028); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float op; void main(){ gl_FragColor = vec4(.75,.8,.86,op); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}},S0=class{renderer;scene;sun=new lp(0xffffff,3);hemi=new _f(0xbfd6f0,8024672,.6);dome;pmrem;dir=new K(0,1,0);env=null;constructor(e,t){this.renderer=e,this.scene=t,e.toneMapping=4,e.shadowMap.enabled=!0,e.shadowMap.type=1,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:1,far:320}),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.dome=new xs(new cd(700,32,20),new gd({side:1,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:this.dir},dark:{value:0},wet:{value:0},haze:{value:new Y},time:{value:0}},vertexShader:`varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec3 d; uniform vec3 sunDir, haze; uniform float dark, wet, time;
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
        }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.pmrem=new eh(e),t.add(this.dome,this.sun,this.sun.target,this.hemi),t.fog=new bi(0xffffff,60,700)}set({dark:e,wet:t,sunAz:n}){let r=Z(.82,.08,X(e*1.7,0,1));this.dir.set(Math.cos(n)*Math.cos(r),Math.sin(r),Math.sin(n)*Math.cos(r));let i=X(1-Math.abs(e-.45)/.45,0,1),a=new Y(0xc3d7e8).lerp(new Y(0xd9a27c),i*.75).lerp(new Y(725280),X((e-.5)*2,0,1)).lerp(new Y(9147548).multiplyScalar(1-.88*e),t*.85),o=this.dome.material.uniforms;o.dark.value=e,o.wet.value=t,o.haze.value.copy(a);let s=this.scene.fog;s.color.copy(a),s.near=Z(90,20,t),s.far=Z(760,380,t);let c=X((e-.55)/.35,0,1);this.sun.color.set(0xfff1dc).lerp(new Y(0xff9a5c),i).lerp(new Y(9415128),c),this.sun.intensity=Z(Z(3.4,1.5,i),.3,c)*(1-.86*t),this.hemi.color.set(0xc4d8f2).lerp(new Y(5925520),c),this.hemi.intensity=Z(.55,.6,c)+t*.5*(1-c),this.renderer.toneMappingExposure=Z(.82,1.1,c);let l=new xi,u=this.dome.clone();u.position.set(0,0,0),u.scale.setScalar(.05),l.add(u);let d=new xs(new il(60,24).rotateX(-Math.PI/2),new rs({color:new Y(6973279).multiplyScalar(1-.93*e)}));d.position.y=-1,l.add(d),this.env?.dispose();let f=this.renderer.toneMapping;this.renderer.toneMapping=0,this.env=this.pmrem.fromScene(l,.02,.1,200),this.renderer.toneMapping=f,this.scene.environment=this.env.texture,this.scene.environmentIntensity=Z(.62,.9,c)}follow(e){this.dome.position.set(e.x,0,e.z);let t=.484375,n=Math.round(e.x/t)*t,r=Math.round(e.z/t)*t;this.sun.target.position.set(n,0,r),this.sun.position.set(n,0,r).addScaledVector(this.dir,150)}},C0=new K;function w0(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;C0.copy(t),C0[r]=0,C0.normalize();let l=.5*o/(o+s),u=1-C0.angleTo(e)/c;return Math.sign(C0[n])===1?u*l:s/(o+s)+l+l*(1-u)}var T0=class e extends rl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=w0(m,c,`z`,`y`,i,n),f[a+1]=1-w0(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-w0(m,c,`z`,`y`,i,n),f[a+1]=1-w0(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-w0(m,c,`x`,`z`,i,e),f[a+1]=w0(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-w0(m,c,`x`,`z`,i,e),f[a+1]=1-w0(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-w0(m,c,`x`,`y`,i,e),f[a+1]=1-w0(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=w0(m,c,`x`,`y`,i,e),f[a+1]=1-w0(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},E0=class{data=new Float32Array(45056);idx=[];n=0;push(e,t,n,r,i,a,o,s,c,l,u){if((this.n+1)*11>this.data.length){let e=new Float32Array(this.data.length*2);e.set(this.data),this.data=e}let d=this.n*11,f=this.data;return f[d]=e,f[d+1]=t,f[d+2]=n,f[d+3]=r,f[d+4]=i,f[d+5]=a,f[d+6]=o,f[d+7]=s,f[d+8]=c,f[d+9]=l,f[d+10]=u,this.n++}geometry(){let e=new yo,t=(e,t)=>{let n=new Float32Array(this.n*t);for(let r=0;r<this.n;r++)for(let i=0;i<t;i++)n[r*t+i]=this.data[r*11+e+i];return new to(n,t)};return e.setAttribute(`position`,t(0,3)),e.setAttribute(`normal`,t(3,3)),e.setAttribute(`uv`,t(6,2)),e.setAttribute(`color`,t(8,3)),e.setIndex(this.n>65535?new to(new Uint32Array(this.idx),1):new to(new Uint16Array(this.idx),1)),e}},ev=new K,tv=new K,nv=new K,rv=new K,iv=new Y,av=class{bufs=new Map;m=new J;nm=new q;stack=[];r=1;g=1;b=1;prefix=``;buf(e){let t=this.prefix+e,n=this.bufs.get(t);return n||this.bufs.set(t,n=new E0),n}color(e){return iv.set(e),this.r=iv.r,this.g=iv.g,this.b=iv.b,this}set(e){return this.m.copy(e),this.nm.getNormalMatrix(this.m),this}push(){return this.stack.push(this.m.clone()),this}pop(){return this.set(this.stack.pop())}translate(e,t,n){return this.mul(new J().makeTranslation(e,t,n))}rotY(e){return this.mul(new J().makeRotationY(e))}rotX(e){return this.mul(new J().makeRotationX(e))}rotZ(e){return this.mul(new J().makeRotationZ(e))}mul(e){return this.m.multiply(e),this.nm.getNormalMatrix(this.m),this}vert(e,t,n,r,i){return ev.set(t[0],t[1],t[2]).applyMatrix4(this.m),rv.set(n[0],n[1],n[2]).applyMatrix3(this.nm).normalize(),e.push(ev.x,ev.y,ev.z,rv.x,rv.y,rv.z,r,i,this.r,this.g,this.b)}quad(e,t,n,r,i,a=[0,0,1,1]){ev.set(...t),tv.set(...n),nv.set(...r);let o=tv.clone().sub(ev).cross(nv.clone().sub(ev));o.lengthSq()<1e-12&&(o=new K(...r).sub(new K(...t)).cross(new K(...i).sub(new K(...t)))),o.normalize();let s=[o.x,o.y,o.z],c=this.buf(e),l=this.vert(c,t,s,a[0],a[1]);return this.vert(c,n,s,a[2],a[1]),this.vert(c,r,s,a[2],a[3]),this.vert(c,i,s,a[0],a[3]),c.idx.push(l,l+1,l+2,l,l+2,l+3),this}tri(e,t,n,r,i=[[0,0],[1,0],[.5,1]]){ev.set(...t),tv.set(...n),nv.set(...r);let a=tv.clone().sub(ev).cross(nv.clone().sub(ev)).normalize(),o=[a.x,a.y,a.z],s=this.buf(e),c=this.vert(s,t,o,...i[0]);return this.vert(s,n,o,...i[1]),this.vert(s,r,o,...i[2]),s.idx.push(c,c+1,c+2),this}box(e,t,n,r,i,a,o,s=``,c=1){let l=(i-t)*c,u=(a-n)*c,d=(o-r)*c;return s.includes(`Z`)||this.quad(e,[t,n,o],[i,n,o],[i,a,o],[t,a,o],[0,0,l,u]),s.includes(`z`)||this.quad(e,[i,n,r],[t,n,r],[t,a,r],[i,a,r],[0,0,l,u]),s.includes(`X`)||this.quad(e,[i,n,o],[i,n,r],[i,a,r],[i,a,o],[0,0,d,u]),s.includes(`x`)||this.quad(e,[t,n,r],[t,n,o],[t,a,o],[t,a,r],[0,0,d,u]),s.includes(`Y`)||this.quad(e,[t,a,o],[i,a,o],[i,a,r],[t,a,r],[0,0,l,d]),s.includes(`y`)||this.quad(e,[t,n,r],[i,n,r],[i,n,o],[t,n,o],[0,0,l,d]),this}grid(e,t,n=!1,r,i){let a=t.length,o=t[0].length,s=new Float32Array(a*o*3),c=(e,t)=>{s[e*3]+=t.x,s[e*3+1]+=t.y,s[e*3+2]+=t.z};for(let e=0;e+1<a;e++)for(let r=0;r+1<o;r++){let i=t[e][r],a=t[e][r+1],s=t[e+1][r+1],l=t[e+1][r];rv.set(s[0]-i[0],s[1]-i[1],s[2]-i[2]).cross(tv.set(l[0]-a[0],l[1]-a[1],l[2]-a[2])),n&&rv.negate();let u=rv.clone();c(e*o+r,u),c(e*o+r+1,u),c((e+1)*o+r+1,u),c((e+1)*o+r,u)}let l=this.buf(e),u=l.n;for(let e=0;e<a;e++)for(let n=0;n<o;n++){let i=(e*o+n)*3,c=r?r(e,n):[n/(o-1),e/(a-1)];this.vert(l,t[e][n],[s[i],s[i+1],s[i+2]],c[0],c[1])}for(let e=0;e+1<a;e++)for(let t=0;t+1<o;t++){if(i?.(e,t))continue;let r=u+e*o+t,a=r+1,s=a+o,c=r+o;n?l.idx.push(r,s,a,r,c,s):l.idx.push(r,a,s,r,s,c)}return this}lathe(e,t,n=12,r=0,i=Math.PI*2){let a=t.map(([e,t])=>Array.from({length:n+1},(a,o)=>{let s=r+(i-r)*o/n;return[Math.sin(s)*e,t,Math.cos(s)*e]}));return this.grid(e,a)}cyl(e,t,n,r,i=10,a=t,o=!0){return this.lathe(e,[[t,n],[a,r]],i),o&&this.lathe(e,[[a,r],[1e-4,r]],i),this}tube(e,t,n,r=8,i=!1){let a=t.map(e=>new K(...e)),o=a.length,s=[],c=i?new K(0,0,1):new K(0,1,0);for(let e=0;e<o+ +!!i;e++){let t=a[e%o],l=a[i?(e+1)%o:Math.min(e+1,o-1)].clone().sub(a[i?(e-1+o)%o:Math.max(e-1,0)]).normalize();!i&&e===0&&Math.abs(l.dot(c))>.9&&(c=new K(1,0,0));let u=l.clone().cross(c).normalize(),d=u.clone().cross(l).normalize();i||(c=d),s.push(Array.from({length:r+1},(e,i)=>{let a=i/r*Math.PI*2,o=t.clone().addScaledVector(u,Math.cos(a)*n).addScaledVector(d,Math.sin(a)*n);return[o.x,o.y,o.z]}))}return this.grid(e,s,!0)}geom(e,t){let n=this.buf(e),r=t.attributes.position,i=t.attributes.normal,a=t.attributes.uv,o=n.n;for(let e=0;e<r.count;e++)this.vert(n,[r.getX(e),r.getY(e),r.getZ(e)],[i.getX(e),i.getY(e),i.getZ(e)],a?a.getX(e):0,a?a.getY(e):0);if(t.index)for(let e=0;e<t.index.count;e++)n.idx.push(o+t.index.getX(e));else for(let e=0;e<r.count;e++)n.idx.push(o+e);return this}geometries(){return new Map([...this.bufs].map(([e,t])=>[e,t.geometry()]))}geometry(e){return this.buf(e).geometry()}},ov={kiebitz:{L:3.75,W:1.7,H:1.49,wb:2.45,front:.72,R:.3,sill:.2,cowl:-.82,roofF:-.2,roofR:1.42,deck:1.78,hoodY:.76,cowlY:.96,deckY:.98,tailY:.94,roofW:.57,nose:.14,doors:4,grille:`bar`,light:`round`,clad:!1,spokes:7,rim:`#b9bec2`},falke:{L:4.35,W:1.82,H:1.36,wb:2.6,front:.86,R:.325,sill:.15,cowl:-.72,roofF:.02,roofR:.95,deck:1.92,hoodY:.7,cowlY:.9,deckY:.98,tailY:.93,roofW:.55,nose:.2,doors:2,grille:`mesh`,light:`slim`,clad:!1,spokes:10,rim:`#2b2d30`,spoiler:!0},reiher:{L:4.75,W:1.84,H:1.48,wb:2.85,front:.9,R:.325,sill:.18,cowl:-.92,roofF:-.22,roofR:1.95,deck:2.28,hoodY:.76,cowlY:.95,deckY:1,tailY:.96,roofW:.59,nose:.16,doors:4,grille:`wide`,light:`box`,clad:!1,spokes:5,rim:`#aeb4b8`,rails:!0},bussard:{L:4.8,W:1.92,H:1.7,wb:2.86,front:.9,R:.365,sill:.26,cowl:-.88,roofF:-.22,roofR:1.75,deck:2.2,hoodY:.98,cowlY:1.14,deckY:1.18,tailY:1.1,roofW:.63,nose:.12,doors:4,grille:`big`,light:`box`,clad:!0,spokes:6,rim:`#8f959a`,rails:!0},kolibri:{L:3.6,W:1.65,H:1.53,wb:2.5,front:.56,R:.3,sill:.2,cowl:-.98,roofF:-.3,roofR:1.3,deck:1.66,hoodY:.82,cowlY:.98,deckY:1,tailY:.95,roofW:.57,nose:.17,doors:4,grille:`smile`,light:`round`,clad:!0,spokes:4,rim:`#e8ebec`,twoTone:`#f3f1ea`},albatros:{L:4.95,W:1.9,H:1.44,wb:2.95,front:.88,R:.345,sill:.16,cowl:-1.06,roofF:-.2,roofR:1.05,deck:2.18,hoodY:.7,cowlY:.9,deckY:1.02,tailY:.98,roofW:.57,nose:.22,doors:4,grille:`none`,light:`bar`,clad:!1,spokes:5,rim:`#5b6166`}},sv=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return Z(e[n-1][1],e[n][1],cv((t-e[n-1][0])/(e[n][0]-e[n-1][0])));return e[e.length-1][1]},cv=e=>Z(e,ll(e),.4),lv=class{d;zF;zR;axF;axR;constructor(e){this.d=e,this.axF=-e.wb/2,this.axR=e.wb/2,this.zF=this.axF-e.front,this.zR=this.zF+e.L}w(e){let{d:t}=this,n=X((e-this.zF)/1.1,0,1),r=X((this.zR-e)/1,0,1);return t.W/2*(1-.14*(1-n)**2.2)*(1-.11*(1-r)**2.2)}top(e){let{d:t}=this;return sv([[this.zF+.1,t.hoodY-.1],[this.zF+.32,t.hoodY],[t.cowl,t.cowlY],[t.cowl+.7,(t.cowlY+t.deckY)/2],[t.deck,t.deckY],[this.zR-.08,t.tailY]],e)}bottom(e){let{d:t}=this,n=t.R+.055,r=t.sill+.1*ll(1-(e-this.zF)/.5)+.12*ll(1-(this.zR-e)/.5);for(let i of[this.axF,this.axR]){let a=Math.abs(e-i);a<n&&(r=Math.max(r,t.R+Math.sqrt(n*n-a*a)))}return r}bulge(e){return .945+.055*Math.sin(X(e*1.15+.12,0,1)*Math.PI)**.8-.025*(e>.9?(e-.9)*10:0)-(e<.12?(.12-e)*.25:0)}face(e,t,n,r=0){let{d:i}=this,a=e<0?this.zF:this.zR,o=Z(this.bottom(a),this.top(a-e*.08),t),s=e<0?.1*t**3+.07*(1-t)**2:.07*t**2+.1*(1-t)**2,c=(e<0?i.nose:.1)*Math.abs(n)**2.4;return[n*this.w(a)*.955,o,a-e*(s+c)+e*r]}side(e,t,n,r=0){let i=X((e-this.zF)/.55,0,1),a=X((this.zR-e)/.45,0,1),o=Z(this.bottom(e),this.top(e),t),s=Z(.955,this.bulge(t),Math.min(ll(i),ll(a))),c=e;if(i<1){let e=this.face(-1,t,1);c+=(e[2]-this.zF)*(1-i)**1.5}if(a<1){let e=this.face(1,t,1);c+=(e[2]-this.zR)*(1-a)**1.5}return[n*(this.w(e)*s+r),o,c]}upper(e,t){let n=this.side(e,1,1),r=.05*(1-t*t),i=X((e-this.zF)/.55,0,1),a=X((this.zR-e)/.45,0,1),o=this.face(-1,1,t)[2]-this.zF,s=this.face(1,1,t)[2]-this.zR;return[n[0]*t,n[1]+r*Math.min(1,i*3,a*3),e+o*(1-i)**1.5+s*(1-a)**1.5]}belt(e){return this.side(e,1,1)[0]-.015}house(){let{d:e}=this,t=e.H-.045;return{fb:[this.belt(e.cowl),this.top(e.cowl)-.01,e.cowl],ft:[e.roofW,t-.03,e.roofF],rt:[e.roofW*.97,t-.05,e.roofR],rb:[this.belt(e.deck)-.03,this.top(e.deck)-.01,e.deck]}}},uv=(e,t,n)=>[Z(e[0],t[0],n),Z(e[1],t[1],n),Z(e[2],t[2],n)];function dv(e,t,n,r,i,a){return(o,s,c=0)=>{let l=uv(uv(e,t,o),uv(r,n,o),s),u=a*4*o*(1-o)*.6+a*1.6*s*(1-s)+c;return[l[0]+i[0]*u,l[1]+i[1]*u,l[2]+i[2]*u]}}function fv(e,t,n,r,i,a,o,s,c,l,u=!1){let d=[];for(let e=0;e<=c;e++){let t=[];for(let u=0;u<=s;u++)t.push(n(Z(r,i,u/s),Z(a,o,e/c),l));d.push(t)}e.grid(t,d,u)}function pv(e,t,n,r=`all`){let i=ov[t],a=new lv(i),o=()=>e.color(`#ffffff`);if(r!==`upper`){let r=new Set,s=n?44:14;for(let e=0;e<=s;e++)r.add(Z(a.zF,a.zR,e/s));if(n)for(let e of[.03,.07,.13])r.add(a.zF+e),r.add(a.zR-e);let c=i.R+.055,l=n?18:7;for(let e of[a.axF,a.axR])for(let t=0;t<=l;t++)r.add(e-Math.cos(t/l*Math.PI)*c);let u=[...r].sort((e,t)=>e-t),d=n?12:4;o();for(let t of[1,-1]){let r=[];for(let e=0;e<=d;e++)r.push(u.map(n=>a.side(n,e/d,t)));e.grid(`paint`,r,t>0);for(let r of[a.axF,a.axR]){let s=[[],[],[]],l=n?20:8;for(let e=0;e<=l;e++){let n=r-Math.cos(e/l*Math.PI)*c*.999,o=a.side(n,0,t);s[0].push([o[0]-t*.3,o[1],n]),s[1].push([o[0]+t*.004,o[1],n]),s[2].push([o[0]+t*.008,o[1]+(i.clad?.06:.018),n+(n-r)*(i.clad?.1:.03)])}e.color(`#0b0c0d`).grid(`trim`,[s[0],s[1]],t>0),i.clad&&e.color(`#1b1d1f`).grid(`trim`,[s[1],s[2]],t>0),o()}e.color(i.clad?`#1b1d1f`:`#141516`);let s=[[],[]];for(let e=0;e<=8;e++){let n=Z(a.axF+c,a.axR-c,e/8);s[0].push(a.side(n,0,t,.006)),s[1].push(a.side(n,i.clad?.2:.07,t,.006))}e.grid(`trim`,s,t>0),o()}let f=n?14:4,p=(t,n,r)=>{let i=[];for(let e=0;e<=r;e++){let o=Z(t,n,e/r);i.push(Array.from({length:f+1},(e,t)=>a.upper(o,t/f*2-1)))}e.grid(`paint`,i,!0)};p(a.zF,i.cowl+.02,n?16:5),p(i.deck-.02,a.zR,n?6:2);for(let t of[-1,1]){let r=[],i=n?10:3;for(let e=0;e<=i;e++)r.push(Array.from({length:f+1},(n,r)=>a.face(t,e/i,r/f*2-1)));e.grid(`paint`,r,t<0)}e.color(`#0d0e0f`).box(`trim`,-i.W*.4,i.sill+.02,a.zF+.3,i.W*.4,i.sill+.1,a.zR-.3),o();let m=e=>(t,n,r=0)=>a.face(e,n,t,r),h=(t,r,i,a,o,s,c=.006,l=6)=>fv(e,t,m(r),i,a,o,s,n?l:2,1,c,r<0);if(e.color(`#0c0d0e`),h(`trim`,-1,-.72,.72,.03,.26,.004,10),i.grille===`bar`&&h(`trim`,-1,-.46,.46,.6,.7,.006,8),i.grille===`mesh`&&(h(`trim`,-1,-.55,.55,.34,.7,.006,8),e.color(`#3c4043`),n))for(let e=0;e<5;e++)h(`trim`,-1,-.53,.53,.38+e*.065,.395+e*.065,.012,8);if(i.grille===`wide`){h(`trim`,-1,-.5,.5,.5,.78,.006,8),e.color(`#c9ced1`);for(let e=0;e<3;e++)h(`chrome`,-1,-.5,.5,.54+e*.08,.56+e*.08,.014,8)}if(i.grille===`big`){for(let e of[-1,1])h(`trim`,-1,e*.05,e*.42,.42,.84,.008,5);if(e.color(`#c9ced1`),n)for(let e=-8;e<=8;e++)Math.abs(e)>0&&h(`chrome`,-1,e*.05-.007,e*.05+.007,.44,.82,.018,1)}i.grille===`smile`&&(e.color(`#1b1d1f`),h(`trim`,-1,-.78,.78,.58,.8,.014,14));for(let t of[-1,1]){let r=(e,n,r,i,a,o,s)=>h(e,n,Math.min(t*r,t*i),Math.max(t*r,t*i),a,o,s,4);e.color(`#16181a`);let s=(r,i,o,s,c,l)=>{let u=i<0?a.zF:a.zR;fv(e,r,(e,n,r=0)=>a.side(u-i*e*o,n,t,r),0,1,s,c,n?4:1,1,l,i<0?t>0:t<0)},c=t<0?`left`:`right`;if(i.light===`bar`)r(`trim`,-1,0,1,.72,.9,.006),s(`trim`,-1,.18,.72,.9,.006),o(),r(`head`,-1,0,.62,.83,.87,.012),r(`head`,-1,.64,.98,.75,.87,.012),e.color(`#ffffff`),s(c,-1,.16,.76,.8,.012);else if(i.light===`slim`)r(`trim`,-1,.55,1,.72,.9,.006),s(`trim`,-1,.24,.76,.9,.006),o(),r(`head`,-1,.6,.97,.79,.88,.012),r(c,-1,.6,.97,.735,.765,.012),s(c,-1,.2,.8,.84,.012);else if(i.light===`round`){let i=a.face(-1,.76,t*.76,0);e.push().translate(i[0],i[1],i[2]).rotY(-t*.42).rotX(-Math.PI/2-.1),e.color(`#c9ced1`).cyl(`chrome`,.115,-.09,.012,n?24:10),o().cyl(`head`,.095,-.02,.02,n?24:10),e.pop(),r(c,-1,.62,.92,.48,.53,.01)}else r(`trim`,-1,.56,1,.62,.86,.006),s(`trim`,-1,.26,.68,.86,.006),o(),r(`head`,-1,.6,.76,.67,.82,.012),r(`head`,-1,.79,.97,.67,.82,.012),r(c,-1,.6,.97,.635,.655,.012),s(c,-1,.2,.72,.76,.012);if(o(),i.light===`bar`?(r(`tail`,1,0,1,.76,.84,.008),s(`tail`,1,.2,.76,.84,.008),r(c,1,.66,.96,.7,.745,.008),r(`rev`,1,.5,.62,.7,.745,.008)):i.light===`slim`?(r(`tail`,1,.42,1,.76,.88,.008),s(`tail`,1,.22,.76,.88,.008),r(c,1,.6,.97,.69,.75,.008),r(`rev`,1,.44,.57,.69,.75,.008)):(r(`tail`,1,.74,1,.62,.95,.008),s(`tail`,1,.13,.62,.95,.008),r(c,1,.74,.99,.52,.61,.008),r(`rev`,1,.74,.99,.45,.51,.008)),n){let n=(n,r=0)=>{let o=[],s=[];for(let e=0;e<=10;e++){let c=e/10,l=n+r*(1-c);a.bottom(l)>i.sill+.12&&c<.05||(o.push(a.side(l-.004,c,t,.0015)),s.push(a.side(l+.004,c,t,.0015)))}e.color(`#08090a`).grid(`trim`,[o,s],t<0)},r=i.doors===4?Z(i.cowl,i.deck,.46):i.deck-1.25;n(i.cowl+.12),n(r),i.doors===4&&n(Math.min(a.axR-.12,r+1),0);for(let n of i.doors===4?[r-.13,Math.min(a.axR-.22,r+.88)]:[r-.14])o(),fv(e,`paint`,(e,r,i=0)=>a.side(n-.16*e,r,t,i+.022),0,1,.8,.85,3,1,0,t<0),e.color(`#08090a`),fv(e,`trim`,(e,r,i=0)=>a.side(n-.17*e,r,t,i),0,1,.75,.8,3,1,.003,t<0)}}for(let t of[-1,1]){let n=a.face(t,t<0?.33:i.light===`box`?.66:.5,0,.012);e.push().translate(n[0],n[1],n[2]),t<0&&e.rotY(Math.PI),o().quad(`plate`,[-.26,-.055,0],[.26,-.055,0],[.26,.055,0],[-.26,.055,0]),e.pop()}if(e.color(`#101112`),h(`trim`,1,-.8,.8,.02,.2,.004,8),t!==`kolibri`&&t!==`albatros`){e.color(`#c5cacd`);for(let n of t===`falke`?[-.62,.62]:[.6]){let t=a.face(1,.06,n);e.push().translate(t[0],t[1]-.02,t[2]-.08).rotX(Math.PI/2).cyl(`chrome`,.04,0,.13,10).pop()}}if(t===`reiher`||t===`kiebitz`){e.color(`#c9ced1`);let t=a.face(-1,.65,0,.012);e.push().translate(t[0],t[1],t[2]).rotX(-Math.PI/2).cyl(`chrome`,.045,-.01,.012,14).pop()}}if(r!==`lower`){let{fb:t,ft:r,rt:s,rb:c}=a.house(),l=(e,t)=>[e[0]*t,e[1],e[2]],u=n?12:3,d=n?6:2,f=i.twoTone?`roofPaint`:`paint`,p=()=>e.color(i.twoTone??`#ffffff`);for(let a of[1,-1]){let m=dv(l(t,a),l(c,a),l(s,a),l(r,a),[a,0,0],.028);p(),fv(e,f,m,0,1,0,1,u,d,0,a>0);let h=i.doors===4?.47:.56,g=i.doors===4?[[.085,h-.012],[h+.012,.76],[.785,.93]]:[[.1,h],[h+.02,.86]];e.color(`#08090a`),fv(e,`trim`,m,.06,.95,.03,.93,u,d,.004,a>0),o();for(let[t,r]of g)fv(e,`glass`,m,t,r,.07,.89,n?6:2,n?4:1,.008,a>0);if(i.rails){e.color(`#9da3a7`);let t=[];for(let e=0;e<=8;e++){let n=uv(l(r,a),l(s,a),.06+e/8*.88);t.push([n[0]-a*.02,n[1]+.075-(e===0||e===8?.05:0),n[2]])}e.tube(`chrome`,t,.014,n?6:3)}}for(let t of[-1,1]){let n=a.house(),r=Z(n.fb[2],n.ft[2],.28),s=Z(n.fb[0],n.ft[0],.2);e.push().translate(t*(s+.14),i.cowlY+.1,r),o().geom(`paint`,hv()),e.pop(),e.color(`#111213`).box(`trim`,t>0?s-.02:-s-.1,i.cowlY+.02,r-.03,t>0?s+.1:-s+.02,i.cowlY+.06,r+.03)}let m=dv(l(r,-1),l(r,1),l(s,1),l(s,-1),[0,1,0],.034);p(),fv(e,f,m,0,1,0,1,n?12:4,n?10:3,0,!0);let h=dv(l(t,-1),l(t,1),l(r,1),l(r,-1),[0,.5,-.86],.05);e.color(`#08090a`),fv(e,`trim`,h,0,1,0,1,n?12:4,n?6:1,0,!0),o(),fv(e,`glass`,h,.05,.95,.04,.95,n?12:4,n?6:1,.006,!0);let g=dv(l(c,-1),l(c,1),l(s,1),l(s,-1),[0,.5,.86],.035);if(p(),fv(e,f,g,0,1,0,1,n?12:4,n?6:1,0),o(),fv(e,`glass`,g,.09,.91,.14,.86,n?12:4,n?6:1,.008),fv(e,`tail`,g,.4,.6,.95,.985,2,1,.012),i.spoiler){o();let t=[];for(let[e,n]of[[-.12,.012],[.12,.05],[.13,.03],[-.1,0]])t.push(Array.from({length:11},(t,r)=>{let i=r/10*2-1;return[i*c[0]*.93,c[1]+n+.04*(1-i*i),c[2]+e-.05*i*i]}));e.grid(`paint`,t,!0)}}}var mv=null;function hv(){if(mv)return mv;let e=new av,t=[];for(let e=0;e<=6;e++){let n=e/6*Math.PI/2,r=Math.cos(n);t.push(Array.from({length:17},(e,t)=>{let i=t/16*Math.PI*2,a=Math.cos(i),o=Math.sin(i);return[Math.sign(a)*Math.abs(a)**.6*.115*(.35+.65*r),Math.sign(o)*Math.abs(o)**.6*.072*(.35+.65*r),.05-Math.sin(n)*.12]}))}return e.grid(`m`,t,!1),mv=e.geometry(`m`)}function gv(e,t,n,r,i,a=.2){e.push().rotZ(-Math.PI/2);let o=a/2,s=t*.7,c=i?32:12;e.color(`#131415`).lathe(`tyre`,[[s,-o*.9],[t*.93,-o],[t,-o*.7],[t,o*.7],[t*.93,o],[s,o*.92]],c),e.color(`#0b0c0d`).lathe(`tyre`,[[s*.98,o*.2],[.001,o*.2]],i?20:8),e.color(r).lathe(`rim`,[[s,o*.92],[s*.93,o*.86],[s*.9,o*.2]],c);for(let t=0;t<n;t++){e.push().rotY(t/n*Math.PI*2);let r=n>7?.016:n>5?.024:.034,a=o*.8;e.quad(`rim`,[-r*1.3,a,.02],[r*1.3,a,.02],[r*.9,a-.004,s*.95],[-r*.9,a-.004,s*.95]),i&&e.quad(`rim`,[r*1.3,a,.02],[r*1.3,a-.045,.02],[r*.9,a-.045,s*.95],[r*.9,a,s*.95]).quad(`rim`,[-r*1.3,a-.045,.02],[-r*1.3,a,.02],[-r*.9,a,s*.95],[-r*.9,a-.045,s*.95]),e.pop()}e.lathe(`rim`,[[t*.2,o*.7],[t*.17,o*.88],[.001,o*.9]],i?16:6),i&&e.color(`#8d9296`).lathe(`chrome`,[[s*.8,o*.25],[s*.2,o*.25]],24),e.pop()}var _v={kiebitz:{dash:`#2c2f33`,low:`#44484d`,accent:`paint`,seat:`#3c4450`,seat2:`#66707d`,lining:`#c9c6bd`,glow:`#ff9d3c`,wheel:`round`,cluster:`round`,accentRough:.4,accentMetal:.1,eyeY:-.3,dials:{bg:`#0e1012`,ink:`#f4f4ee`,needle:`#ff5a1f`,font:`Arial`}},falke:{dash:`#17181a`,low:`#1d1e21`,accent:`#8f1d1a`,seat:`#1b1c1f`,seat2:`#a32420`,lining:`#1e1f22`,glow:`#ff2a1c`,wheel:`flat`,cluster:`sport`,accentRough:.35,accentMetal:.2,eyeY:-.28,dials:{bg:`#070708`,ink:`#ffffff`,needle:`#ff1f1f`,font:`"Arial Narrow",Arial`}},reiher:{dash:`#3a3d42`,low:`#5c5f63`,accent:`#6b4a2f`,seat:`#54585d`,seat2:`#74787c`,lining:`#d2cfc6`,glow:`#dfe8ff`,wheel:`three`,cluster:`classic`,accentRough:.35,accentMetal:0,eyeY:-.3,dials:{bg:`#101317`,ink:`#dfe7ee`,needle:`#e8ecef`,font:`Arial`}},bussard:{dash:`#2a211c`,low:`#7b4a2a`,accent:`#8d8f90`,seat:`#8e5630`,seat2:`#a8693d`,lining:`#cfc6b6`,glow:`#ffbf73`,wheel:`three`,cluster:`wide`,accentRough:.25,accentMetal:.8,eyeY:-.31,dials:{bg:`#0b0a0a`,ink:`#f6e8d2`,needle:`#ff9d3c`,font:`Georgia, serif`}},kolibri:{dash:`#d9d6cb`,low:`#8fa3a3`,accent:`paint`,seat:`#93a7a4`,seat2:`#d8d2c2`,lining:`#ece9e0`,glow:`#4fe0c8`,wheel:`two`,cluster:`tablet`,accentRough:.4,accentMetal:.05,eyeY:-.31,dials:{bg:`#0c1517`,ink:`#e8fffa`,needle:`#4fe0c8`,font:`"Inter Variable",Arial`}},albatros:{dash:`#26292d`,low:`#dfe0de`,accent:`#aeb6bb`,seat:`#e4e3df`,seat2:`#8a9095`,lining:`#3a3d41`,glow:`#5a9bff`,wheel:`square`,cluster:`slim`,accentRough:.2,accentMetal:.9,eyeY:-.29,dials:{bg:`#05070b`,ink:`#eaf2ff`,needle:`#5a9bff`,font:`"Inter Variable",Arial`}}};function vv(e,t,n){let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`),e,t),r}function yv(e,t=!0,n=!0){let r=new Ec(e);return n&&(r.wrapS=r.wrapT=f),r.anisotropy=8,t&&(r.colorSpace=yt),r}function bv(e,t,n,r){let i=new Float32Array(e*e),a=1,s=0;for(let c=0;c<n;c++){let n=t<<c,l=o(r+c*101),u=Float32Array.from({length:n*n},()=>l());for(let t=0;t<e;t++)for(let r=0;r<e;r++){let o=r/e*n,s=t/e*n,c=Math.floor(o),l=Math.floor(s),d=o-c,f=s-l;d=d*d*(3-2*d),f=f*f*(3-2*f);let p=u[l%n*n+c%n],m=u[l%n*n+(c+1)%n],h=u[(l+1)%n*n+c%n],g=u[(l+1)%n*n+(c+1)%n];i[t*e+r]+=a*(p+(m-p)*d+(h-p)*f+(p-m-h+g)*d*f)}s+=a,a*=.55}for(let e=0;e<i.length;e++)i[e]/=s;return i}function xv(e,t){return vv(e,e,n=>{let r=n.createImageData(e,e);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n*e+i,[o,s,c]=t(i,n,a);r.data[a*4]=o,r.data[a*4+1]=s,r.data[a*4+2]=c,r.data[a*4+3]=255}n.putImageData(r,0,0)})}function Sv(e,t,n){return yv(xv(t,(r,i)=>{let a=(n,r)=>e[(r+t)%t*t+(n+t)%t],o=(a(r-1,i)-a(r+1,i))*n,s=(a(r,i-1)-a(r,i+1))*n,c=Math.hypot(o,s,1);return[o/c*127+128,-s/c*127+128,1/c*127+128]}),!1)}function Cv(e,t,n,r,i,a=.5){let s=bv(512,8,4,n),c=o(n),l=Array.from({length:e*t*2},()=>c()),u=new Float32Array(262144);return{map:yv(xv(512,(n,o,c)=>{let d=o/512*t,f=Math.floor(d),p=n/512*e+f%2*a,m=Math.floor(p)%e,h=Math.min(p%1,1-p%1)*(512/e),g=Math.min(d%1,1-d%1)*(512/t),_=Math.min(h,g),v=_<1.6?.62:_<3?.9:1;u[c]=Math.min(1,_/4)+s[c]*.25;let y=v*(1+(l[f*e+m]-.5)*i+(s[c]-.5)*.28);return[r[0]*y,r[1]*y,r[2]*y]})),normal:Sv(u,512,1.1)}}function wv(){let e=bv(512,4,6,31),t=bv(512,64,2,32),n=o(33);return yv(xv(512,(r,i,a)=>{let o=.55+e[a]*.55+(t[a]-.5)*.5+(n()-.5)*.16;return[104*o*(.9+e[a]*.35),134*o,62*o]}))}var Tv=[`Bäckerei Krume`,`Apotheke am Tor`,`Buchladen Lesezeit`,`Café Sonnenschein`,`Blumen Rosa`,`Friseur Schnittig`,`Eisdiele Venezia`,`Optik Klarblick`,`Fahrrad Speiche`,`Weinhandlung Traube`,`Spielwaren Kreisel`,`Metzgerei Wurst & Co`,`Schuhhaus Sohle`,`Imbiss Hunger`,`Uhren Tick`,`Mode Faden`],Ev=e=>-e-Math.PI/2,ey=[`head`,`tail`,`left`,`right`,`rev`,`blue`],ty={head:`#dfe6ea`,tail:`#8c1210`,left:`#b56a18`,right:`#b56a18`,rev:`#cfd3d5`,blue:`#1d3f9c`},ny=class{id;root=new fi;upper=new fi;steer=[];wheels=[];mats={};paint;constructor(e,t){this.id=e;let n=ov[e];this.paint=new yd({color:t,roughness:.38,metalness:.35,clearcoat:1,clearcoatRoughness:.04,vertexColors:!0});let r=e=>new vd({vertexColors:!0,...e});this.mats={paint:this.paint,roofPaint:r({roughness:.3,metalness:.1}),glass:r({color:790804,roughness:.04,metalness:.6,envMapIntensity:1.3}),trim:r({roughness:.6}),chrome:r({roughness:.15,metalness:1}),tyre:r({roughness:.9}),rim:r({roughness:.25,metalness:.85}),plate:r({map:ry??=yv(vv(512,108,e=>{e.fillStyle=`#111`,e.fillRect(0,0,512,108),e.fillStyle=`#f6f6f2`,e.fillRect(5,5,502,98),e.fillStyle=`#123f8f`,e.fillRect(5,5,44,98),e.fillStyle=`#fff`,e.font=`700 26px Arial`,e.textAlign=`center`,e.fillText(`D`,27,90),e.fillStyle=`#f7d117`;for(let t=0;t<12;t++){let n=t*.5236;e.fillRect(26+Math.cos(n)*14,34+Math.sin(n)*14,3,3)}e.fillStyle=`#111`,e.font=`700 84px "DIN Alternate","Bahnschrift",Arial`,e.fillText(`GF·FP 26`,278,84,430)}),!0,!1),roughness:.4})};for(let e of ey)this.mats[e]=r({color:ty[e],roughness:.12,metalness:.1,emissive:e===`tail`?0xff0502:e===`left`||e===`right`?0xff7a00:0xfff4e0,emissiveIntensity:0});for(let t of[`lower`,`upper`]){let n=new av;pv(n,e,!0,t);let r=t===`lower`?this.root:this.upper;for(let[e,t]of n.geometries()){let n=new xs(t,this.mats[e]);n.castShadow=!0,n.receiveShadow=!0,r.add(n)}}this.root.add(this.upper);let i=new av;gv(i,n.R,n.spokes,n.rim,!0);let a=[...i.geometries()];for(let[e,[t,r]]of[[-n.wb/2,-1],[-n.wb/2,1],[n.wb/2,-1],[n.wb/2,1]].entries()){let i=new fi;i.position.set(r*(n.W/2-.125),n.R,t);let o=new fi,s=new fi;r<0&&(s.rotation.y=Math.PI);for(let[e,t]of a){let n=new xs(t,this.mats[e]);n.castShadow=!0,s.add(n)}o.add(s),i.add(o),this.root.add(i),this.wheels.push(o),e<2&&this.steer.push(i)}}setColor(e){this.paint.color.set(e)}setLights(e){this.mats.head.emissiveIntensity=e.high?9:e.low?5:.05,this.mats.tail.emissiveIntensity=e.brake?1.5:e.low?.45:0,this.mats.left.emissiveIntensity=e.left?1.8:0,this.mats.right.emissiveIntensity=e.right?1.8:0,this.mats.rev.emissiveIntensity=e.reverse?3:0}dispose(){this.root.traverse(e=>{e.isMesh&&e.geometry.dispose()})}},ry=null;function iy(e,t,n,r=3){let i=n.map(([e,t,n,i,a])=>{let o=[];for(let[s,c,l]of[[t-a,i-a,0],[-t+a,i-a,1],[-t+a,n+a,2],[t-a,n+a,3]])for(let t=0;t<=r;t++){let n=(l+t/r)*(Math.PI/2);o.push([s+Math.cos(n)*a,c+Math.sin(n)*a,e])}return o.push(o[0]),o});for(let n=0;n+1<i.length;n++)e.grid(t,[i[n],i[n+1]],!1);for(let[r,a]of[[i[0],0],[i[i.length-1],1]]){let i=n[a?n.length-1:0],o=[0,(i[2]+i[3])/2,i[0]];for(let n=0;n+1<r.length;n++)a?e.tri(t,o,r[n],r[n+1]):e.tri(t,o,r[n+1],r[n])}}var ay=e=>{e(1),e(-1)};function oy(e,t,n,r,i,a,o,s){n>0?e.quad(t,[r,o,a],[r,o,i],[r,s,i],[r,s,a]):e.quad(t,[-r,o,i],[-r,o,a],[-r,s,a],[-r,s,i])}var sy=(e,t,n,r,i,a,o,s=0)=>e.quad(t,[r,i,o],[n,i,o],[n,a,o+s],[r,a,o+s]),cy=(e,t,n,r,i,a,o)=>e.quad(t,[n,i,o],[r,i,o],[r,a,o],[n,a,o]);function ly(e,t,n,r){for(let i of r)ay(r=>{e.push().translate(r*n,t,i),r<0&&e.rotY(Math.PI),gv(e,t,6,`#9aa0a4`,!1,.24),e.pop()})}function uy(e,t){let n=(t=`#ffffff`)=>e.color(t);if(t===`van`||t===`ambulance`){let r=t===`van`?2.25:2.5,i=t===`van`?5.6:6,a=-i/2,o=i/2;n(),iy(e,`paint`,[[a,.86,.42,.95,.1],[a+.12,.96,.36,1.12,.12],[a+.95,1,.34,1.28,.12],[a+1.75,1,.34,r-.05,.16],[o-.05,1,.34,r,.16],[o,.97,.38,r-.05,.16]]),n(`#ffffff`),sy(e,`glass`,-.84,.84,1.3,r-.28,a+.86,.66),ay(t=>{oy(e,`glass`,t,1.008,a+1.45,a+2.45,1.28,1.85),n(`#17191b`),oy(e,`trim`,t,1.006,a+2.52,a+2.54,.5,2),n(`#ffffff`),sy(e,`head`,t*.6-.18,t*.6+.18,.86,1.04,a-.008+.04),cy(e,`tail`,t*.9-.06,t*.9+.06,.95,1.5,o+.008),cy(e,t<0?`left`:`right`,t*.9-.06,t*.9+.06,.78,.94,o+.008),sy(e,t<0?`left`:`right`,t*.84-.05,t*.84+.05,.82,.86,a+.03),n(`#141617`).box(`trim`,t>0?1.02:-1.26,1.25,a+1.35,t>0?1.26:-1.02,1.6,a+1.45),n()}),n(`#141617`),sy(e,`trim`,-.5,.5,.5,.82,a-.006),cy(e,`trim`,-.95,.95,.36,.55,o+.01),cy(e,`trim`,-.008,.008,.6,r-.2,o+.012),n(`#ffffff`),cy(e,`glass`,-.8,-.1,1.4,1.95,o+.01),cy(e,`glass`,.1,.8,1.4,1.95,o+.01),t===`ambulance`&&(ay(t=>{n(`#d2281e`),oy(e,`trim`,t,1.007,a+.5,o-.1,.82,1.12),n(`#e8d51f`),oy(e,`trim`,t,1.007,a+.5,o-.1,.68,.8),n(`#1c4fa0`),oy(e,`trim`,t,1.009,.5,1.2,1.35,2.05),n(`#ffffff`),oy(e,`trim`,t,1.011,.77,.93,1.42,1.98),oy(e,`trim`,t,1.011,.57,1.13,1.62,1.78)}),n(),e.box(`blue`,-.85,r-.02,a+1.95,.85,r+.17,a+2.2).box(`blue`,-.85,r-.02,o-.35,.85,r+.13,o-.15)),ly(e,.34,.86,[a+.95,o-1.15])}else if(t===`bus`)n(),iy(e,`paint`,[[-5.75,1.15,.35,2.95,.15],[-5.65,1.25,.32,3.05,.15],[5.65,1.25,.32,3.05,.15],[5.75,1.18,.35,2.98,.15]]),sy(e,`glass`,-1.08,1.08,1,2.55,-5.765),n(`#101214`),sy(e,`trim`,-1,1,2.58,2.86,-5.77),n(`#ffb52e`),e.push().translate(0,0,0),sy(e,`trim`,-.8,.55,2.66,2.79,-5.78),e.pop(),n(),ay(t=>{for(let n=0;n<7;n++)oy(e,`glass`,t,1.257,-5.4+n*1.55,-4+n*1.55,1.2,2.55);if(n(`#2a4f7d`),oy(e,`trim`,t,1.256,-5.5,5.5,.55,.85),n(),t>0)for(let r of[-5,.3])n(`#14181b`),oy(e,`trim`,t,1.262,r,r+1.3,.42,2.6),n(`#5a7480`),oy(e,`glass`,t,1.266,r+.08,r+.62,.6,2.5),oy(e,`glass`,t,1.266,r+.68,r+1.22,.6,2.5),n();sy(e,`head`,t*.85-.18,t*.85+.18,.62,.8,-5.77),sy(e,t<0?`left`:`right`,t*.85-.18,t*.85+.18,.54,.6,-5.77),cy(e,`tail`,t*1.05-.08,t*1.05+.08,1,1.5,5.765),cy(e,t<0?`left`:`right`,t*1.05-.08,t*1.05+.08,.8,.98,5.765),n(`#141617`).box(`trim`,t>0?1.27:-1.5,1.7,-5.95,t>0?1.5:-1.27,2.3,-5.85),n()}),cy(e,`glass`,-1,1,1.7,2.6,5.765),ly(e,.48,1.12,[-3.1,2.9]);else if(t===`truck`)n(),iy(e,`paint`,[[-4,1.05,.5,2.5,.12],[-3.9,1.15,.45,2.65,.12],[-2.2,1.15,.45,2.7,.12]]),n(`#e9eaec`),iy(e,`trim`,[[-2.05,1.2,.95,3.3,.04],[4,1.2,.95,3.3,.04]],1),n(`#1c1e20`).box(`trim`,-.9,.5,-2.2,.9,.95,3.9),n(`#2f6043`),ay(t=>oy(e,`trim`,t,1.206,-1.6,3.6,1.7,2.5)),n(`#f3efe4`),ay(t=>oy(e,`trim`,t,1.21,-.9,2.9,1.98,2.2)),n(),sy(e,`glass`,-1,1,1.5,2.35,-4.01,.02),ay(t=>{oy(e,`glass`,t,1.158,-3.6,-2.7,1.55,2.3),sy(e,`head`,t*.82-.16,t*.82+.16,.7,.9,-4.01),sy(e,t<0?`left`:`right`,t*.82-.16,t*.82+.16,.92,.98,-4.01),cy(e,`tail`,t*.95-.14,t*.95+.14,.7,.85,4.01),cy(e,t<0?`left`:`right`,t*.65-.12,t*.65+.12,.7,.85,4.01),n(`#141617`).box(`trim`,t>0?1.17:-1.4,1.5,-3.95,t>0?1.4:-1.17,2.2,-3.85),n()}),n(`#d8d8d6`),cy(e,`trim`,-1.15,1.15,.98,3.25,4.012),n(`#777777`),cy(e,`trim`,-.01,.01,1,3.2,4.02),ly(e,.45,1,[-3,2.4]);else if(t===`tram`||t===`tramMid`){let r=t===`tram`,i=r?-5:-4.6;n(),iy(e,`paint`,r?[[i,.72,.55,1.35,.2],[i+.25,1,.32,2.1,.22],[i+1.15,1.2,.28,3.2,.22],[4.6,1.2,.28,3.25,.18]]:[[i,1.2,.28,3.25,.18],[4.6,1.2,.28,3.25,.18]]),n(`#24282b`),iy(e,`trim`,[[4.6,1.05,.4,3.1,.15],[4.6+.8,1.05,.4,3.1,.15]],1),e.box(`trim`,-.9,3.2,i+1.8,.9,3.55,3.8,`y`),n(),ay(t=>{n(`#ffffff`),oy(e,`glass`,t,1.207,r?i+1.45:i+.3,4.3,1.25,2.6),n(`#f1efe8`),oy(e,`trim`,t,1.206,r?i+1.2:i,4.6,.4,.95);for(let i of r?[-1.6,2.2]:[-.7])n(`#c9a227`),oy(e,`trim`,t,1.212,i,i+1.4,.4,2.75),n(`#9fb6c0`),oy(e,`glass`,t,1.216,i+.08,i+.67,.6,2.65),oy(e,`glass`,t,1.216,i+.73,i+1.32,.6,2.65)}),r&&(n(),e.quad(`glass`,[.98,1.75,i+.2],[-.98,1.75,i+.2],[-1,2.95,i+.95],[1,2.95,i+.95]),ay(t=>{sy(e,`head`,t*.6-.14,t*.6+.14,.95,1.12,i-.01),e.quad(t<0?`left`:`right`,[t*.85+.08,1.2,i+.02],[t*.85-.08,1.2,i+.02],[t*.85-.08,1.28,i+.02],[t*.85+.08,1.28,i+.02])}),n(`#141617`).box(`trim`,-.75,.3,i+.05,.75,.6,i+.5),n(`#ffb52e`),e.quad(`trim`,[.5,3,i+.99],[-.5,3,i+.99],[-.5,3.12,i+1.06],[.5,3.12,i+1.06])),n(`#17191b`).box(`trim`,-.95,.05,-1.4,.95,.4,1.4),r||(n(`#3a4045`),e.tube(`trim`,[[-.6,3.55,.8],[0,4.7,-.4],[0,5.88,.5]],.04,4).box(`trim`,-.8,5.86,.4,.8,5.92,.6))}else if(t===`bike`){n(`#1c1e20`);for(let t of[-.52,.52]){e.push().translate(0,.34,t).rotZ(Math.PI/2),e.lathe(`trim`,[[.315,-.015],[.34,0],[.315,.015]],18),e.lathe(`trim`,[[.315,.015],[.315,-.015]],18),n(`#a9afb3`);for(let t=0;t<6;t++)e.push().rotY(t*.5236).box(`trim`,-.31,-.002,-.002,.31,.002,.002).pop();e.pop(),n(`#1c1e20`)}n();let t=(t,n,r=.018)=>e.tube(`paint`,[t,n],r,5);t([0,.34,.52],[0,.3,.05]),t([0,.3,.05],[0,.86,.2]),t([0,.34,.52],[0,.78,.18]),t([0,.78,.18],[0,.82,-.38]),t([0,.3,.05],[0,.74,-.4],.02),t([0,.34,-.52],[0,.95,-.36]),n(`#141617`).box(`trim`,-.08,.88,.08,.08,.94,.34),e.tube(`trim`,[[-.28,1,-.22],[-.2,1.02,-.36],[.2,1.02,-.36],[.28,1,-.22]],.014,5),n(),e.box(`head`,-.03,.8,-.5,.03,.86,-.45).box(`tail`,-.03,.62,.8,.03,.68,.84)}}var dy=new J,fy=new Y,py=new K(0,1,0),my=new K(1,1,1),hy=new hn,gy=new K,_y=class{group=new fi;sets=new Map;people;pools;lm=new gd({uniforms:{...pd.clone($.fog),day:{value:1}},fog:!0,vertexShader:`attribute float ch; attribute vec3 iA, iB; varying float on; varying vec3 base, hot; 
    #include <fog_pars_vertex>
    void main(){ int c=int(ch+.5); on = c==0?iA.x : c==1?iA.y : c==2?iA.z : c==3?iB.x : c==4?iB.y : iB.z;
      base = c==0||c==4?vec3(.55,.58,.6) : c==1?vec3(.22,.01,.01) : c==5?vec3(.02,.05,.3) : vec3(.4,.17,.02);
      hot = c==0||c==4?vec3(1.6,1.5,1.3) : c==1?vec3(1.7,.06,.03) : c==5?vec3(.15,.4,2.4) : vec3(1.8,.75,.03);
      vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position,1.); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,fragmentShader:`uniform float day; varying float on; varying vec3 base, hot;
    #include <fog_pars_fragment>
    void main(){ gl_FragColor = vec4(mix(base*day, hot, on), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`});constructor(){let e=new vd({vertexColors:!0,roughness:.32,metalness:.3}),t=new vd({color:922647,roughness:.06,metalness:.55}),n=new vd({vertexColors:!0,roughness:.55,metalness:.15});for(let[r,i]of[[`kiebitz`,60],[`falke`,60],[`reiher`,60],[`bussard`,60],[`kolibri`,60],[`albatros`,60],[`van`,14],[`truck`,10],[`bus`,10],[`ambulance`,2],[`bike`,16],[`tram`,10],[`tramMid`,6]]){let a=new av;if(r in ov){let e=r;pv(a,e,!1);let t=ov[e];for(let e of[-t.wb/2,t.wb/2])ay(n=>{a.push().translate(n*(t.W/2-.12),t.R,e),n<0&&a.rotY(Math.PI),gv(a,t.R,t.spokes,t.rim,!1),a.pop()})}else uy(a,r);let o={iA:new ws(new Float32Array(i*3),3),iB:new ws(new Float32Array(i*3),3),n:0,max:i},s={paint:[],glass:[],rest:[],lights:[]};for(let[e,t]of a.geometries()){let n=ey.indexOf(e);n>=0?(t.setAttribute(`ch`,new to(new Float32Array(t.attributes.position.count).fill(n),1)),s.lights.push(t)):s[e===`paint`||e===`glass`?e:`rest`].push(t)}for(let[a,c]of[[`paint`,e],[`glass`,t],[`rest`,n],[`lights`,this.lm]]){if(!s[a].length)continue;let e=vy(s[a]);a===`lights`&&(e.setAttribute(`iA`,o.iA),e.setAttribute(`iB`,o.iB),o.iA.setUsage(Tt),o.iB.setUsage(Tt));let t=new ac(e,c,i);t.frustumCulled=!1,t.count=0,t.castShadow=a===`paint`||a===`rest`&&r!==`bike`,t.receiveShadow=a!==`lights`,t.instanceMatrix.setUsage(Tt),a===`paint`&&t.setColorAt(0,fy.set(0xffffff)),o[a]=t,this.group.add(t)}this.sets.set(r,o)}let r=yv(vv(128,256,e=>{let t=e.createImageData(128,256);for(let e=0;e<256;e++)for(let n=0;n<128;n++){let r=1-e/256,i=(n-64)/64,a=.18+r*.75,o=Math.max(0,1-(i/a)**2)*Math.min(1,r*9)*(1-r)**1.6,s=(e*128+n)*4;t.data[s]=255,t.data[s+1]=238,t.data[s+2]=205,t.data[s+3]=o*255}e.putImageData(t,0,0)}),!0,!1);this.pools=new ac(new od(9,22).rotateX(-Math.PI/2).translate(0,.05,-13),new rs({map:r,transparent:!0,blending:2,depthWrite:!1,opacity:.35,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),70),this.pools.frustumCulled=!1,this.pools.count=0,this.group.add(this.pools),this.people=new by,this.group.add(this.people.group)}put(e,t,n,r,i,a,o){let s=this.sets.get(e);if(!(s.n>=s.max)){dy.compose(gy.set(t,n,r),hy.setFromAxisAngle(py,i),my);for(let e of[s.paint,s.glass,s.rest,s.lights])e?.setMatrixAt(s.n,dy);s.paint?.setColorAt(s.n,fy.set(a)),s.iA.setXYZ(s.n,o.head,o.tail,o.left),s.iB.setXYZ(s.n,o.right,o.rev??0,o.blue??0),s.n++}}update(e,t,n,r,i,a){for(let e of this.sets.values())e.n=0;let o=+(r%.72<.38),s=+(i>.3||a>.4),c=0;if(this.people.begin(),e)for(let t of e.vehicles){if(Math.hypot(t.x-n.x,t.z-n.z)>330)continue;let a={head:s||t.siren?1:.12,tail:t.braking?1:s*.45,left:t.blink===-1?o:0,right:t.blink===1?o:0,blue:t.siren?+(Math.sin(r*22)>.2):0};t.kind===`tram`?this.tram(e,t,a):(this.put(t.kind,t.x,0,t.z,Ev(t.a),t.kind===`bike`?[3043248,0xb03a2e,3112271,2236962][t.id%4]:t.color,a),t.kind===`bike`&&this.people.rider(t,r)),i>.45&&t.kind!==`bike`&&c<70&&(dy.compose(gy.set(t.x,0,t.z),hy.setFromAxisAngle(py,Ev(t.a)),my),this.pools.setMatrixAt(c++,dy))}for(let e of t)Math.hypot(e.x-n.x,e.z-n.z)<170&&this.put(e.kind,e.x,0,e.z,Ev(e.a),e.color,{head:.08,tail:0,left:0,right:0});if(e)for(let t of e.people)Math.hypot(t.x-n.x,t.z-n.z)<170&&this.people.walker(t);this.people.end(),this.pools.count=c,this.pools.instanceMatrix.needsUpdate=!0,this.pools.material.opacity=Math.max(0,i-.4)*.6,this.lm.uniforms.day.value=1-i*.88;for(let e of this.sets.values()){for(let t of[e.paint,e.glass,e.rest,e.lights])t&&(t.count=e.n,t.visible=e.n>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0));e.iA.needsUpdate=e.iB.needsUpdate=!0}}tram(e,t,n){let r=n=>{let r=e.ahead(t,n+3,0,{x:0,z:0,a:0}),i=e.ahead(t,n-3,0,{x:0,z:0,a:0});return{x:(r.x+i.x)/2,z:(r.z+i.z)/2,a:Math.atan2(r.z-i.z,r.x-i.x)}},i=r(10),a=r(0),o=r(-10),s=0xc33327;this.put(`tram`,i.x,.05,i.z,Ev(i.a),s,{...n,tail:0}),this.put(`tramMid`,a.x,.05,a.z,Ev(a.a),s,n),this.put(`tram`,o.x,.05,o.z,Ev(o.a)+Math.PI,s,{...n,head:.15})}};function vy(e){let t=new yo,n=Object.keys(e[0].attributes);for(let r of n){let n=e[0].attributes[r].itemSize,i=e.reduce((e,t)=>e+t.attributes[r].count,0),a=new Float32Array(i*n),o=0;for(let t of e)a.set(t.attributes[r].array,o),o+=t.attributes[r].count*n;t.setAttribute(r,new to(a,n))}let r=[],i=0;for(let t of e){for(let e=0;e<t.index.count;e++)r.push(t.index.getX(e)+i);i+=t.attributes.position.count}return t.setIndex(r),t}var yy=[`torso`,`hips`,`legU`,`legL`,`armU`,`armL`,`hand`,`head`,`hair`],by=class{group=new fi;im={};n={};looks=new Map;constructor(){let e=new vd({vertexColors:!0,roughness:.85}),t=(e,t,n,r)=>{let i=new av;return i.color(`#ffffff`).lathe(`m`,[[.001,-n-t],[t*.8,-n-t*.5],[t,-n],[e,-.02],[e*.7,e*.7],[.001,e]],8),r?.(i),i.geometry(`m`)},n=(e,t,n)=>{let r=new av;return r.mul(new J().makeScale(t,1,n)),r.color(`#ffffff`).lathe(`m`,e,12),r.geometry(`m`)},r={torso:n([[.001,0],[.15,.01],[.155,.12],[.18,.36],[.17,.46],[.1,.53],[.05,.56],[.045,.62]],1.06,.68),hips:n([[.001,-.12],[.13,-.09],[.158,0],[.152,.08]],1.05,.72),legU:t(.082,.058,.41),legL:t(.058,.04,.38,e=>{e.color(`#2a211c`).box(`m`,-.045,-.46,-.16,.045,-.38,.07)}),armU:t(.052,.04,.27),armL:t(.04,.032,.22),hand:t(.034,.028,.07),head:n([[.001,-.115],[.055,-.1],[.085,-.03],[.095,.04],[.075,.11],[.001,.14]],.88,1.05),hair:n([[.099,-.03],[.106,.05],[.082,.125],[.001,.158]],.92,1.05)};for(let t of yy){let n=new ac(r[t],e,t===`torso`||t===`hips`||t===`head`||t===`hair`?90:180);n.frustumCulled=!1,n.castShadow=!0,n.setColorAt(0,fy.set(0xffffff)),n.count=0,this.im[t]=n,this.n[t]=0,this.group.add(n)}}begin(){for(let e of yy)this.n[e]=0}end(){for(let e of yy){let t=this.im[e];t.count=this.n[e],t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}}look(e,t,n){let r=this.looks.get(e);if(!r){let i=o(t),a=e=>e[Math.floor(i()*e.length)];r={top:a(n===`child`?[0xe8b13a,0xd4364a,4165572,5808218]:[3096149,8007471,5069637,0xb99a6b,2303531,9213600,0xd8d2c4,5915496]),pants:a([2831428,1908516,5589308,7041142,3559534]),skin:a([0xe9bd9d,0xd9a47f,0xf0cbb0,0x9a6844,7161392]),hair:a(n===`senior`?[0xd9d6cf,0xb7b4ae]:[2759700,5059362,9069112,1380623,0xb98d4f]),long:+(i()<.45),h:(n===`child`?.72:.95)+i()*.1,w:.92+i()*.2},this.looks.set(e,r)}return r}put(e,t,n){let r=this.im[e],i=this.n[e];i>=r.instanceMatrix.count||(r.setMatrixAt(i,t),r.setColorAt(i,fy.set(n)),this.n[e]++)}bone(e,t,n,r,i,a=0){return e.clone().multiply(new J().compose(new K(t,n,r),new hn().setFromEuler(new yr(i,0,a)),my))}rig(e,t,n,r,i,a){let o=this.bone(e,0,n,0,0);this.put(`hips`,o,t.pants);let s=this.bone(o,0,.02,0,-r);this.put(`torso`,s,t.top);for(let[e,n]of[-1,1].entries()){let r=this.bone(o,n*.085,-.03,0,i[e][0]);this.put(`legU`,r,t.pants),this.put(`legL`,this.bone(r,0,-.42,0,i[e][1]),t.pants);let c=this.bone(s,n*.195,.44,0,a[e][0],n*.09);this.put(`armU`,c,t.top);let l=this.bone(c,0,-.27,0,a[e][1]);this.put(`armL`,l,t.top),this.put(`hand`,this.bone(l,0,-.24,0,0),t.skin)}let c=this.bone(s,0,.72,-.01,r*.8);this.put(`head`,c,t.skin);let l=this.bone(c,0,.012,.014,.12);t.long&&l.multiply(new J().makeScale(1.06,1.12,1.12)),this.put(`hair`,l,t.hair)}walker(e){let t=this.look(e.id,e.seed,e.kind),n=Math.min(1,e.v/1.1)*(e.runner?1.7:1),r=Math.sin(e.phase),i=Math.cos(e.phase),a=e.link.crossing||e.runner?.01:.12,o=new J().compose(gy.set(e.x,a,e.z),hy.setFromAxisAngle(py,Ev(e.a)),new K(t.w*t.h,t.h,t.w*t.h)),s=(e,t)=>[e*.48*n,-Math.max(0,t)*.85*n-.04];this.rig(o,t,.93+Math.abs(i)*.025*n-.02*n,.03+.05*n,[s(r,i),s(-r,-i)],[[-r*.5*n,.15+.25*n],[r*.5*n,.15+.25*n]])}rider(e,t){let n=this.look(e.id,e.id*77,`adult`),r=new J().compose(gy.set(e.x,0,e.z),hy.setFromAxisAngle(py,Ev(e.a)),my).multiply(new J().makeTranslation(0,.98,.2)),i=(e.s+(e.conn?100:0))*1.6,a=e=>{let t=-.62+Math.sin(e)*.16,n=-.17+Math.cos(e)*.16,r=Math.min(Math.hypot(t,n),.8),i=Math.atan2(-n,-t),a=Math.acos((.42*.42+r*r-.42*.42)/(.84*r)),o=Math.PI-Math.acos((.35279999999999995-r*r)/(.84*.42));return[i+a,-o]};this.rig(r,{...n,hair:[0xd43a2a,0xf0f0f0,2781104][e.id%3]},0,.55,[a(i),a(i+Math.PI)],[[1.35,.25],[1.35,.25]])}},xy=class{spec;x=0;z=0;a=0;v=0;yawRate=0;steer=0;accel=0;lateral=0;slip=0;wheelspin=0;abs=!1;rpm=0;running=!1;cranking=0;gear=0;selector=`P`;handbrake=!0;clutchPedal=0;gas=0;brake=0;autoClutch=!1;soc=.82;power=0;odometer=0;load=0;wet=0;events=[];shifting=0;hold=0;acceleration=0;constructor(e){this.spec=e,this.gear=0}get reversing(){return this.spec.drive===`manual`?this.gear===-1:this.selector===`R`}torqueAt(e){let t=this.spec.torque;if(e<=t[0][0])return t[0][1]*(this.spec.drive===`ev`?1:X(e/t[0][0],0,1));for(let n=1;n<t.length;n++)if(e<t[n][0])return Z(t[n-1][1],t[n][1],(e-t[n-1][0])/(t[n][0]-t[n-1][0]));return Math.max(0,t[t.length-1][1]*(1-(e-t[t.length-1][0])/600))}toggleEngine(){this.running?(this.running=!1,this.events.push(`stop`)):this.spec.drive===`ev`?(this.running=!0,this.events.push(`start`)):this.spec.drive===`auto`&&this.selector!==`P`&&this.selector!==`N`||this.spec.drive===`manual`&&!this.autoClutch&&this.clutchPedal<.5?this.events.push(`startfail`):this.cranking<=0&&(this.cranking=.85)}setGear(e){let t=this.spec.ratios.length;return this.spec.drive!==`manual`||e<-1||e>t?!1:e===this.gear?!0:e!==0&&this.clutchPedal<.6&&!this.autoClutch&&(this.running||Math.abs(this.v)>.5)||e===-1&&this.v>1.2?(this.events.push(`grind`),!1):(this.gear=e,this.shifting=this.autoClutch?.45:0,this.events.push(`shift`),!0)}setSelector(e){if(this.spec.drive===`manual`||e===this.selector)return!0;let t=Math.abs(this.v);return e===`P`&&t>.8||e===`R`&&this.v>1.5||e===`D`&&this.v<-1.5?(this.events.push(`grind`),!1):this.selector===`P`&&this.brake<.15?!1:(this.selector=e,this.gear=e===`R`?-1:1,this.events.push(`clunk`),!0)}dumped=!1;toggleHandbrake(){this.handbrake=!this.handbrake,this.events.push(`handbrake`)}step(e,t){let{spec:n}=this;t.clutch>.8?this.dumped=!1:(this.clutchPedal>.72&&t.clutch<.22||this.clutchPedal<.72&&t.clutch>.2&&this.clutchPedal-t.clutch>1.3*e)&&(this.dumped=!0),this.clutchPedal=t.clutch,this.gas=t.gas,this.brake=t.brake;let r=Math.max(1,Math.ceil(e/(1/480))),i=e/r,o=this.v;for(let e=0;e<r;e++)this.drive(i);this.acceleration=(this.v-o)/e,this.accel+=(this.acceleration-this.accel)*Math.min(1,e*9);let s=Math.abs(this.v),c=n.grip*9.81*(1-.3*this.wet),l=Math.min(n.maxSteer,Math.atan(n.wheelbase*c*(t.analogSteer?1.05:.8)/Math.max(s*s,1))),u=t.steer*l;if(t.analogSteer)this.steer+=(u-this.steer)*Math.min(1,e*12);else{let n=Math.abs(u)<Math.abs(this.steer)||u*this.steer<0?X(l/.25,.3,2.2):X(l/.45,.1,1.2);this.steer=a(this.steer,u,n*e*(t.steer===0&&s<.3?0:1))}let d=this.v/n.wheelbase*Math.tan(this.steer)/(1+.0022*s*s),f=Math.abs(d*this.v),p=c*(this.brake>.7?.8:1);this.slip=X((f-p*.82)/(p*.3),0,1),f>p&&(d*=p/f),this.yawRate+=(d-this.yawRate)*Math.min(1,e*14),s<.02&&(this.yawRate=0),this.lateral+=(this.yawRate*this.v-this.lateral)*Math.min(1,e*8);let m=n.wheelbase/2,h=this.x-Math.cos(this.a)*m,g=this.z-Math.sin(this.a)*m,_=this.a+this.yawRate*e/2;h+=Math.cos(_)*this.v*e,g+=Math.sin(_)*this.v*e,this.a+=this.yawRate*e,this.x=h+Math.cos(this.a)*m,this.z=g+Math.sin(this.a)*m,this.odometer+=s*e}drive(e){let{spec:t}=this,n=t.wheelR,r=Math.abs(this.v),i=30/Math.PI,a=0;if(this.load=0,t.drive===`ev`){let o=this.selector===`D`?1:this.selector===`R`?-1:0,s=Math.abs(this.v/n)*t.ratios[0];if(this.rpm=s*i,this.power=0,this.running&&o){let i=this.v*o,s=this.torqueAt(this.rpm)*this.gas*t.ratios[0]*.95/n;s=Math.min(s,t.ps*735/Math.max(r,1)),this.gas<.04&&i>.3&&(s=-t.mass*t.regen*X(i/3,0,1)*(1-this.gas/.04)),this.gas<.02&&this.brake<.05&&!this.handbrake&&i<1.9&&(s+=t.mass*1.4*X((1.9-i)/1.9,0,1)),o===-1&&i>7&&s>0&&(s=0),a=s*o,this.power=s*i/1e3+.4,this.load=X(s/(this.torqueAt(0)*t.ratios[0]/n),-1,1),this.soc=X(this.soc-this.power*e/3600/t.battery,0,1)}}else a=this.combustion(e);if(t.drive!==`manual`&&this.gas<.1&&r<3&&a*this.v>=0){let e=t.mass*(.42*X((2.1-r)/.6,0,1)+this.gas*30);a=X(a,-e,e)}let o=t.grip*9.81*(1-.3*this.wet),s=this.brake*10.5*t.brakeFeel;this.abs=s>o&&r>2,this.handbrake&&(s=Math.max(s,4.5)),this.selector===`P`&&t.drive!==`manual`&&(s=12),s=Math.min(s,o);let c=o*.62*t.mass;this.wheelspin=Math.abs(a)>c?X((Math.abs(a)-c)/c,0,1):0,a=X(a,-c,c);let l=.6*t.cda*this.v*r+(r>.05?Math.sign(this.v)*.011*t.mass*9.81:0);this.v+=(a-l)/t.mass*e;let u=s*e;Math.abs(this.v)<=u+1e-4?s>0&&Math.abs(a)<s*t.mass?this.v=0:this.v-=Math.sign(this.v)*Math.min(u,Math.abs(this.v)):this.v-=Math.sign(this.v)*u,s===0&&Math.abs(a)<60&&r<.04&&(this.v=0)}combustion(e){let{spec:t}=this,n=t.wheelR,r=30/Math.PI,i=this.rpm/r;this.cranking>0&&(this.cranking-=e,i=Math.max(i,24+6*Math.sin(this.cranking*40)),this.cranking<=0&&(t.drive===`manual`&&this.gear!==0&&this.clutchPedal<.6&&!this.autoClutch?(this.events.push(`stall`),i=0):(this.running=!0,i=t.idle*1.35/r,this.events.push(`start`))));let a=i*r,o=this.running?this.gas:0;this.running&&a<t.idle*1.05&&(o=Math.max(o,X((t.idle*1.05-a)/120,0,1))),a>t.redline&&(o=0,this.gas>.5&&this.running&&(this.hold+=e),this.hold>.12&&(this.hold=0,this.events.push(`limiter`))),this.shifting>0&&(this.shifting-=e,t.drive===`manual`&&(o*=.15));let s=this.torqueAt(a),c=a>5?s*.05+8+a/t.redline*t.torque[2][1]*.17:0,l=s*o*1.06-c*(this.running?1-o*.6:1.6);this.load=X(o,0,1);let u=0,d=0;if(t.drive===`manual`){let o=this.gear===0?0:this.gear<0?-t.reverse:t.ratios[this.gear-1],s=1-this.clutchPedal;if(this.autoClutch){let e=Math.abs(this.v/n*o*t.final)*r;s=this.shifting>0?0:e>t.idle*1.05?1:this.gas<.02?0:X(.32+.35*X((a-t.idle)/t.idle,0,1.4)+.2*(e/t.idle),0,.9)}let c=X((s-.3)/.45,0,1);if(o!==0&&c>0){let r=o*t.final,a=this.v/n*r,s=t.clutchNm*c*c*c*1.3;!this.dumped&&this.gas<.1&&this.brake<.05&&Math.abs(this.gear)===1&&i>a&&a>-5&&(s=Math.min(s,t.mass*(.42+this.gas*30)*n/Math.abs(r)/.93));let f=t.mass*(n/r)*(n/r),p=t.inertia*f/(t.inertia+f),m=X((i-a)*p/e*.35+l*.5,-s,s);d=m,u=m*r*.93/n}}else{this.automatic(e);let a=this.selector===`D`?1:this.selector===`R`?-1:0;if(a){let e=(a>0?t.ratios[this.gear-1]:t.reverse)*t.final,o=this.v/n*e*a,s=t.idle*2.6/r,c=t.torque[2][1],l=i>1?X(1-o/i,-.4,1):0,f=i/s*c*(i/s)*X(l*6,-.8,1)*.95,p=X((Math.abs(this.v)-5)/2,0,1)*(this.shifting>0?.25:1);p>0&&(f=Z(f,X((i-o)*9,-c*1.4,c*1.4),p)),d=f;let m=1+.9*X((l-.15)/.85,0,1)*(1-p);u=f*m*e*.93*a/n}}return(i+=(l-d)/t.inertia*e)<0&&(i=0),this.running&&i*r<420&&(this.running=!1,this.events.push(`stall`)),!this.running&&this.cranking<=0&&d===0&&(i=Math.max(0,i-90*e)),this.rpm=i*r,u}automatic(e){if(this.selector!==`D`)return;let{spec:t}=this;if(this.shifting>0)return;let n=Math.max(0,this.v)/t.wheelR*t.final*(30/Math.PI),r=t.redline-t.idle,i=t.idle+r*(t.fuel===`Diesel`?.24+.6*this.gas:.2+.72*this.gas*this.gas+.05*this.gas),a=t.idle+r*(t.fuel===`Diesel`?.09+.3*this.gas*this.gas:.06+.42*this.gas*this.gas),o=this.gear;o<t.ratios.length&&n*t.ratios[o-1]>i&&n*t.ratios[o]>a*1.08?(this.gear++,this.shifting=.32,this.events.push(`autoshift`)):o>1&&n*t.ratios[o-1]<a&&n*t.ratios[o-2]<i&&(this.gear--,this.shifting=.28,this.events.push(`autoshift`))}},Sy=(...e)=>e.map(([e,t])=>({name:e,hex:t})),Cy=[{id:`kiebitz`,name:`Kiebitz 1.0`,claim:`Der klassische Fahrschulwagen: leicht, übersichtlich, gutmütige Kupplung.`,drive:`manual`,fuel:`Benzin`,ps:75,mass:1080,wheelR:.3,wheelbase:2.45,length:3.75,width:1.7,height:1.49,ratios:[3.65,1.98,1.32,.98,.77],reverse:3.5,final:4.1,torque:[[500,88],[1500,92],[3e3,102],[4500,100],[6e3,86],[6600,60]],idle:850,redline:6300,inertia:.15,cda:.68,grip:.92,cylinders:3,maxSteer:.66,steerRatio:15,colors:Sy([`Signalrot`,`#b8231f`],[`Himmelblau`,`#5e97c4`],[`Reinweiß`,`#eceeee`],[`Minze`,`#8fbfa9`],[`Sonnengelb`,`#e2ae1f`],[`Graphit`,`#3a3f45`]),brakeFeel:.95,clutchNm:190},{id:`falke`,name:`Falke GT 2.0`,claim:`Sportcoupé mit sechs Gängen. Hängt gierig am Gas, die Kupplung will Gefühl.`,drive:`manual`,fuel:`Benzin`,ps:220,mass:1340,wheelR:.325,wheelbase:2.6,length:4.35,width:1.82,height:1.36,ratios:[3.36,2.09,1.47,1.1,.87,.72],reverse:3.2,final:3.9,torque:[[500,200],[1500,235],[2500,310],[4500,310],[6e3,262],[7e3,200]],idle:900,redline:6900,inertia:.12,cda:.63,grip:1.05,cylinders:4,maxSteer:.6,steerRatio:13,colors:Sy([`Glutorange`,`#c9481c`],[`Nachtschwarz`,`#14161a`],[`Rennblau`,`#1c4fa0`],[`Perlweiß`,`#e8e8e4`],[`Giftgrün`,`#6aa32a`],[`Purpur`,`#5d2650`]),brakeFeel:1.05,clutchNm:430},{id:`reiher`,name:`Reiher Kombi 2.0 D`,claim:`Dieselkombi mit Achtstufenautomatik. Ruhig, lang, viel Drehmoment.`,drive:`auto`,fuel:`Diesel`,ps:150,mass:1610,wheelR:.325,wheelbase:2.85,length:4.75,width:1.84,height:1.48,ratios:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],reverse:3.3,final:2.9,torque:[[600,120],[1400,300],[1800,350],[3e3,345],[4e3,265],[4700,150]],idle:780,redline:4500,inertia:.22,cda:.66,grip:.95,cylinders:4,maxSteer:.62,steerRatio:15.5,colors:Sy([`Tiefblau`,`#1d3556`],[`Silber`,`#a5abb0`],[`Schiefergrau`,`#4a5158`],[`Weiß`,`#eceeee`],[`Tannengrün`,`#24453a`],[`Bordeaux`,`#5c1a24`]),brakeFeel:1},{id:`bussard`,name:`Bussard X3.0`,claim:`SUV mit Sechszylinder und hoher Sitzposition. Breit, also Vorsicht beim Einparken.`,drive:`auto`,fuel:`Benzin`,ps:280,mass:1960,wheelR:.365,wheelbase:2.86,length:4.8,width:1.92,height:1.7,ratios:[4.38,2.86,1.92,1.37,1,.82,.73],reverse:3.4,final:3.3,torque:[[600,170],[1500,360],[2200,400],[4500,395],[6e3,320],[6600,240]],idle:720,redline:6400,inertia:.2,cda:.88,grip:.92,cylinders:6,maxSteer:.62,steerRatio:16,colors:Sy([`Kupferbraun`,`#6d4128`],[`Obsidian`,`#17191c`],[`Alpinweiß`,`#eceeee`],[`Waldgrün`,`#2c4032`],[`Stahlblau`,`#40607e`],[`Sand`,`#b5a383`]),brakeFeel:.98},{id:`kolibri`,name:`Kolibri e`,claim:`Kleiner Stromer für die Stadt. Wendig, leise, kräftige Rekuperation.`,drive:`ev`,fuel:`Strom`,ps:95,mass:1240,wheelR:.3,wheelbase:2.5,length:3.6,width:1.65,height:1.53,ratios:[9.2],reverse:9.2,final:1,torque:[[0,165],[4e3,165],[12e3,56],[14500,30]],idle:0,redline:14e3,inertia:.04,cda:.7,grip:.92,cylinders:0,maxSteer:.72,steerRatio:14,colors:Sy([`Lagune`,`#2f9c98`],[`Koralle`,`#e0705a`],[`Vanille`,`#eadfbf`],[`Weiß`,`#eceeee`],[`Flieder`,`#9a8cc0`],[`Anthrazit`,`#34383d`]),regen:2,battery:32,brakeFeel:.95},{id:`albatros`,name:`Albatros E`,claim:`Elektrische Limousine mit Allrad. Lautlos und sehr schnell: Tacho im Blick behalten.`,drive:`ev`,fuel:`Strom`,ps:340,mass:2080,wheelR:.345,wheelbase:2.95,length:4.95,width:1.9,height:1.44,ratios:[8.6],reverse:8.6,final:1,torque:[[0,530],[4500,530],[12e3,200],[16500,110]],idle:0,redline:16e3,inertia:.08,cda:.52,grip:1.02,cylinders:0,maxSteer:.62,steerRatio:14,colors:Sy([`Mondsilber`,`#b9bfc4`],[`Mitternacht`,`#111b33`],[`Schwarz`,`#101214`],[`Weiß`,`#eef0f0`],[`Karmin`,`#7c1420`],[`Nebelgrün`,`#7d9187`]),regen:1.5,battery:84,brakeFeel:1.05}],wy=e=>Cy.find(t=>t.id===e),Ty={allee:{lanes:2,laneW:3.25,median:7,walk:4,limit:50,tram:!0,oneway:!1},haupt:{lanes:1,laneW:3.5,median:0,walk:3.2,limit:50,tram:!1,oneway:!1},ring:{lanes:2,laneW:3.3,median:0,walk:3,limit:70,tram:!1,oneway:!1},wohn:{lanes:1,laneW:3,median:0,walk:2.6,limit:30,tram:!1,oneway:!1},einbahn:{lanes:1,laneW:3.8,median:0,walk:3.4,limit:30,tram:!1,oneway:!0},tramstr:{lanes:1,laneW:3.4,median:0,walk:4.4,limit:30,tram:!0,oneway:!1},land:{lanes:1,laneW:3.5,median:0,walk:1.6,limit:100,tram:!1,oneway:!1},gleis:{lanes:0,laneW:0,median:7,walk:2,limit:50,tram:!0,oneway:!1}},Ey=[{id:`A1`,x:-410,z:-285,kind:`plain`},{id:`A1b`,x:-328,z:-300,kind:`priority`,main:[`A1`,`A2`]},{id:`A2`,x:-238,z:-306,kind:`priority`,main:[`A1b`,`A3`]},{id:`A3`,x:-78,z:-300,kind:`signal`},{id:`A4`,x:92,z:-292,kind:`priority`,main:[`A3`,`A5`],stop:[`B4`]},{id:`A5`,x:262,z:-300,kind:`priority`,main:[`A4`,`A6`]},{id:`A6`,x:412,z:-280,kind:`plain`},{id:`B1`,x:-424,z:-158,kind:`priority`,main:[`A1`,`C1`]},{id:`M1`,x:-330,z:-164,kind:`rvl`},{id:`B2`,x:-240,z:-160,kind:`rvl`},{id:`M2`,x:-160,z:-162,kind:`rvl`},{id:`B3`,x:-84,z:-156,kind:`priority`,main:[`A3`,`M5`]},{id:`B4`,x:90,z:-150,kind:`rvl`},{id:`B5`,x:256,z:-158,kind:`roundabout`},{id:`B6`,x:424,z:-150,kind:`priority`,main:[`A6`,`C6`]},{id:`M4`,x:-246,z:-82,kind:`rvl`},{id:`M3`,x:-164,z:-80,kind:`rvl`},{id:`M5`,x:-82,z:-80,kind:`priority`,main:[`B3`,`C3`]},{id:`C0`,x:-540,z:14,kind:`end`},{id:`C1`,x:-424,z:8,kind:`signal`},{id:`C2`,x:-240,z:0,kind:`signal`},{id:`C3`,x:-80,z:-4,kind:`signal`},{id:`C4`,x:92,z:0,kind:`signal`},{id:`C5`,x:260,z:10,kind:`signal`},{id:`C6`,x:422,z:16,kind:`signal`},{id:`C7`,x:540,z:20,kind:`end`},{id:`D1`,x:-416,z:138,kind:`priority`,main:[`C1`,`E1`],stop:[`D2`]},{id:`D2`,x:-244,z:134,kind:`rvl`},{id:`D3`,x:-80,z:132,kind:`roundabout`},{id:`D4`,x:96,z:138,kind:`rvl`},{id:`D5`,x:262,z:140,kind:`priority`,main:[`C5`,`E5`],stop:[`D4`,`D6`]},{id:`D6`,x:414,z:146,kind:`priority`,main:[`C6`,`E6`]},{id:`E1`,x:-400,z:262,kind:`plain`},{id:`E2`,x:-236,z:276,kind:`priority`,main:[`E1`,`E3`]},{id:`E3`,x:-76,z:268,kind:`signal`},{id:`E4`,x:98,z:272,kind:`priority`,main:[`E3`,`E5`],stop:[`D4`]},{id:`E5`,x:264,z:276,kind:`roundabout`},{id:`E6`,x:398,z:262,kind:`plain`},{id:`L1`,x:272,z:366,kind:`plain`},{id:`L2`,x:-232,z:372,kind:`plain`},{id:`U1`,x:-1300,z:-1300,kind:`end`},{id:`U2`,x:1300,z:-1300,kind:`end`}],e2=[!0,!0],t2=[{a:`A1`,b:`A1b`,cls:`ring`,name:`Nordring`,use:`wohnen`},{a:`A1b`,b:`A2`,cls:`ring`,name:`Nordring`,use:`wohnen`},{a:`A2`,b:`A3`,cls:`ring`,name:`Nordring`,use:`gewerbe`,via:[{x:-160,z:-312}],trees:!0},{a:`A3`,b:`A4`,cls:`ring`,name:`Nordring`,use:`gewerbe`,trees:!0},{a:`A4`,b:`A5`,cls:`ring`,name:`Nordring`,use:`gewerbe`,trees:!0},{a:`A5`,b:`A6`,cls:`ring`,name:`Nordring`,use:`wohnen`},{a:`A1`,b:`B1`,cls:`haupt`,name:`Weststraße`,use:`wohnen`,trees:!0},{a:`B1`,b:`C1`,cls:`haupt`,name:`Weststraße`,use:`stadt`,park:[!0,!1]},{a:`C1`,b:`D1`,cls:`haupt`,name:`Weststraße`,use:`stadt`,park:[!1,!0]},{a:`D1`,b:`E1`,cls:`haupt`,name:`Weststraße`,use:`wohnen`,trees:!0},{a:`A6`,b:`B6`,cls:`haupt`,name:`Bahnhofstraße`,use:`wohnen`,trees:!0},{a:`B6`,b:`C6`,cls:`haupt`,name:`Bahnhofstraße`,use:`stadt`,zebra:[.5]},{a:`C6`,b:`D6`,cls:`haupt`,name:`Bahnhofstraße`,use:`stadt`,park:[!0,!1]},{a:`D6`,b:`E6`,cls:`haupt`,name:`Bahnhofstraße`,use:`wohnen`,trees:!0},{a:`B1`,b:`M1`,cls:`wohn`,name:`Amselweg`,use:`villen`,park:[!0,!1]},{a:`M1`,b:`B2`,cls:`wohn`,name:`Amselweg`,use:`villen`,park:[!1,!0]},{a:`B2`,b:`M2`,cls:`wohn`,name:`Amselweg`,use:`wohnen`,park:e2},{a:`M2`,b:`B3`,cls:`wohn`,name:`Amselweg`,use:`wohnen`,park:[!0,!1]},{a:`A1b`,b:`M1`,cls:`wohn`,name:`Drosselgasse`,use:`villen`,park:[!0,!1],via:[{x:-322,z:-232}]},{a:`A2`,b:`B2`,cls:`wohn`,name:`Schillerstraße`,use:`wohnen`,park:e2},{a:`B2`,b:`M4`,cls:`wohn`,name:`Schillerstraße`,use:`wohnen`,park:[!0,!1]},{a:`M4`,b:`C2`,cls:`wohn`,name:`Schillerstraße`,use:`stadt`,park:[!0,!1]},{a:`M2`,b:`M3`,cls:`wohn`,name:`Finkenweg`,use:`wohnen`,park:[!1,!0]},{a:`M4`,b:`M3`,cls:`wohn`,name:`Meisenweg`,use:`wohnen`,park:[!0,!1]},{a:`M3`,b:`M5`,cls:`wohn`,name:`Meisenweg`,use:`wohnen`,park:[!1,!0]},{a:`A3`,b:`B3`,cls:`haupt`,name:`Goethestraße`,use:`stadt`,park:e2,trees:!0},{a:`B3`,b:`M5`,cls:`haupt`,name:`Goethestraße`,use:`stadt`,park:[!0,!1]},{a:`M5`,b:`C3`,cls:`haupt`,name:`Goethestraße`,use:`stadt`},{a:`C3`,b:`D3`,cls:`haupt`,name:`Goethestraße`,use:`stadt`,park:[!0,!1],zebra:[.8]},{a:`D3`,b:`E3`,cls:`haupt`,name:`Goethestraße`,use:`stadt`,park:e2,trees:!0},{a:`A4`,b:`B4`,cls:`wohn`,name:`Gartenstraße`,use:`wohnen`,park:e2},{a:`B4`,b:`C4`,cls:`wohn`,name:`Gartenstraße`,use:`stadt`,park:[!0,!1]},{a:`B3`,b:`B4`,cls:`wohn`,name:`Schulstraße`,use:`wohnen`,park:[!1,!0],zebra:[.62],school:!0,via:[{x:6,z:-164}]},{a:`B4`,b:`B5`,cls:`wohn`,name:`Schulstraße`,use:`wohnen`,park:[!0,!1],trees:!0},{a:`A5`,b:`B5`,cls:`haupt`,name:`Parkstraße`,use:`wohnen`,trees:!0},{a:`B5`,b:`C5`,cls:`haupt`,name:`Parkstraße`,use:`stadt`,park:e2,zebra:[.2]},{a:`B5`,b:`B6`,cls:`haupt`,name:`Ulmenstraße`,use:`wohnen`,park:[!0,!1],trees:!0},{a:`C0`,b:`C1`,cls:`gleis`,name:`Betriebsgleis`,use:`feld`},{a:`C1`,b:`C2`,cls:`allee`,name:`Lindenallee`,use:`stadt`,trees:!0,tramstop:.55},{a:`C2`,b:`C3`,cls:`allee`,name:`Lindenallee`,use:`stadt`,trees:!0},{a:`C3`,b:`C4`,cls:`tramstr`,name:`Hauptstraße`,use:`markt`,tramstop:.5},{a:`C4`,b:`C5`,cls:`tramstr`,name:`Hauptstraße`,use:`stadt`},{a:`C5`,b:`C6`,cls:`allee`,name:`Bahnhofsallee`,use:`stadt`,trees:!0,tramstop:.5},{a:`C6`,b:`C7`,cls:`gleis`,name:`Betriebsgleis`,use:`feld`},{a:`C2`,b:`D2`,cls:`wohn`,name:`Mühlenstraße`,use:`stadt`,park:e2},{a:`D1`,b:`D2`,cls:`wohn`,name:`Rosenweg`,use:`wohnen`,park:[!0,!1],via:[{x:-330,z:146}]},{a:`D2`,b:`D3`,cls:`wohn`,name:`Marktstraße`,use:`stadt`,park:[!1,!0]},{a:`D3`,b:`D4`,cls:`wohn`,name:`Marktstraße`,use:`markt`,park:[!0,!1],zebra:[.5]},{a:`D4`,b:`D5`,cls:`wohn`,name:`Marktstraße`,use:`stadt`,park:e2},{a:`D5`,b:`D6`,cls:`wohn`,name:`Kirchweg`,use:`wohnen`,park:[!0,!1],via:[{x:338,z:134}]},{a:`C4`,b:`D4`,cls:`einbahn`,name:`Brunnengasse`,use:`markt`,park:[!0,!1]},{a:`D4`,b:`E4`,cls:`wohn`,name:`Brunnengasse`,use:`stadt`,park:[!1,!0]},{a:`D2`,b:`E2`,cls:`wohn`,name:`Mühlenstraße`,use:`wohnen`,park:e2},{a:`C5`,b:`D5`,cls:`haupt`,name:`Parkstraße`,use:`stadt`,park:[!1,!0]},{a:`D5`,b:`E5`,cls:`haupt`,name:`Parkstraße`,use:`stadt`,trees:!0},{a:`E1`,b:`E2`,cls:`haupt`,name:`Südring`,use:`wohnen`,trees:!0},{a:`E2`,b:`E3`,cls:`haupt`,name:`Südring`,use:`gewerbe`,trees:!0,via:[{x:-156,z:266}]},{a:`E3`,b:`E4`,cls:`haupt`,name:`Südring`,use:`gewerbe`,works:!0},{a:`E4`,b:`E5`,cls:`haupt`,name:`Südring`,use:`gewerbe`,trees:!0},{a:`E5`,b:`E6`,cls:`haupt`,name:`Südring`,use:`wohnen`,trees:!0},{a:`E5`,b:`L1`,cls:`land`,name:`Seestraße`,use:`feld`,limit:50},{a:`L1`,b:`L2`,cls:`land`,name:`Landstraße 27`,use:`feld`,limit:100,via:[{x:250,z:470},{x:110,z:520},{x:-40,z:480},{x:-170,z:500},{x:-240,z:440}],trees:!0},{a:`L2`,b:`E2`,cls:`land`,name:`Seestraße`,use:`feld`,limit:50},{a:`U1`,b:`U2`,cls:`land`,name:`Übungsstraße`,use:`feld`,limit:70,practice:!0}],n2=11.8,r2=15.5,i2=2.2,a2=6,o2=class{nodes=[];edges=[];lanes=[];conns=[];crossings=[];bays=[];walks=[];walkNodes=[];byId=new Map;constructor(){for(let[e,t]of Ey.entries()){let n={id:t.id,def:t,x:t.x,z:t.z,arms:[],conns:[],radius:0,offset:e*7.3%41};this.nodes.push(n),this.byId.set(t.id,n)}for(let e of t2)this.addEdge(e);for(let e of this.nodes)this.layoutNode(e);for(let e of this.edges)this.trim(e);for(let e of this.nodes)this.connect(e);this.conflicts(),this.buildWalks(),this.buildBays()}addEdge(e){let t=this.byId.get(e.a),n=this.byId.get(e.b),r=Ty[e.cls],i=new s(l([t,...e.via??[],n],3)),a=r.oneway?r.laneW/2:r.median/2+r.lanes*r.laneW,o={i:this.edges.length,def:e,prof:r,a:t,b:n,full:i,center:i,hw:a,outer:a+r.walk,limit:e.limit??r.limit,lanes:[],crossings:[],trimA:0};e.park?.some(Boolean)&&(o.outer+=i2);let c=Math.atan2(i.at(14).z-t.z,i.at(14).x-t.x),u=i.at(i.length-14),d=Math.atan2(u.z-n.z,u.x-n.x);o.armA={node:t,edge:o,end:0,a:c,setback:0,ctrl:`none`,group:0,other:n},o.armB={node:n,edge:o,end:1,a:d,setback:0,ctrl:`none`,group:0,other:t},t.arms.push(o.armA),n.arms.push(o.armB),this.edges.push(o)}layoutNode(e){e.arms.sort((e,t)=>e.a-t.a);let{kind:t,main:n,stop:r}=e.def;for(let i of e.arms)i.group=+(Math.abs(Math.sin(i.a-e.arms[0].a))>.7),t===`signal`?i.ctrl=`signal`:t===`roundabout`?i.ctrl=`circle`:t===`priority`&&(i.ctrl=n.includes(i.other.id)?`main`:r?.includes(i.other.id)?`stop`:`yield`);if(t===`signal`){let t=e=>Math.abs(Math.cos(e.a))>.7;for(let n of e.arms)n.group=+!t(n)}if(t===`end`)e.arms[0].setback=0;else{if(t===`plain`)for(let t of e.arms)t.setback=7;else if(t===`roundabout`)for(let t of e.arms)t.setback=20.5;else{for(let t of e.arms)t.setback=7;for(let t=0;t<e.arms.length;t++){let n=e.arms[t],r=e.arms[(t+1)%e.arms.length],i=r.a-n.a;if(i<=0&&(i+=Math.PI*2),i>2.8)continue;let[a,o]=s2(n,r,n.edge.hw,r.edge.hw),s=a2/Math.tan(i/2);n.setback=Math.max(n.setback,a+s),r.setback=Math.max(r.setback,o+s)}}e.radius=Math.max(...e.arms.map(e=>e.setback))+1}}trim(e){let{def:t,prof:n}=e;e.trimA=e.armA.setback,e.center=new s(e.full.slice(e.armA.setback,e.full.length-e.armB.setback,0,3));let r=e.center.length,i=(n,i,a,o)=>{let c=[],l=Math.max(2,Math.ceil(r/3)),u=t.works&&n===1&&!o?{s0:r/2-20,s1:r/2+20}:void 0;for(let t=0;t<=l;t++){let i=n===1?r*t/l:r-r*t/l,o=a;if(u){let e=X((i-u.s0)/14,0,1)*X((u.s1-i)/14,0,1);o=a-2*a*Math.min(1,e*1.6)}let s=e.center.at(i,n*o);c.push({x:s.x,z:s.z})}let d=new s(c),f=n===1?e.b:e.a,p=n===1?e.armB:e.armA,m={id:this.lanes.length,edge:e,dir:n,idx:i,path:d,from:n===1?e.a:e.b,to:f,tram:o,out:[],stop:d.length-(e=>e===`signal`?5.6:e===`circle`?1:.8)(p.ctrl),crossings:[],works:u};this.lanes.push(m),e.lanes.push(m)};if(n.oneway)i(1,0,0,!1);else for(let e of[1,-1])for(let t=0;t<n.lanes;t++)i(e,t,n.median/2+n.laneW*(t+.5),!1);n.tram&&(i(1,0,1.65,!0),i(-1,0,1.65,!0));let a=(n,r,i)=>{let a=e.hw+(t.park?.some(Boolean),0),o=e.center.at(n,-a-.4),c=e.center.at(n,a+.4),l={id:this.crossings.length,kind:r,edge:e,s:n,arm:i,path:new s([o,c]),width:r===`zebra`?4:3.4,users:new Set};this.crossings.push(l),e.crossings.push(l),i&&(i.crossing=l);for(let t of e.lanes)t.crossings.push({s:t.path.project(e.center.at(n).x,e.center.at(n).z).s,c:l})};if(t.cls!==`gleis`&&t.cls!==`land`){for(let t of[e.armA,e.armB]){let e=e=>t.end===0?e:r-e;t.ctrl===`signal`&&a(e(2.8),`signal`,t),t.ctrl===`circle`&&a(e(8),`zebra`,t)}for(let e of t.zebra??[])a(r*e,`zebra`)}e.crossings.sort((e,t)=>e.s-t.s);for(let t of e.lanes)t.crossings.sort((e,t)=>e.s-t.s)}connect(e){let t=t=>t.edge.lanes.filter(n=>n.to===e&&t.end===1==(n.dir===1)),n=t=>t.edge.lanes.filter(n=>n.from===e&&t.end===0==(n.dir===1));for(let r of e.arms){let i=t(r),a=i.filter(e=>!e.tram),o=e.arms.filter(e=>e!==r).map(e=>({armOut:e,turn:c2(r,e),outs:n(e)})),s=o.some(e=>e.turn===`right`&&e.outs.some(e=>!e.tram)),c=o.some(e=>e.turn===`straight`&&e.outs.some(e=>!e.tram));for(let{armOut:t,turn:n,outs:l}of o)for(let o of i){if(o.tram){let i=l.find(e=>e.tram);i&&n===`straight`&&this.addConn(e,o,i,n,r,t);continue}let i=l.filter(e=>!e.tram);if(!i.length)continue;let u=a.length-1,d;(d=e.def.kind===`plain`?i[Math.min(o.idx,i.length-1)]:a.length===1?n===`left`?i[0]:i[i.length-1]:n===`left`?o.idx===0?i[0]:!s&&!c&&o.idx===u?i[i.length-1]:void 0:n===`right`?o.idx===u?i[i.length-1]:void 0:i[o.idx]??(s?void 0:i[i.length-1]))&&this.addConn(e,o,d,n,r,t)}}}addConn(e,t,n,r,i,a){let o=t.path.at(t.path.length),u=n.path.at(0),d;if(e.def.kind===`roundabout`){let t=i.a-.62,n=a.a+.62;for(;n>t-.05;)n-=Math.PI*2;t-n>Math.PI*2-.4&&(n+=Math.PI*2);let r=[],s=Math.max(1,Math.ceil((t-n)/.35));for(let i=0;i<=s;i++){let a=t+(n-t)*i/s;r.push({x:e.x+Math.cos(a)*n2,z:e.z+Math.sin(a)*n2})}let c={x:o.x+Math.cos(o.a)*2,z:o.z+Math.sin(o.a)*2},f={x:u.x-Math.cos(u.a)*2,z:u.z-Math.sin(u.a)*2};d=l([o,c,...r,f,u],1.5)}else{let e=Math.hypot(o.x-u.x,o.z-u.z),t=r===`straight`?e/3:e*.42;d=c(o,{x:o.x+Math.cos(o.a)*t,z:o.z+Math.sin(o.a)*t},{x:u.x-Math.cos(u.a)*t,z:u.z-Math.sin(u.a)*t},u,Math.max(4,Math.ceil(e/1.5)))}let f={id:this.conns.length,node:e,from:t,to:n,path:new s(d),turn:r,armIn:i,armOut:a,conflicts:[],tram:t.tram};this.conns.push(f),e.conns.push(f),t.out.push(f)}conflicts(){for(let e of this.nodes)for(let t of e.conns)for(let n of e.conns){if(t===n||t.from===n.from||t.armIn===n.armIn&&!t.tram&&!n.tram&&(e.def.kind!==`plain`||t.to!==n.to))continue;let r=t.tram||n.tram?2.7:2.3,i=1/0,a=-1,o=1/0,s=-1;for(let e=0;e<=t.path.length;e+=.8){let c=t.path.at(e),l=n.path.project(c.x,c.z);l.d<r&&(i=Math.min(i,e),a=Math.max(a,e),o=Math.min(o,l.s),s=Math.max(s,l.s))}a>=0&&t.conflicts.push({c:n,s0:i,s1:a,o0:o,o1:s})}}buildWalks(){let e=new Map,t=t=>{let n=e.get(t);return n===void 0&&(n=this.walkNodes.length,e.set(t,n),this.walkNodes.push([])),n},n=e=>{this.walkNodes[e.a].push(this.walks.length),this.walkNodes[e.b].push(this.walks.length),this.walks.push(e)},r=e=>e.outer-e.prof.walk*.45,i=e=>e.def.cls!==`gleis`&&e.def.cls!==`land`;for(let e of this.edges)if(i(e)){for(let i of[1,-1]){let a=[0,...e.crossings.map(e=>e.s),e.center.length],o=t=>`${e.i}:${i}:${t===0?`a`:t===a.length-1?`b`:t}`;for(let c=0;c+1<a.length;c++)n({path:new s(e.center.slice(a[c],a[c+1],i*r(e),4)),a:t(o(c)),b:t(o(c+1)),edge:e,side:i})}for(let[i,a]of e.crossings.entries())n({path:new s([e.center.at(a.s,-r(e)),e.center.at(a.s,r(e))]),a:t(`${e.i}:-1:${i+1}`),b:t(`${e.i}:1:${i+1}`),crossing:a,edge:e})}for(let e of this.nodes)for(let a=0;a<e.arms.length;a++){let o=e.arms[a],c=e.arms[(a+1)%e.arms.length];if(e.arms.length<2||!i(o.edge)||!i(c.edge))continue;let l=o.end===0?1:-1,u=c.end===0?-1:1,d=o.edge.center.at(o.end===0?0:o.edge.center.length,l*r(o.edge)),f=c.edge.center.at(c.end===0?0:c.edge.center.length,u*r(c.edge));n({path:new s(this.corner(e,o,c,r(o.edge),r(c.edge),1,d,f)),a:t(`${o.edge.i}:${l}:${o.end?`b`:`a`}`),b:t(`${c.edge.i}:${u}:${c.end?`b`:`a`}`)})}}corner(e,t,n,r,i,a,o,s,l=8){let u=(e,t,n)=>e.edge.center.at(e.end===0?0:e.edge.center.length,(n?1:-1)*(e.end===0?1:-1)*t),d=o??u(t,r,!0),f=s??u(n,i,!1);if(e.def.kind===`roundabout`){let a=r2+(r-t.edge.hw),o=n.a-t.a;o<=0&&(o+=Math.PI*2);let s=Math.min(Math.asin(X((r+2)/a,-1,1)),o*.45),c=Math.min(Math.asin(X((i+2)/a,-1,1)),o*.45),u=[d],p=l*2;for(let n=0;n<=p;n++){let r=t.a+s+(o-s-c)*n/p;u.push({x:e.x+Math.cos(r)*a,z:e.z+Math.sin(r)*a})}return u.push(f),u}let p=n.a-t.a;if(p<=0&&(p+=Math.PI*2),p>2.8||e.def.kind===`plain`){let e=Math.hypot(d.x-f.x,d.z-f.z)/3;return c(d,{x:d.x-Math.cos(t.a)*e,z:d.z-Math.sin(t.a)*e},{x:f.x-Math.cos(n.a)*e,z:f.z-Math.sin(n.a)*e},f,l+2)}let[m,h]=s2(t,n,r,i),g=a/Math.tan(p/2),_={x:-Math.sin(t.a),z:Math.cos(t.a)},v={x:e.x+Math.cos(t.a)*m+_.x*r,z:e.z+Math.sin(t.a)*m+_.z*r};return[d,...((e,t,n,r)=>c(e,{x:Z(e.x,t.x,2/3),z:Z(e.z,t.z,2/3)},{x:Z(n.x,t.x,2/3),z:Z(n.z,t.z,2/3)},n,r))({x:v.x+Math.cos(t.a)*g,z:v.z+Math.sin(t.a)*g},v,{x:v.x+Math.cos(n.a)*g,z:v.z+Math.sin(n.a)*g},l),f]}buildBays(){let e=o(77);for(let t of this.edges)for(let[n,r]of[[0,1],[1,-1]])if(t.def.park?.[n])for(let n=14;n<t.center.length-14;n+=6){if(t.crossings.some(e=>Math.abs(e.s-n)<9))continue;let i=t.center.at(n,r*(t.hw+i2/2-.05));this.bays.push({edge:t,side:r,s:n,x:i.x,z:i.z,a:r===1?i.a:i.a+Math.PI,taken:e()<.68,seed:Math.floor(e()*1e6)})}}pickSpot(e,t,n){let r=null;for(let i of this.edges){if(i.def.cls===`gleis`||i.def.practice)continue;let a=i.center.project(e,t);a.d<(r?.d??n)&&(r={e:i,...a})}if(!r)return null;let{e:i}=r,a=i.center.length,o=i.prof.oneway||r.lat>=0?1:-1,s=Math.min(a-22,Math.max(12,o===1?r.s:a-r.s));return{edge:i,dir:o,s:Math.max(5,s)}}locate(e,t,n=40){let r=null,i=n;for(let n of this.edges){let a=n.center.project(e,t),o=a.d-n.hw;o<i&&(i=o,r={edge:n,...a})}return r}nodeAt(e,t){for(let n of this.nodes)if(n.arms.length>1&&Math.hypot(n.x-e,n.z-t)<n.radius+2)return n;return null}};function s2(e,t,n,r){let i=t.a-e.a,a=Math.sin(i),o=Math.cos(i);return[(r+n*o)/a,(n+r*o)/a]}function c2(e,t){let n=i(t.a-(e.a+Math.PI));return n>.6?`right`:n<-.6?`left`:`straight`}var l2={rot:{title:`Rote Ampel überfahren`,why:`Rot heißt: vor der Haltelinie warten, auch wenn die Kreuzung frei aussieht.`,law:`§ 37 StVO`,fine:90,flens:1,points:10,say:`Die Ampel war rot! Bei Rot musst du vor der Haltelinie stehen bleiben.`},gelbrot:{title:`Zu früh gestartet`,why:`Rot-Gelb bedeutet nur: gleich wird es grün. Losfahren erst bei Grün.`,law:`§ 37 StVO`,fine:10,flens:0,points:4,say:`Warte auf Grün. Rot und Gelb heißt nur: bereit machen.`},stopp:{title:`Stoppschild missachtet`,why:`Am Stoppschild müssen die Räder an der Haltelinie wirklich stillstehen.`,law:`§ 8 StVO, Zeichen 206`,fine:10,flens:0,points:8,say:`Am Stoppschild musst du ganz anhalten. Rollen reicht nicht.`},vorfahrt:{title:`Vorfahrt genommen`,why:`Der andere war auf der Vorfahrtstraße und musste wegen dir bremsen.`,law:`§ 8 StVO`,fine:100,flens:1,points:10,say:`Du hast jemandem die Vorfahrt genommen.`},rvl:{title:`Rechts vor links missachtet`,why:`Ohne Schilder und Ampel hat Vorfahrt, wer von rechts kommt.`,law:`§ 8 StVO`,fine:100,flens:1,points:10,say:`Hier gilt rechts vor links. Der andere hatte Vorfahrt.`},linksabbieger:{title:`Gegenverkehr nicht durchgelassen`,why:`Wer links abbiegt, lässt den Gegenverkehr erst durch.`,law:`§ 9 Abs. 3 StVO`,fine:100,flens:1,points:10,say:`Beim Linksabbiegen hat der Gegenverkehr Vorrang.`},zebra:{title:`Am Zebrastreifen nicht gehalten`,why:`Will jemand erkennbar über den Zebrastreifen, fährst du langsam heran und hältst.`,law:`§ 26 StVO`,fine:80,flens:1,points:10,say:`Am Zebrastreifen haben Fußgänger Vorrang!`},fussgaenger:{title:`Fußgänger beim Abbiegen übersehen`,why:`Beim Abbiegen haben Fußgänger, die geradeaus über die Straße gehen, Vorrang.`,law:`§ 9 Abs. 3 StVO`,fine:140,flens:1,points:10,say:`Achtung, Fußgänger! Beim Abbiegen musst du sie durchlassen.`},tram:{title:`Straßenbahn behindert`,why:`Die Bahn kann nicht ausweichen und bremst schlecht. Lass sie zuerst fahren.`,law:`§ 2 Abs. 3, § 9 StVO`,fine:70,flens:1,points:10,say:`Die Straßenbahn musst du durchlassen.`},tempo:{title:`Zu schnell gefahren`,why:`Achte auf Schilder: in der Stadt 50, in der Zone 30.`,law:`§ 3 StVO`,fine:30,flens:0,points:4,say:`Du bist zu schnell. Achte auf dein Tempo.`},blinker:{title:`Nicht geblinkt`,why:`Vor jedem Abbiegen und Spurwechsel rechtzeitig und deutlich blinken.`,law:`§ 9 Abs. 1, § 7 Abs. 5 StVO`,fine:10,flens:0,points:4,say:`Du hast vergessen zu blinken.`},blinkerFalsch:{title:`Falsch geblinkt`,why:`Dein Blinker zeigte in eine andere Richtung, als du gefahren bist. Andere verlassen sich darauf.`,law:`§ 1 Abs. 2 StVO`,fine:10,flens:0,points:4,say:`Dein Blinker hat nicht zur Fahrtrichtung gepasst.`},kreisBlinker:{title:`Im Kreisverkehr falsch geblinkt`,why:`Beim Einfahren nicht blinken, beim Herausfahren rechts blinken.`,law:`§ 8 Abs. 1a StVO`,fine:10,flens:0,points:3,say:`Im Kreisverkehr blinkst du nur beim Herausfahren, und zwar rechts.`},schulterblick:{title:`Schulterblick vergessen`,why:`Im toten Winkel verschwinden Radfahrer und sogar Autos. Vor Abbiegen und Spurwechsel kurz zur Seite schauen (J oder L).`,law:`§ 9 Abs. 1 StVO`,fine:0,flens:0,points:3,say:`Denk an den Schulterblick.`},gegenspur:{title:`Auf der Gegenfahrbahn`,why:`Es gilt das Rechtsfahrgebot. Links nur kurz, um Hindernisse zu umfahren.`,law:`§ 2 Abs. 2 StVO`,fine:40,flens:0,points:8,say:`Du fährst auf der falschen Straßenseite. Bitte rechts fahren!`},gehweg:{title:`Gehweg befahren`,why:`Der Gehweg gehört den Fußgängern.`,law:`§ 2 Abs. 1 StVO`,fine:55,flens:0,points:6,say:`Runter vom Gehweg!`},gleis:{title:`Auf dem Gleiskörper gefahren`,why:`Das grüne Gleisbett ist nur für die Straßenbahn.`,law:`§ 2 Abs. 1 StVO`,fine:10,flens:0,points:6,say:`Das Gleisbett ist nur für die Straßenbahn.`},einbahn:{title:`Falsch herum in der Einbahnstraße`,why:`Das rote Schild mit weißem Balken verbietet die Einfahrt.`,law:`§ 41 StVO, Zeichen 267`,fine:50,flens:0,points:10,say:`Halt! Das ist eine Einbahnstraße, du fährst in die falsche Richtung.`},verboten:{title:`Verbotene Einfahrt`,why:`Hier darf nur die Straßenbahn fahren.`,law:`§ 41 StVO, Zeichen 267`,fine:50,flens:0,points:8,say:`Hier darfst du nicht hineinfahren.`},linie:{title:`Durchgezogene Linie überfahren`,why:`Kurz vor der Ampel sind Spurwechsel tabu. Ordne dich früher ein.`,law:`§ 41 StVO, Zeichen 295`,fine:10,flens:0,points:4,say:`Die Linie ist durchgezogen. Hier darfst du die Spur nicht mehr wechseln.`},abstand:{title:`Zu dicht aufgefahren`,why:`In der Stadt mindestens eine Sekunde Abstand, außerorts zwei Sekunden oder halber Tacho.`,law:`§ 4 StVO`,fine:25,flens:0,points:5,say:`Halte mehr Abstand zum Vordermann.`},radabstand:{title:`Radfahrer zu eng überholt`,why:`Innerorts mindestens 1,5 Meter, außerorts 2 Meter Abstand. Sonst dahinter bleiben.`,law:`§ 5 Abs. 4 StVO`,fine:30,flens:0,points:8,say:`Das war zu eng! Beim Überholen von Radfahrern brauchst du eineinhalb Meter Abstand.`},licht:{title:`Ohne Licht gefahren`,why:`Bei Dunkelheit, Dämmerung und starkem Regen Abblendlicht einschalten (Taste B).`,law:`§ 17 StVO`,fine:20,flens:0,points:5,say:`Schalte bitte das Abblendlicht ein.`},fernlicht:{title:`Gegenverkehr geblendet`,why:`Fernlicht rechtzeitig abblenden, wenn dir jemand entgegenkommt.`,law:`§ 17 Abs. 2 StVO`,fine:20,flens:0,points:3,say:`Bitte abblenden, du blendest den Gegenverkehr.`},gurt:{title:`Nicht angeschnallt`,why:`Erst gurten, dann starten (Taste U).`,law:`§ 21a StVO`,fine:30,flens:0,points:4,say:`Du bist nicht angeschnallt!`},handbremse:{title:`Mit angezogener Handbremse gefahren`,why:`Vor dem Anfahren die Handbremse lösen (Leertaste).`,law:``,fine:0,flens:0,points:1,say:`Die Handbremse ist noch angezogen.`},unfall:{title:`Unfall mit einem Fahrzeug`,why:`Vorausschauend fahren, Abstand halten und im Zweifel bremsen.`,law:`§ 1 Abs. 2 StVO`,fine:145,flens:1,points:20,say:`Das war ein Unfall! Bleib stehen und atme durch.`},personenschaden:{title:`Person angefahren`,why:`Das darf nie passieren. Runter vom Gas, sobald Menschen am Straßenrand unterwegs sind.`,law:`§ 1, § 3 Abs. 2a StVO`,fine:0,flens:3,points:50,say:`Stopp! Du hast jemanden angefahren.`},rempler:{title:`Hindernis gerammt`,why:`Beim Rangieren langsam fahren und in die Spiegel schauen.`,law:`§ 1 Abs. 2 StVO`,fine:35,flens:0,points:8,say:`Vorsicht! Du hast etwas gerammt.`},sonder:{title:`Rettungswagen behindert`,why:`Bei Blaulicht und Martinshorn sofort Platz machen: rechts heranfahren, langsam werden.`,law:`§ 38 StVO`,fine:240,flens:2,points:10,say:`Mach Platz für den Rettungswagen! Fahr rechts heran.`},hupe:{title:`Unnötig gehupt`,why:`Hupen darfst du innerorts nur bei Gefahr.`,law:`§ 16 StVO`,fine:5,flens:0,points:1,say:`Hupen bitte nur bei Gefahr.`},blinkerAn:{title:`Blinker vergessen auszuschalten`,why:`Ein vergessener Blinker verwirrt die anderen.`,law:``,fine:0,flens:0,points:1,say:`Dein Blinker ist noch an.`},langsam:{title:`Verkehr aufgehalten`,why:`Ohne Grund darfst du nicht so langsam fahren, dass du andere behinderst.`,law:`§ 3 Abs. 2 StVO`,fine:20,flens:0,points:2,say:`Du kannst ruhig etwas schneller fahren.`},abgewuergt:{title:`Motor abgewürgt`,why:`Kupplung bis zum Schleifpunkt kommen lassen, etwas Gas dazu, dann langsam ganz loslassen.`,law:``,fine:0,flens:0,points:1,say:`Abgewürgt. Macht nichts: Kupplung treten und neu starten.`},getriebe:{title:`Ohne Kupplung geschaltet`,why:`Zum Schalten die Kupplung ganz durchtreten (Umschalt links).`,law:``,fine:0,flens:0,points:1,say:`Zum Schalten musst du die Kupplung ganz durchtreten.`},spur:{title:`Aus der falschen Spur abgebogen`,why:`Die Pfeile auf der Fahrbahn zeigen, wohin du von deiner Spur aus fahren darfst.`,law:`§ 41 StVO, Zeichen 297`,fine:10,flens:0,points:6,say:`Von dieser Spur darfst du hier nicht abbiegen. Achte auf die Pfeile.`},engstelle:{title:`Gegenverkehr an der Engstelle behindert`,why:`Das Hindernis ist auf deiner Seite, also wartest du.`,law:`§ 6 StVO`,fine:20,flens:0,points:6,say:`An der Engstelle hat der Gegenverkehr Vorrang.`},blockiert:{title:`Kreuzung blockiert`,why:`Fahr erst in die Kreuzung, wenn du sie auch wieder verlassen kannst.`,law:`§ 11 StVO`,fine:20,flens:0,points:4,say:`Du blockierst die Kreuzung.`}},u2={licht:45,gurt:30,gegenspur:12,gehweg:8,langsam:60,blinkerAn:30,handbremse:15,hupe:12,abstand:18,fernlicht:25,unfall:4,rempler:4,vorfahrt:9,rvl:9,linksabbieger:9,tram:9,abgewuergt:3,getriebe:20,schulterblick:5},d2=class{net;traffic;car;state;opt;entries=[];good=0;time=0;muted=!1;limit=50;edge=null;dir=1;along=0;junction=null;onFault=()=>{};onUpdate=()=>{};onGood=()=>{};last=new Map;timers=new Map;speeding=null;limitT=0;prevFront=-1;minV=99;stopArmed=!1;lane=-1;laneT=0;blinkSeen={l:99,r:99};blinkDist=0;yielded=!1;horns=0;constructor(e,t,n,r,i){this.net=e,this.traffic=t,this.car=n,this.state=r,this.opt=i}get points(){return this.entries.reduce((e,t)=>e+t.points,0)}fault(e,t,n=1){if(this.muted)return null;let r=this.last.get(e);if(r!==void 0&&this.time-r<(u2[e]??6))return null;this.last.set(e,this.time);let i=l2[e],a={id:e,t:this.time,x:this.car.x,z:this.car.z,points:i.points*n,fine:i.fine,flens:i.flens,detail:t};return this.entries.push(a),this.onFault(a),a}held(e,t,n,r){let i=t?(this.timers.get(e)??0)+r:0;return this.timers.set(e,i),i>=n}horn(){let e=this.car;!(this.traffic.cutoffs.length>0||[...this.traffic.vehicles,...this.traffic.people].some(t=>{let n=t.x-e.x,r=t.z-e.z,i=n*Math.cos(e.a)+r*Math.sin(e.a);return i>0&&i<14&&Math.abs(-n*Math.sin(e.a)+r*Math.cos(e.a))<1.6}))&&++this.horns>1&&this.fault(`hupe`)}step(e){this.time+=e;let{car:t,net:n,state:r,traffic:i}=this,a=t.v,o=Math.abs(a)*3.6,s=t.spec.length/2;this.blinkSeen.l=r.blink===-1&&!r.hazard?0:this.blinkSeen.l+e,this.blinkSeen.r=r.blink===1&&!r.hazard?0:this.blinkSeen.r+e,r.lookL+=e,r.lookR+=e;let c=n.locate(t.x,t.z,6),l=c&&c.s>.05&&c.s<c.edge.center.length-.05?c:null;if(l){let n=l.edge,r=n.center.length,i=Math.cos(n.center.at(l.s).a-t.a)>=0?1:-1,o=i===1?l.s:r-l.s,c=l.lat*i;if((n!==this.edge||i!==this.dir)&&(this.lane=-1,this.prevFront=-1,n.limit!==this.limit&&(this.limitT=0),this.limit=n.limit,this.edge=n,this.dir=i,this.minV=99,this.stopArmed=!1,this.blinkDist=0),this.along=o,this.junction&&a>0){let e=i===1?n.armA:n.armB;e.node===this.junction.node&&o>1.5?this.leave(e):o>6&&(this.junction=null)}let u=o+s;this.roadPosition(e,n,i,o,c,a,l.s,l.lat),a>.1&&(this.lines(n,i,o,u,c,a),this.crossings(n,i,u,a)),this.prevFront=u}else if(this.junction){let n=this.junction;r.blink&&!r.hazard&&n.blinks.add(r.blink),r.lookL<.3&&(n.lookL=!0),r.lookR<.3&&(n.lookR=!0),n.still=o<1?n.still+e:0,n.node.def.kind===`signal`&&n.still>14&&i.signals.state(n.armIn)===`red`&&(this.fault(`blockiert`),n.still=-30),(this.time-n.t>40||Math.hypot(t.x-n.node.x,t.z-n.node.z)>n.node.radius+14)&&(this.junction=null)}this.speed(e,o),this.priority(e),this.others(e,a,l?l.edge:null);let u=this.opt.dark>.33||this.opt.wet>.5;this.held(`licht`,u&&!r.low&&o>8,5,e)&&this.fault(`licht`),this.held(`gurt`,!r.belt&&o>9,1,e)&&this.fault(`gurt`),this.held(`hb`,t.handbrake&&t.gas>.25&&t.running&&(t.spec.drive===`manual`?t.gear!==0&&t.clutchPedal<.7:t.selector===`D`||t.selector===`R`),1.4,e)&&this.fault(`handbremse`),r.blink&&!r.hazard&&!this.junction?(this.blinkDist+=Math.abs(a)*e,this.blinkDist>190&&(this.fault(`blinkerAn`),this.blinkDist=0)):r.blink||(this.blinkDist=0);for(let e of t.events)e===`stall`&&this.fault(`abgewuergt`),e===`grind`&&t.spec.drive===`manual`&&t.clutchPedal<.6&&this.fault(`getriebe`)}roadPosition(e,t,n,r,i,a,o,s){let{car:c,net:l}=this,u=c.spec.width/2,d=t.prof,f=a>1.2;if(t.def.cls===`gleis`){this.held(`verb`,f,.4,e)&&this.fault(`verboten`);return}if(d.oneway)this.held(`ein`,n===-1&&f,.8,e)&&this.fault(`einbahn`);else if(d.median>0)this.held(`gleis`,Math.abs(i)<d.median/2-.1&&Math.abs(a)>1,.5,e)&&this.fault(`gleis`),this.held(`geg`,i<-d.median/2&&f,1,e)&&this.fault(`gegenspur`);else{let a=t.def.works&&r>t.center.length/2-48&&r<t.center.length/2+40||this.obstacleAhead(t,n,r);this.held(`geg`,i<-.35&&f&&!a,2.2,e)&&(this.fault(`gegenspur`),this.timers.set(`geg`,0))}let p=s>0?1:-1,m=l.bays.some(e=>e.edge===t&&e.side===p&&Math.abs(e.s-o)<3.6);if(t.def.cls!==`land`&&this.held(`geh`,Math.abs(s)+u*.9>t.hw+(m?2.2:0)+.3&&Math.abs(a)>.6,.45,e)&&this.fault(`gehweg`),d.lanes>1&&i>d.median/2){let e=(i-d.median/2)/d.laneW,a=e<1?0:1;if(this.lane<0)this.lane=a;else if(a!==this.lane&&Math.abs(e-1)>.22){let e=a>this.lane;this.lane=a,this.laneT=this.time,(n===1?t.armB:t.armA).ctrl===`signal`&&r>t.center.length-23?this.fault(`linie`):(e?this.blinkSeen.r:this.blinkSeen.l)>3?this.fault(`blinker`,`Spurwechsel ohne Blinker`):this.opt.shoulder&&(e?this.state.lookR:this.state.lookL)>7?this.fault(`schulterblick`,`Spurwechsel nach ${e?`rechts`:`links`}`):this.praise(`Spurwechsel sauber`)}}}obstacleAhead(e,t,n){let r=e.center.length;return this.traffic.vehicles.some(i=>{let a=e.center.project(i.x,i.z);if(a.d>e.hw)return!1;let o=(t===1?a.s:r-a.s)-n;return o>-9&&o<34&&a.lat*t>0&&(i.v<.6||i.kind===`bike`)})}lines(e,t,n,r,i,a){let o=t===1?e.armB:e.armA,s=o.node,c=e.lanes.filter(e=>e.dir===t&&!e.tram);if(!c.length||s.def.kind===`end`)return;let l=c[0].path.length-(c[0].path.length-c[0].stop);if(r>l-3&&r<l+.9&&(this.minV=Math.min(this.minV,a)),!(this.prevFront<0)){if(this.prevFront<=l+.5&&r>l+.5&&this.prevFront>0){let t=e.prof.lanes>1?(i-e.prof.median/2)/e.prof.laneW<1?0:1:0,n=c.find(e=>e.idx===t)??c[0],r=!1;if(o.ctrl===`signal`){let e=this.traffic.signals.state(o);if(e===`red`){r=!0;let e=this.traffic.signals.age(o),t=this.fault(`rot`,e>1?`länger als 1 Sekunde rot`:void 0);t&&e>1&&(t.fine=200,t.flens=2)}else e===`redyellow`&&this.fault(`gelbrot`)}this.junction={node:s,armIn:o,laneOut:new Set(n.out.map(e=>e.armOut)),t:this.time,blinks:new Set,entryBlink:this.state.hazard?0:this.state.blink,lookL:this.state.lookL<7,lookR:this.state.lookR<7,still:0,red:r},this.blinkSeen.l<1.5&&this.junction.blinks.add(-1),this.blinkSeen.r<1.5&&this.junction.blinks.add(1),this.stopArmed=o.ctrl===`stop`}this.stopArmed&&r>l+.9&&(this.stopArmed=!1,this.minV>.45?this.fault(`stopp`,`${Math.round(this.minV*3.6)} km/h statt Stillstand`):this.praise(`Am Stoppschild sauber gehalten`))}}leave(e){let t=this.junction;this.junction=null;let n=t.node.def.kind;if(e===t.armIn||n===`plain`)return;let r=c2(t.armIn,e),i=this.entries.length;if(n===`roundabout`)t.entryBlink===-1&&this.blinkSeen.r>2.5?this.fault(`kreisBlinker`,`beim Einfahren geblinkt`):this.blinkSeen.r>2.5&&this.fault(`kreisBlinker`,`beim Herausfahren nicht geblinkt`),this.opt.shoulder&&!t.lookR&&this.state.lookR>5&&this.fault(`schulterblick`,`beim Verlassen des Kreisverkehrs`);else{let n=r===`left`?-1:+(r===`right`);!t.laneOut.has(e)&&e.edge.def.cls!==`gleis`&&!e.edge.prof.oneway&&this.fault(`spur`),n&&!t.blinks.has(n)?this.fault(t.blinks.size?`blinkerFalsch`:`blinker`,r===`left`?`beim Linksabbiegen`:`beim Rechtsabbiegen`):!n&&t.entryBlink&&t.blinks.has(t.entryBlink)&&t.node.arms.length>2&&this.fault(`blinkerFalsch`,`geradeaus trotz Blinker`),n&&this.opt.shoulder&&!(n===-1?t.lookL:t.lookR)&&this.fault(`schulterblick`,r===`left`?`vor dem Linksabbiegen`:`vor dem Rechtsabbiegen`)}this.entries.length===i&&!t.red&&!this.timers.get(`cut`)&&(this.good++,r!==`straight`&&this.praise(`Richtig abgebogen`))}crossings(e,t,n,r){let i=e.center.length,{car:a}=this;for(let o of e.crossings){let s=(t===1?o.s:i-o.s)-o.width/2,c=!1;for(let t of o.users){let n=e.center.at(o.s,e.center.project(a.x,a.z).lat),r=n.x-t.x,i=n.z-t.z,s=Math.hypot(r,i);if(t.state===`wait`)o.kind===`zebra`&&t.wait>1.3&&s<7&&(c=!0);else{let e=t,n=r*e.dx+i*e.dz>0;(s<1.6||n&&s<4.6)&&(c=!0)}}c&&s-n>0&&s-n<9&&r<1&&(this.yielded=!0),this.prevFront>=0&&this.prevFront<=s&&n>s&&this.prevFront>s-6&&(c?this.fault(o.kind===`zebra`?`zebra`:`fussgaenger`):this.yielded&&this.praise(`Fußgänger durchgelassen`),this.yielded=!1)}}speed(e,t){this.limitT+=e;let n=t-this.limit;if(this.speeding){let e=this.speeding;t>e.max&&(e.max=t,this.rate(e.e,e.max,e.limit),this.onUpdate(e.e)),(n<1||this.limit!==e.limit)&&(this.speeding=null)}else if(this.held(`speed`,n>4&&this.limitT>2.5,1.2,e)){let e=this.fault(`tempo`);e&&(this.speeding={e,max:t,limit:this.limit},this.rate(e,t,this.limit),this.onUpdate(e)),this.timers.set(`speed`,0)}}rate(e,t,n){let r=Math.max(1,Math.round(t-3-n)),i=(n<100&&this.edge?.def.cls!==`land`?[[10,30,0,3],[15,50,0,5],[20,70,0,7],[25,115,1,10],[30,180,1,12],[40,260,2,20],[50,400,2,30],[60,560,2,40],[999,700,2,50]]:[[10,20,0,3],[15,40,0,4],[20,60,0,6],[25,100,1,8],[30,150,1,10],[40,200,1,14],[50,320,2,25],[999,480,2,40]]).find(e=>r<=e[0]);e.fine=i[1],e.flens=i[2],e.points=i[3],e.detail=`${Math.round(t)} km/h bei erlaubten ${n}`}priority(e){let{traffic:t,car:n}=this,r=t.playerConn,a=null;for(let e of t.cutoffs){let o=e.who;if(o.siren)continue;let s=this.junction??null;if(this.edge?.def.works&&this.dir===1&&o.lane?.edge===this.edge&&o.lane.dir===-1)a={id:`engstelle`};else if(r&&r.inside&&e.conn&&e.conn.node===r.conn.node&&e.conn!==r.conn){let n=e.conn.node.def.kind;if(n===`signal`&&t.signals.state(e.conn.armIn)===`red`)continue;n===`roundabout`?o.conn&&s&&this.time-s.t<3.5&&(a={id:`vorfahrt`}):t.mustYield(r.conn,e.conn)&&(a={id:o.kind===`tram`?`tram`:n===`rvl`&&!(r.conn.turn===`left`&&Math.abs(i(e.conn.armIn.a-r.conn.armIn.a))>2.3)?`rvl`:r.conn.armIn.ctrl===e.conn.armIn.ctrl?`linksabbieger`:`vorfahrt`})}else o.lane&&o.lane.edge===this.edge&&o.lane.dir===this.dir&&n.v>0?this.time-this.laneT<3.5&&(a={id:`vorfahrt`}):o.kind===`tram`&&o.lane?.edge!==this.edge&&(a={id:`tram`})}this.held(`cut`,!!a,.12,e)&&a&&this.fault(a.id)}others(e,t,n){let{car:r,traffic:i}=this,a=Math.cos(r.a),o=Math.sin(r.a),s=!1,c=!1,l=!1,u=!1,d=null;for(let e of i.vehicles){let n=e.x-r.x,i=e.z-r.z,f=n*a+i*o;if(Math.abs(f)>110)continue;let p=-n*o+i*a,m=Math.cos(e.a-r.a),h=Math.abs(f)-(e.length+r.spec.length)/2;if(m>.9&&Math.abs(p)<1.5&&(f>0?(h<45&&(u=!0),t>8&&h>0&&h/t<(this.limit>70?1.1:.7)&&e.v<t+1.5&&(s=!0)):h<22&&(l=!0)),m<-.7&&f>5&&f<95&&Math.abs(p)<12&&(c=!0),e.kind===`bike`&&m>.5&&Math.abs(f)<2.2&&t>e.v+.8){let e=Math.abs(p)-r.spec.width/2-.3;e<(this.limit>50?1.75:1.25)&&e>-.5&&this.fault(`radabstand`,`nur ${Math.max(0,e).toFixed(1).replace(`.`,`,`)} m Abstand`)}e.siren&&f<0&&f>-45&&e.hit&&`player`in e.hit&&(d=e)}if(this.held(`abst`,s,2.6,e)&&this.fault(`abstand`),this.held(`fern`,this.state.high&&this.opt.dark>.4&&c,2.5,e)&&this.fault(`fernlicht`),this.held(`sonder`,!!d,7,e)&&this.fault(`sonder`),n){let i=n.center.length,a=this.dir===1?n.armB:n.armA;this.held(`lang`,r.running&&!u&&l&&Math.abs(t)*3.6<this.limit*.5&&this.along<i-(a.ctrl===`main`?20:65)&&this.along>30&&!this.obstacleAhead(n,this.dir,this.along),12,e)&&this.fault(`langsam`)}}lastPraise=-99;praise(e){this.muted||(this.good++,this.time-this.lastPraise>14&&(this.lastPraise=this.time,this.onGood(e)))}},f2=[{id:`schalten`,title:`Kupplung und Schalten`,brief:`Schalten von Grund auf, ganz in Ruhe: Was macht die Kupplung, wie fährt man an, und wann kommt der nächste Gang? Nur geradeaus: kein Verkehr, keine Schilder, keine Fehlerpunkte. Lenken musst du auch nicht.`,learn:[`Erst Kupplung drücken, dann schalten`,`Anfahren am Schleifpunkt`,`Bei 2500 Umdrehungen hochschalten`,`Anhalten, ohne den Motor abzuwürgen`],signs:[`fahrschule`],from:`U1>U2@0.02`,to:[],dark:0,wet:0,cars:0,bikes:0,people:0,trams:0,special:`clutch`,max:999,manual:!0},{id:`start`,title:`Erste Fahrt`,brief:`Eine ruhige Runde durchs Wohnviertel. Anschnallen, starten, anfahren und am Ziel rechts anhalten.`,learn:[`Gurt, Motor, Handbremse, Blinker`,`In der Tempo-30-Zone 30 fahren`,`Weich anfahren und bremsen`],signs:[`zone30`,`fahrschule`],from:`B2>M2@0.35`,to:[`M4>M3@0.6`],dark:0,wet:0,cars:16,bikes:2,people:40,trams:0,max:15,places:[`Meisenweg`]},{id:`rvl`,title:`Rechts vor links`,brief:`Im Wohnviertel gibt es keine Vorfahrtschilder. An jeder Kreuzung zählt, wer von rechts kommt.`,learn:[`Vor jeder Kreuzung bremsbereit nach rechts schauen`,`Wer von rechts kommt, fährt zuerst`,`Wer links abbiegt, wartet auf den Gegenverkehr`],signs:[`rvl`,`zone30`],from:`B1>M1@0.2`,to:[`B2>M4@0.7`,`M3>M2@0.6`,`A2>B2@0.6`],dark:0,wet:0,cars:46,bikes:4,people:45,trams:0,max:15,places:[`Schillerstraße`,`Finkenweg`,`Schillerstraße Nord`]},{id:`ampel`,title:`Ampeln und Abbiegen`,brief:`Vom Nordring in die Innenstadt. An der Ampel richtig einordnen, blinken und auf Fußgänger achten.`,learn:[`Früh in die richtige Spur wechseln`,`Beim Abbiegen haben Fußgänger Vorrang`,`Bei Rot vor der Haltelinie halten`],signs:[`ampel`,`t50`],from:`A2>A3@0.2`,to:[`C3>D3@0.4`,`C5>C6@0.6`],dark:0,wet:0,cars:46,bikes:3,people:60,trams:1,max:15,places:[`Goethestraße`,`Bahnhofsallee`]},{id:`stopp`,title:`Vorfahrt und Stopp`,brief:`Aus Nebenstraßen auf die Vorfahrtstraße. Am Stoppschild zählt nur der echte Stillstand.`,learn:[`An der Haltelinie auf 0 km/h`,`Lücken im Querverkehr abschätzen`,`Schilder früh erkennen`],signs:[`stop`,`vorfahrtGewaehren`,`vorfahrtstrasse`],from:`D2>D1@0.3`,to:[`C1>B1@0.6`,`D4>D5@0.5`,`E4>E5@0.6`],dark:0,wet:0,cars:52,bikes:3,people:40,trams:1,max:15,places:[`Weststraße`,`Marktstraße`,`Südring`]},{id:`kreis`,title:`Im Kreisverkehr`,brief:`Drei Kreisverkehre, jeder mit Zebrastreifen an der Ausfahrt. Wer drin ist, hat Vorfahrt.`,learn:[`Beim Einfahren nicht blinken`,`Beim Herausfahren rechts blinken`,`An der Ausfahrt auf Fußgänger achten`],signs:[`kreisel`,`vorfahrtGewaehren`,`zebra`],from:`D2>D3@0.4`,to:[`D3>E3@0.5`,`E5>D5@0.5`,`B5>B6@0.5`],dark:0,wet:0,cars:50,bikes:3,people:60,trams:0,max:15,places:[`Goethestraße Süd`,`Parkstraße`,`Ulmenstraße`]},{id:`tram`,title:`Straßenbahn`,brief:`Über die Lindenallee in die Hauptstraße. Dort teilst du dir die Fahrbahn mit der Bahn.`,learn:[`Gleisbett in der Mitte freihalten`,`Beim Linksabbiegen auf Bahnen von hinten und vorn achten`,`Hinter einer haltenden Bahn warten`],signs:[`tram`,`haltestelle`],from:`C1>C2@0.15`,to:[`C4>C5@0.5`,`C5>D5@0.6`],dark:0,wet:0,cars:44,bikes:0,people:70,trams:4,max:15,places:[`Hauptstraße`,`Parkstraße`]},{id:`schule`,title:`Schulweg`,brief:`An der Grundschule ist viel los. Rechne jederzeit mit Kindern auf der Fahrbahn.`,learn:[`Vor der Schule Fuß bremsbereit`,`Am Zebrastreifen anhalten`,`Rollt ein Ball, kommt ein Kind`],signs:[`kinder`,`zebra`,`zone30`],from:`M5>B3@0.3`,to:[`B4>B5@0.6`],dark:0,wet:0,cars:30,bikes:3,people:90,trams:0,special:`ball`,max:12,places:[`Schulstraße Ost`]},{id:`bremsen`,title:`Gefahrenbremsung`,brief:`Auf dem Nordring auf 50 beschleunigen. Auf Kommando voll bremsen: Bremse und Kupplung gleichzeitig bis zum Anschlag.`,learn:[`Schnell reagieren, voll drauf`,`ABS rattert, das ist normal`,`Drei gute Bremsungen`],signs:[`t70`],from:`A3>A4@0.05`,to:[],dark:0,wet:0,cars:0,bikes:0,people:15,trams:0,special:`brake`,max:12},{id:`parken`,title:`Einparken am Straßenrand`,brief:`Rückwärts seitwärts in die markierte Lücke. Langsam, mit Blick in alle Spiegel.`,learn:[`Blinker rechts, vorfahren, zurücksetzen`,`Über die rechte Schulter schauen`,`Parallel stehen, dann sichern`],signs:[`parken`],from:`D3>D2@0.12`,to:[`BAY`],dark:0,wet:0,cars:10,bikes:1,people:40,trams:0,special:`park`,max:15},{id:`baustelle`,title:`Baustelle und Radfahrer`,brief:`Auf dem Südring ist deine Spur gesperrt. Der Gegenverkehr darf zuerst.`,learn:[`Vor der Engstelle warten`,`Radfahrer mit 1,5 Metern Abstand überholen`,`Blinken beim Ausscheren`],signs:[`baustelle`,`gegenverkehrVorrang`],from:`E2>E3@0.2`,to:[`E3>E4@0.88`,`D5>D4@0.5`],dark:0,wet:0,cars:48,bikes:14,people:35,trams:0,max:15,places:[`Südring`,`Marktstraße`]},{id:`rettung`,title:`Blaulicht`,brief:`Unterwegs kommt ein Rettungswagen von hinten. Mach ihm Platz.`,learn:[`Ruhe bewahren, Blinker rechts`,`Rechts heranfahren und langsam werden`,`Erst weiter, wenn er vorbei ist`],signs:[`vorfahrtstrasse`],from:`B6>C6@0.1`,to:[`E6>E5@0.6`,`E5>E4@0.6`],dark:.25,wet:0,cars:26,bikes:1,people:40,trams:1,special:`ambulance`,max:15,places:[]},{id:`land`,title:`Über Land`,brief:`Raus aus der Stadt: Hinter dem gelben Schild sind 100 erlaubt, aber nicht in jeder Kurve.`,learn:[`Am Ortsausgang zügig beschleunigen`,`Vor der Kurve bremsen, nicht darin`,`Am Ortsschild wieder 50`],signs:[`ortEnde`,`t100`,`kurve`],from:`E4>E5@0.5`,to:[`L2>E2@0.5`],dark:0,wet:0,cars:30,bikes:0,people:10,trams:0,max:15,places:[`Seestraße`]},{id:`nacht`,title:`Nacht und Regen`,brief:`Dunkel, nass, schlechte Sicht. Licht an, Wischer an, mehr Abstand.`,learn:[`Abblendlicht und Wischer`,`Bei Nässe längerer Bremsweg`,`Fernlicht nur ohne Gegenverkehr`],signs:[`ampel`,`zebra`],from:`B6>C6@0.2`,to:[`C4>D4@0.6`,`D2>C2@0.5`],dark:1,wet:1,cars:40,bikes:3,people:45,trams:3,max:15,places:[`Brunnengasse`,`Mühlenstraße`]},{id:`pruefung`,title:`Praktische Prüfung`,brief:`Alles auf einmal, ohne Tipps. Mit mehr als 10 Fehlerpunkten bist du durchgefallen, bei groben Fehlern sofort.`,learn:[`Vier Ziele quer durch die Stadt`,`Einparken zum Abschluss`,`Höchstens 10 Fehlerpunkte`],signs:[`fahrschule`,`stop`,`kreisel`,`tram`],from:`B2>M2@0.4`,to:[`C4>B4@0.5`,`B5>C5@0.6`,`D5>E5@0.5`,`D3>D2@0.12`,`BAY`],dark:0,wet:0,cars:50,bikes:5,people:70,trams:3,special:`exam`,max:10,places:[`Gartenstraße`,`Parkstraße`,`Parkstraße Süd`,`Marktstraße`,`Parklücke`]},{id:`frei`,title:`Freie Fahrt`,brief:`Keine Prüfung, kein Ende, keine Ansagen. Fahr einfach los. Mit M öffnest du die Karte und suchst dir ein Ziel aus, wenn du möchtest.`,learn:[`Tageszeit und Wetter selbst wählen`,`Verkehrsdichte selbst wählen`],signs:[`vorfahrt`],from:`B2>M2@0.4`,to:[],dark:0,wet:0,cars:46,bikes:5,people:60,trams:3,special:`free`,max:9999}];function p2(e,t){let n=/^(\w+)>(\w+)@([\d.]+)$/.exec(t);if(!n)throw Error(`bad place `+t);for(let t of e.edges){if(t.def.a===n[1]&&t.def.b===n[2])return{edge:t,dir:1,s:t.center.length*Number(n[3])};if(t.def.b===n[1]&&t.def.a===n[2])return{edge:t,dir:-1,s:t.center.length*Number(n[3])}}throw Error(`unknown street `+t)}function m2(e){return e.edge.lanes.filter(t=>t.dir===e.dir&&!t.tram).pop().path.at(e.s)}var h2=class{net;target=null;legs=[];line=[];length=0;remaining=0;guide=null;onSay=()=>{};said=``;lost=0;i=0;constructor(e){this.net=e}reachable=!0;clear(){this.target=null,this.legs=[],this.line=[],this.guide=null,this.remaining=this.length=0}setTarget(e,t){this.target=e,this.said=``,this.reachable=this.route(t.edge,t.dir,t.along),this.length=this.remaining}route(e,t,n){let r=this.target,i=(e,t)=>e.i*2+ +(t===1),a=new Map,o=new Map,c=i(e,t),l=i(r.edge,r.dir);if(this.legs=[],this.i=0,!(c===l&&r.s>n-4)){let n=[],s=(e,t,s,c)=>{let l=new Set;for(let u of e.lanes)if(u.dir===t&&!u.tram)for(let e of u.out){if(l.has(e.armOut))continue;l.add(e.armOut);let t=e.to.edge,u=i(t,e.to.dir),d=s+t.full.length*(50/Math.max(30,Math.min(t.limit,60)))+(e.turn===`left`?35:e.turn===`right`?15:5)+(t.def.cls===`land`&&r.edge.def.cls!==`land`?500:0);d<(a.get(u)??1/0)&&(a.set(u,d),o.set(u,{from:c,c:e}),n.push([d,u]))}};for(s(e,t,0,c);n.length;){n.sort((e,t)=>e[0]-t[0]);let[e,t]=n.shift();if(!(e>a.get(t))){if(t===l)break;s(this.net.edges[t>>1],t&1?1:-1,e,t)}}if(!o.has(l))return!1;let u=l,d=0;do{let e=o.get(u),t=e.c;this.legs.unshift({edge:t.from.edge,dir:t.from.dir,node:t.node,armIn:t.armIn,armOut:t.armOut,turn:c2(t.armIn,t.armOut),exit:g2(t.armIn,t.armOut)}),u=e.from}while(u!==c&&d++<200)}this.line=[];let u=(e,t,n,r)=>{let i=e.center.length,a=t===1?n:i-n,o=t===1?r:i-r;this.line.push(...e.center.slice(a,o,0,6))};return this.legs.forEach((e,t)=>{u(e.edge,e.dir,t?0:Math.min(n,e.edge.center.length-.1),e.edge.center.length);let r=e.node.conns.find(t=>t.armIn===e.armIn&&t.armOut===e.armOut&&!t.tram);r&&this.line.push(...r.path.slice(0,r.path.length,0,3))}),u(r.edge,r.dir,this.legs.length?0:Math.min(n,r.s-.1),r.s),this.remaining=new s(this.line).length,!0}step(e,t,n,r,i){let a=this.target;if(!a){this.guide=null;return}if(t&&!i){let i=this.legs.findIndex((e,r)=>r>=this.i&&r<=this.i+2&&e.edge===t&&e.dir===n),o=a.edge===t&&a.dir===n;i>=0?(this.i=i,this.lost=0):o&&this.i>=this.legs.length-1&&r<a.s+25?(this.i=this.legs.length,this.lost=0):(this.lost+=e,this.lost>1.2&&(this.lost=0,this.route(t,n,r),this.said=``,this.onSay(`neu`)))}let o=e=>this.legs[e],s=o(this.i),c=t&&!i?r:0,l=0;if(s){let e=i?0:s.edge.center.length-c;l=e;for(let e=this.i+1;e<this.legs.length;e++)l+=o(e).edge.full.length;l+=a.s;let t=this.i,n=e;for(;t<this.legs.length&&o(t).turn===`straight`&&o(t).node.def.kind!==`roundabout`||t<this.legs.length&&o(t)?.node.def.kind===`plain`;)t++,n+=t<this.legs.length?o(t).edge.full.length:a.s;let r=o(t);if(r){let e=e=>e?e.node.def.kind===`roundabout`?`exit`:e.turn:`arrive`,i=e(r),a=o(t+1);this.guide={turn:i,exit:r.exit,dist:n,street:r.armOut.edge.def.name,then:a&&a.edge.center.length<90?e(a):void 0};let s=`${t}:${r.node.id}`,c=i===`exit`?`kreis`+Math.min(4,r.exit):i===`left`?`links`:`rechts`,l=(e,t)=>{let n=s+e;this.said!==n&&!this.said.startsWith(s+(e===`200`?`80`:`x`))&&this.order(s,e)&&(this.said=n,this.onSay(t))};i===`exit`?n<95&&l(`80`,c):n<28?l(`0`,c+`0`):n<100?l(`80`,c+`80`):n<215&&n>150&&l(`200`,c+`200`)}else this.guide={turn:`arrive`,exit:0,dist:n,street:a.edge.def.name}}else l=Math.max(0,a.s-c),this.guide={turn:`arrive`,exit:0,dist:l,street:a.edge.def.name},l<105&&l>40&&this.said!==`ziel`&&(this.said=`ziel`,this.onSay(`zielnah`));this.remaining=l}get current(){return this.legs[this.i]}laneHint(e,t,n){let r=this.legs[this.i];if(!r||!e||e!==r.edge||t!==r.dir||n<0)return``;let i=e.lanes.filter(e=>e.dir===t&&!e.tram&&e.out.some(e=>e.armOut===r.armOut)).map(e=>e.idx);return!i.length||i.includes(n)?``:i[0]>n?`rechts einordnen`:`links einordnen`}order(e,t){if(!this.said.startsWith(e))return!0;let n=e=>e===`200`?0:e===`80`?1:2;return n(t)>n(this.said.slice(e.length))}};function g2(e,t){let n=e.node.arms.filter(e=>e.edge.def.cls!==`gleis`),r=t=>{let n=i(e.a-t.a);return n<=.001&&(n+=Math.PI*2),n};return n.filter(n=>n!==e&&r(n)<=r(t)+1e-6).length}var _2=class{time=0;shift=new Map;t(e){return(this.time+e.offset+(this.shift.get(e)??0))%36}request(e,t){let n=this.state(e),r=this.t(e.node),i;if(n===`yellow`&&t)i=e.group===0?34:16;else if(n!==`red`)return;else if(e.group===0){if(r>=31||r<16)return;i=r<18?34:31}else{if(r>=13&&r<18)return;i=r>=34?16:13}this.shift.set(e.node,(this.shift.get(e.node)??0)+(i-r+36)%36)}state(e){let t=this.t(e.node);return e.group===0?t<13?`green`:t<16?`yellow`:t<35?`red`:`redyellow`:t<17?`red`:t<18?`redyellow`:t<31?`green`:t<34?`yellow`:`red`}age(e){let t=this.t(e.node),n=e.group===0?[0,13,16,35]:[0,17,18,31,34],r=0;for(let e of n)t>=e&&(r=e);return e.group===1&&t<17?t+2:t-r}walk(e){if(!e.arm)return!0;let t=this.t(e.arm.node);return e.arm.group===0?t>18.5&&t<22:t>.5&&t<4.5}},v2={kiebitz:[3.75,1.7],falke:[4.35,1.82],reiher:[4.75,1.84],bussard:[4.8,1.92],kolibri:[3.6,1.65],albatros:[4.95,1.9],van:[5.6,2],bus:[11.5,2.5],truck:[8,2.4],ambulance:[6,2.1],bike:[1.8,.6],tram:[30,2.4]},y2=12,b2={x:0,z:0,a:0},x2=class{net;cfg;vehicles=[];people=[];signals=new _2;cutoffs=[];agents=new Map;player;playerConn=null;queued=new Set;patience=new Map;gates=new Map;grid=new Map;rand;nextId=1;vmax=new Map;extra=[];constructor(e,t,n){this.net=e,this.cfg=t,this.rand=o(t.seed),this.player=n;for(let t of e.edges)for(let e of t.crossings)e.users.clear();this.signals.time=this.rand()*40;for(let t of e.lanes)t.works&&this.gates.set(t.edge,{s0:t.works.s0,s1:t.works.s1,inside:!1,oncoming:!1,turn:!1,wait:0,t:0});for(let t of e.conns)this.vmax.set(t,C2(t));for(let e=0;e<t.cars;e++)this.spawn(this.pickKind(),22);for(let e=0;e<t.bikes;e++)this.spawn(`bike`,22);let r=e.lanes.filter(e=>e.tram&&e.from.def.kind===`end`);for(let e=0;e<t.trams;e++){let t=this.make(`tram`);this.placeTram(t,r[e%r.length],e),this.vehicles.push(t)}for(let e=0;e<t.people;e++)this.spawnPerson(6)}pickKind(){let e=this.rand(),t=[`kiebitz`,`falke`,`reiher`,`bussard`,`kolibri`,`albatros`,`reiher`,`kiebitz`];return e<.1?`van`:e<.14?`truck`:e<.18?`bus`:t[Math.floor(this.rand()*t.length)]}make(e){let t=[0xf2f2f0,1711136,9278104,5593439,2575238,0xa3231f,3104070,0xb9b3a4,6981544,0xd9a520,3882822,0xe4e6e8];return{id:this.nextId++,kind:e,color:e===`bus`?0xd8b21c:e===`ambulance`?0xf4f4f0:t[Math.floor(this.rand()*t.length)],length:v2[e][0],width:v2[e][1],lane:null,conn:null,s:0,lat:0,latT:0,v:0,acc:0,next:[],x:0,z:0,a:0,blink:0,blinkT:0,braking:!1,wait:0,commit:null,stopped:!1,pass:0,temper:.88+this.rand()*.2,hit:null,doors:0,dwell:0,served:null,dist:0,siren:e===`ambulance`,honk:0,stuck:0}}placeTram(e,t,n){e.lane=t,e.conn=null,e.s=20,e.v=0,e.next=[],e.dwell=n*38+1,e.served=null,e.commit=null,this.plan(e),this.pose(e)}spawn(e,t,n){let r=n??this.make(e);for(let i=0;i<60;i++){let i=this.net.lanes[Math.floor(this.rand()*this.net.lanes.length)];if(i.tram||i.edge.def.cls===`gleis`||i.edge.def.practice||i.path.length<45||e===`bike`&&(i.edge.limit>50||i.edge.prof.tram)||(e===`bus`||e===`truck`)&&i.edge.limit<50||this.rand()>i.path.length/160)continue;let a=12+this.rand()*(i.stop-24),o=i.path.at(a,0,b2),s=Math.hypot(o.x-this.player.x,o.z-this.player.z);if(!(s<t||s>340)&&!(i.works&&a>i.works.s0-14&&a<i.works.s1+5)&&!this.vehicles.some(e=>e!==r&&Math.hypot(e.x-o.x,e.z-o.z)<9+(e.length+r.length)/2))return r.lane=i,r.conn=null,r.s=a,r.next=[],r.commit=null,r.wait=0,r.stopped=!1,r.hit=null,r.blink=0,r.stuck=0,r.latT=r.lat=e===`bike`?i.edge.prof.laneW/2-.75:0,r.v=Math.min(i.edge.limit/3.6,9)*(e===`bike`?.4:.8),this.plan(r),this.pose(r),n||this.vehicles.push(r),!0}return!1}callAmbulance(){let e=this.playerLane();if(!e||e.s<45||this.vehicles.some(e=>e.kind===`ambulance`))return!1;let t=this.make(`ambulance`);return t.lane=e.lane,t.s=e.s-40,t.v=9,this.plan(t),this.pose(t),this.vehicles.push(t),!0}spawnPerson(e,t){for(let n=0;n<40;n++){let n=this.net.walks[Math.floor(this.rand()*this.net.walks.length)];if(n.crossing||n.path.length<8)continue;let r=this.rand()*n.path.length,i=n.path.at(r,0,b2),a=Math.hypot(i.x-this.player.x,i.z-this.player.z);if(a<e||a>190)continue;let o=this.rand(),s=o<.14?`child`:o<.3?`senior`:`adult`,c=t??{person:!0,id:this.nextId++,seed:Math.floor(this.rand()*1e6),kind:s,link:n,s:r,dir:1,speed:0,v:0,x:0,z:0,a:0,phase:0,lat:0,runner:!1,state:`cross`,wait:0,dx:0,dz:0,fled:0};c.link=n,c.s=r,c.dir=this.rand()<.5?1:-1,c.speed=c.kind===`senior`?.95:c.kind===`child`?1.35:1.25+this.rand()*.35,c.lat=(this.rand()-.5)*1.3,c.wait=0,c.runner=!1,t||this.people.push(c);return}}addRunner(e){let t={person:!0,id:this.nextId++,seed:4711,kind:`child`,link:{path:e,a:-1,b:-1},s:0,dir:1,speed:3.1,v:3.1,x:0,z:0,a:0,phase:0,lat:0,runner:!0,state:`cross`,wait:0,dx:0,dz:0,fled:0};return this.people.push(t),t}plan(e){let t=e.next.length?e.next[e.next.length-1].to:e.conn?e.conn.to:e.lane;for(;e.next.length<2;){let n=t.out.filter(e=>e.armOut!==e.armIn);if(e.kind===`bike`){let e=n.filter(e=>e.to.edge.limit<=50&&!e.to.edge.prof.tram);e.length&&(n=e)}if((e.kind===`bus`||e.kind===`truck`)&&n.length>1){let e=n.filter(e=>e.to.edge.limit>=50||e.to.edge.prof.tram);e.length&&(n=e)}if(!n.length)break;let r=n.map(e=>(e.turn===`straight`?2:1)*(e.to.edge.def.cls===`land`?.45:1)),i=this.rand()*r.reduce((e,t)=>e+t,0),a=0;for(;a<r.length-1&&(i-=r[a])>0;)a++;e.next.push(n[a]),t=n[a].to}}ahead(e,t,n,r){let i=e.s+t,a=e.conn??e.lane;if(i<0){let t=e.conn?e.conn.from.path:S2.get(e)?.to===e.lane?S2.get(e).path:null;return t?t.at(t.length+i,n,r):a.path.at(i,n,r)}if(i<=a.path.length)return a.path.at(i,n,r);i-=a.path.length;let o=a.path;if(e.conn){if(o=e.conn.to.path,i<=o.length)return o.at(i,n,r);i-=o.length}for(let t of e.next){if(o=t.path,i<=o.length||(i-=o.length,o=t.to.path,i<=o.length))return o.at(i,n,r);i-=o.length}return o.at(o.length+i,n,r)}pose(e){let t=(e.conn??e.lane).path.at(e.s,e.lat,b2);if(e.x=t.x,e.z=t.z,e.a=t.a,e.kind!==`tram`&&e.length>3){let t=e.length*.3,n=this.ahead(e,t,e.lat,{x:0,z:0,a:0}),r=this.ahead(e,-t,e.lat,{x:0,z:0,a:0});e.a=Math.atan2(n.z-r.z,n.x-r.x)}}playerLane(){let e=this.player,t=this.net.locate(e.x,e.z,1.5);if(!t||t.s<=.1||t.s>=t.edge.center.length-.1)return null;let n=Math.cos(t.edge.center.at(t.s,0,b2).a-e.a)>=0?1:-1,r=null;for(let i of t.edge.lanes){if(i.tram||i.dir!==n)continue;let t=i.path.project(e.x,e.z);(!r||Math.abs(t.lat)<Math.abs(r.lat))&&(r={lane:i,s:t.s,lat:t.lat})}return r&&Math.abs(r.lat)<3?r:null}guessPlayer(){let e=this.player,t=e.length/2,n=this.playerLane();if(n){let r=n.lane.out;if(this.playerConn=null,!r.length)return;let i=e.blink===-1?`left`:e.blink===1?`right`:`straight`,a=n.lane.edge.lanes.filter(e=>e.dir===n.lane.dir&&!e.tram).flatMap(e=>e.out),o=r.find(e=>e.turn===i)??a.find(e=>e.turn===i)??r[0];this.playerConn={conn:o,dist:n.lane.stop-n.s-t,inside:n.s+t>n.lane.stop};return}let r=this.net.nodeAt(e.x,e.z);if(!r||!this.playerConn||this.playerConn.conn.node!==r){this.playerConn=null;return}let a=this.playerConn.conn,o=1/0;for(let t of r.conns){if(t.armIn!==this.playerConn.conn.armIn||t.tram)continue;let n=t.path.project(e.x,e.z),r=n.d+Math.abs(i(t.path.at(n.s,0,b2).a-e.a))*3+(t===this.playerConn.conn?-.5:0);r<o&&(o=r,a=t)}this.playerConn={conn:a,dist:-1,inside:!0}}index(){this.grid.clear();let e=e=>{let t=((e,t)=>Math.floor(e/y2)*4096+Math.floor(t/y2))(e.x,e.z),n=this.grid.get(t);n?n.push(e):this.grid.set(t,[e])},t=(t,n)=>{let r=Math.max(1,Math.ceil(t.length/t.width/1.1)),i=Math.cos(t.a),a=Math.sin(t.a);for(let o=0;o<r;o++){let s=r===1?0:(o/(r-1)*2-1)*(t.length/2-n);e({x:t.x+i*s,z:t.z+a*s,r:n,who:t,vx:i*t.v,vz:a*t.v})}};for(let n of this.vehicles)if(n.kind===`tram`)for(let t=-14;t<=14;t+=2.8){let r=this.ahead(n,t,0,b2);e({x:r.x,z:r.z,r:1.2,who:n,vx:Math.cos(r.a)*n.v,vz:Math.sin(r.a)*n.v})}else t(n,n.width/2);t(this.player,this.player.width/2);for(let t of this.people)t.state===`cross`&&(t.link.crossing||t.runner)&&e({x:t.x,z:t.z,r:.35,who:t,vx:t.dx,vz:t.dz});for(let t of this.extra)e(t);this.agents.clear();let n=(e,t)=>{let n=this.agents.get(e);n?n.push(t):this.agents.set(e,[t])};for(let e of this.vehicles){let t={v:e.v,len:e.length,wait:e.wait,who:e};if(e.conn)n(e.conn.node,{...t,conn:e.conn,prog:e.s,dist:-1,inside:!0});else if(e.next[0]){let r=e.lane,i=r.stop-e.s-e.length/2;i<90&&n(e.next[0].node,{...t,conn:e.next[0],prog:e.s-r.path.length,dist:i,inside:i<-.5&&e.commit===e.next[0]})}if(e.lane&&e.s<e.length+4&&e.dist>e.length){let r=e.lane;for(let i of r.from.conns)i.to===r&&i===S2.get(e)&&n(i.node,{...t,conn:i,prog:i.path.length+e.s,dist:-1,inside:!0})}}if(this.guessPlayer(),this.playerConn){let{conn:e,dist:t,inside:r}=this.playerConn,i=e.path.project(this.player.x,this.player.z),a=this.playerLane(),o=a&&a.lane.to===e.node?a.s-a.lane.path.length:i.s;n(e.node,{conn:e,dist:t,prog:o,inside:r,v:this.player.v,len:this.player.length,wait:this.player.wait,who:this.player})}}mustYield(e,t){let n=e.node.def.kind;if(n===`plain`)return e.armIn===t.armIn&&e.from.idx<t.from.idx;if(n===`roundabout`)return!1;let r=i(t.armIn.a-e.armIn.a),a=Math.abs(r)>2.3,o=e.turn===`left`&&a&&t.turn!==`left`;if(n===`signal`)return e.armIn.group===t.armIn.group&&(o||t.tram&&!e.tram);let s=+(e.armIn.ctrl===`main`),c=+(t.armIn.ctrl===`main`);return s===c?o?!0:r<-.5&&r>-2.6:s<c}canEnter(e,t,n){let r=t.node;if(r.def.kind===`signal`&&!e.siren){let r=this.signals.state(t.armIn);if(r===`red`||r===`redyellow`||r===`yellow`&&n>1&&e.v*e.v/(2*Math.max(n,.5))<3.6)return!1}if(t.armIn.ctrl===`stop`&&!e.stopped)return!1;let i=e.v<2?3.1:Math.max(e.v,4);for(let a of t.conflicts)for(let o of this.agents.get(r)??[])if(o.conn===a.c&&o.who!==e&&!(o.prog-o.len/2>a.o1+.6)){if(o.inside){if(r.def.kind===`roundabout`&&o.prog<3&&o.v<.5)continue;let s=(a.o1+o.len/2-o.prog)/Math.max(o.v,1.2),c=(Math.max(n,0)+a.s0)/i,l=(a.o0-o.len/2-o.prog)/Math.max(o.v,3),u=(Math.max(n,0)+a.s1+e.length)/i;if(!this.mustYield(t,a.c)&&this.mustYield(a.c,t)&&o.v<.4&&o.prog<a.o0)continue;if(c<s+.6&&l<u+1)return!1}else if(this.mustYield(t,a.c)){if(r.def.kind===`signal`){let e=this.signals.state(a.c.armIn);if(e===`red`||e===`redyellow`)continue}if(!(o.v<.3&&o.wait>2.5&&e.wait>o.wait+.5)&&(a.o0-o.prog-o.len/2)/Math.max(o.v,3.5)<(Math.max(n,0)+a.s1+e.length)/i+(t.turn===`left`?1.5:1.1))return!1}}if(r.def.kind!==`plain`){for(let n of this.vehicles)if(n!==e&&n.lane===t.to&&n.v<1.5&&n.s-n.length/2<e.length+2.5)return!1}return!0}crossingBlocked(e,t,n){for(let r of e.users){let i=t-r.x,a=n-r.z,o=Math.hypot(i,a);if(r.state===`wait`){if(e.kind===`zebra`&&r.wait>.3&&o<7.5)return!0;continue}let s=r,c=i*s.dx+a*s.dz>0;if(o<1.9||c&&o<6.5)return!0}return!1}step(e){this.signals.time+=e,this.stepGates(e);let t=this.playerLane();if(t&&Math.abs(this.player.v)<20){let e=t.lane.dir===1?t.lane.edge.armB:t.lane.edge.armA,n=t.lane.stop-t.s-this.player.length/2;e.ctrl===`signal`&&n>-1.5&&(n<36||n<60&&Math.abs(this.player.v)<2)&&this.signals.request(e,Math.abs(this.player.v)<1)}this.cutoffs.length=0,this.player.wait=Math.abs(this.player.v)<.3?this.player.wait+e:0,this.index();for(let t=this.vehicles.length-1;t>=0;t--){let n=this.vehicles[t];n.kind===`tram`?this.stepTram(n,e):this.drive(n,e);let r=Math.hypot(n.x-this.player.x,n.z-this.player.z);n.kind===`ambulance`?r>260&&this.vehicles.splice(t,1):n.kind!==`tram`&&(n.v<.2&&!(n.lane&&n.next[0]?.armIn.ctrl===`signal`)?n.stuck+=e:n.stuck=0,r>360||n.stuck>40&&r>90||n.stuck>90&&r>45)&&this.spawn(n.kind,130,n)}this.stepPeople(e)}stepTram(e,t){if(e.dwell>0){e.dwell-=t,e.doors=X(e.doors+(e.dwell>2&&e.served?t:-t)/1.5,0,1),e.v=0,e.dwell<=0&&(e.doors=0);return}let n=e.lane;if(n&&n.edge.def.tramstop&&e.served!==n){let t=n.edge.def.tramstop*n.edge.center.length,r=(n.dir===1?t:n.edge.center.length-t)+10;if(e.s>r-.6&&e.v<.6){e.served=n,e.dwell=13;return}this.tramStop=r-e.s}else this.tramStop=1/0;if(this.drive(e,t),e.lane&&e.lane.to.def.kind===`end`&&e.s>e.lane.path.length-20){let t=this.net.lanes.find(t=>t.tram&&t.from===e.lane.to);this.placeTram(e,t,0),e.dwell=15+this.rand()*30,e.served=null}}tramStop=1/0;drive(e,t){let n=e.kind===`tram`,r=e.kind===`bike`,i=e.length/2,a=n?1.3:2.4,o=n?1:r?.9:e.kind===`bus`||e.kind===`truck`?1.2:1.9,s=e.lane,c=(s??e.conn.to).edge.limit/3.6*(n?.9:e.siren?1.15:e.temper),l=r?4.9*e.temper:c;s?.works&&e.s>s.works.s0-20&&e.s<s.works.s1&&(l=Math.min(l,7.5)),e.conn&&(l=Math.min(l,this.vmax.get(e.conn)*(n?.8:1)));let u=s?s.path.length-e.s:1/0,d=s?e.next[0]:void 0;if(d){let e=this.vmax.get(d);l=Math.min(l,Math.sqrt(e*e+2*a*.7*Math.max(0,u-i)))}e.blinkT-=t;let f=e.conn??(d&&u<38?d:null);f&&f.node.def.kind!==`plain`?e.blink=f.node.def.kind===`roundabout`?e.conn&&e.s>e.conn.path.length-15?1:0:f.turn===`left`?-1:+(f.turn===`right`):e.blinkT<=0&&(e.blink=0);let p=1/0,m=0,h=(e,t)=>{e<p&&(p=e,m=t)};if(n&&this.tramStop<1/0&&h(this.tramStop+1.2,0),s&&d){let t=s.stop-e.s-i,n=e.v*e.v/(2*a)+5;t<2.2&&e.v<.35&&(e.stopped=!0),t<n&&t>-1.5&&((e.commit!==d||t>1.5&&(d.node.def.kind!==`signal`||!e.siren&&this.signals.state(d.armIn)!==`green`))&&(e.commit=this.canEnter(e,d,t)?d:null),e.commit!==d&&h(t+.8,0));let r=this.gates.get(s.edge);if(r){let t=s.path.length,a=(s.works?r.s0-1:t-r.s1-5)-e.s-i;a>-1&&a<n&&(s.works?r.oncoming:r.inside||r.turn)&&h(a+.8,0)}}let g=(t,n)=>{for(let{s:r,c:a}of t.crossings){let o=n+r-a.width/2-.8-i;if(o<-.8||o>45)continue;let s=t.path.at(r,0,b2);this.crossingBlocked(a,s.x,s.z)&&(o>.5||e.v<2)&&(h(o+.6,0),e.v<.3&&o<6&&this.queued.add(a))}};s&&g(s,-e.s),e.conn?g(e.conn.to,e.conn.path.length-e.s):d&&u<20&&g(d.to,u+d.path.length);let _=X(e.v*3+9,11,55);e.hit=null;e:for(let t=.6;t<_&&t<p;t+=1.1){let r=this.ahead(e,i+t,e.latT,b2),a=Math.floor(r.x/y2),o=Math.floor(r.z/y2);for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let c=this.grid.get((a+i)*4096+o+s);if(c)for(let i of c){if(i.who===e)continue;let a=i.r+e.width/2+.12,o=i.x-r.x,s=i.z-r.z;if(o*o+s*s>a*a)continue;let c=i.who;if(`lane`in c){if(n&&c.kind===`tram`&&Math.cos(c.a-e.a)<0||e.squeeze&&e.squeeze.t>0&&e.squeeze.who===c||c.hit===e&&e.wait>1&&(e.wait>c.wait||e.wait===c.wait&&e.id<c.id)&&t>1.2)continue;if(e.conn&&e.wait>5&&c.v<.2&&(c.hit===e?e.id<c.id:e.wait>12)){e.squeeze={who:c,t:5};continue}if(Math.cos(e.a)*(c.x-e.x)+Math.sin(e.a)*(c.z-e.z)<0&&c.lane!==e.lane)continue}e.hit=c,i.x,i.z,h(Math.max(0,t-.9),Math.max(0,i.vx*Math.cos(r.a)+i.vz*Math.sin(r.a)));break e}}}if(!n&&!r){let n=0,r=e.hit;if(s&&!s.edge.prof.oneway&&r&&`kind`in r&&(r.kind===`bike`||e.siren)&&e.s>6&&u>(e.siren?14:38)&&(e.siren||!this.gates.has(s.edge))&&this.oncomingFree(e,s,e.siren?25:45)&&(e.pass=1.2),e.siren&&r&&`player`in r&&s&&this.oncomingFree(e,s,25)&&(e.pass=1.2),e.pass>0&&(e.pass-=t,n=e.siren?-2.9:-2.1,u<14&&(n=0)),!e.siren)for(let t of this.vehicles)t.siren&&s&&t.lane?.edge===s.edge&&t.lane.dir===s.dir&&t.s<e.s&&e.s-t.s<60&&(n=.9,l=Math.min(l,2.5));e.latT=n}if(e.lat+=X(e.latT-e.lat,-1.5*t,1.5*t)*Math.min(1,e.v/2.5),s&&s.edge.prof.lanes>1&&!n&&!r&&e.blinkT<=0&&u>70&&e.s>25&&this.rand()<t*.05&&Math.abs(e.lat)<.1){let t=s.edge.lanes.find(e=>e.dir===s.dir&&!e.tram&&e.idx!==s.idx),n=n=>{let r=t.path.project(n.x,n.z);return Math.abs(r.lat)<1.8&&Math.abs(r.s-e.s)<14};if(!n(this.player)&&!this.vehicles.some(t=>t!==e&&n(t))){let n=s.edge.prof.laneW*(t.idx>s.idx?1:-1);e.s=t.path.project(e.x,e.z).s,e.lane=t,e.lat-=n,e.next=[],e.commit=null,this.plan(e),e.blink=n>0?1:-1,e.blinkT=2.6}}let v=e.v,y=o*(1-(v/Math.max(l,.5))**(v>l?2:4));if(y=Math.max(y,-2.5),p<1/0){let t=1.6+Math.max(0,v*1.25+v*(v-m)/(2*Math.sqrt(o*a))),n=Math.max(p,.1);y=Math.min(y,o*(1-(v/Math.max(l,.5))**4-t/n*(t/n))),p<.9&&m<.5&&(y=-7),y=Math.max(y,-8);let r=e.hit;if(r&&`player`in r&&v>m+1){let t=(v-m)*(v-m)/(2*Math.max(p-1,.4));t>2.3&&this.cutoffs.push({who:e,decel:t,conn:e.conn??(d&&u<35?d:null)}),t>4&&e.honk<=0&&(e.honk=1)}}e.honk=Math.max(0,e.honk-t*.7),e.acc+=X(y-e.acc,-14*t,5*t),y<e.acc&&(e.acc=y),e.v=Math.max(0,v+e.acc*t),e.v<.05&&y<=0&&(e.v=0),e.braking=e.acc<-.6||e.v<.1,e.wait=e.v<.2?e.wait+t:0,e.squeeze&&(e.squeeze.t-=t);let b=e.v*t;e.s+=b,e.dist+=b;let x=(e.conn??e.lane).path;e.s>x.length&&(e.s-=x.length,e.conn?(S2.set(e,e.conn),e.lane=e.conn.to,e.conn=null,e.stopped=!1,e.commit=null,r&&(e.latT=e.lane.edge.prof.laneW/2-.75)):e.next.length?(e.conn=e.next.shift(),e.lane=null,e.dist=0,r&&(e.latT=.4)):e.s=x.length,this.plan(e)),this.pose(e)}oncomingFree(e,t,n){if(t.edge.prof.lanes>1)return!0;let r=t.edge.center.length,i=t.dir===1?e.s:r-e.s,a=(r,a,o)=>{let s=t.edge.center.project(r,a);if(s.d>t.edge.hw+1)return!1;let c=(s.s-i)*t.dir;return c>-4&&c<n&&Math.cos(o-e.a)<0};return!a(this.player.x,this.player.z,this.player.a)&&!this.vehicles.some(t=>t!==e&&a(t.x,t.z,t.a))}stepGates(e){for(let[t,n]of this.gates){let r=t.center.length,i=!1;n.inside=n.oncoming=!1;for(let e of[this.player,...this.vehicles]){if(!(`player`in e)&&e.lane?.edge!==t)continue;let a=t.center.project(e.x,e.z);if(a.d>t.hw||a.s<=0||a.s>=r)continue;let o=e.length/2;if(Math.cos(t.center.at(a.s,0,b2).a-e.a)>0)a.s+o>n.s0+.5&&a.s-o<n.s1?n.inside=!0:a.s+o>n.s0-14&&a.s<n.s0&&e.v<.8&&(i=!0);else{let t=a.s-o<n.s1+4&&a.s+o>n.s0-1,r=a.s-o>=n.s1+4&&a.s-o<n.s1+4+Math.max(4,e.v*3.5);(t||r&&!(n.turn&&e.v<5))&&(n.oncoming=!0)}}n.wait=i?n.wait+e:0,n.t+=e,!n.turn&&n.wait>7?(n.turn=!0,n.t=0):n.turn&&(n.t>14||n.t>3&&!i&&!n.inside)&&(n.turn=!1,n.wait=0)}}gateFor(e){return this.gates.get(e)}danger(e,t){for(let t of[...this.vehicles,this.player]){let n=Math.cos(t.a),r=Math.sin(t.a),i=e.path.at(e.path.length/2,0,b2),a=i.x-t.x,o=i.z-t.z,s=a*n+o*r,c=Math.abs(a*r-o*n);if(s<-t.length/2-1.5||s>45||c>e.edge.hw+2)continue;let l=s-t.length/2-e.width/2;if(l<.2?Math.abs(t.v)>.4||l<-e.width:t.v>1.5&&l<t.v*.9+t.v*t.v/6&&t.v*t.v/(2*Math.max(l,.3))>1.6)return!0}return!1}stepPatience(e){let t=this.player,n=this.net.locate(t.x,t.z,4)?.edge;if(n&&Math.abs(t.v)<.5)for(let e of n.crossings)e.kind===`zebra`&&e.users.size&&Math.abs(n.center.project(t.x,t.z).s-e.s)<e.width/2+t.length/2+7&&this.queued.add(e);for(let e of this.queued)e.kind===`zebra`&&!this.patience.has(e)&&this.patience.set(e,{wait:0,pause:0});for(let[t,n]of this.patience)n.pause>0?([...t.users].some(e=>e.state===`cross`)||(n.pause-=e),n.pause<=0&&this.patience.delete(t)):this.queued.has(t)?(n.wait+=e,n.wait>7&&(n.pause=6)):(n.wait-=e)<0&&this.patience.delete(t);this.queued.clear()}stepPeople(e){this.stepPatience(e);for(let t=this.people.length-1;t>=0;t--){let n=this.people[t],r=n.link.path.length,a=n.link.crossing;if(a&&n.state===`wait`)n.v=0,n.wait+=e,(this.patience.get(a)?.pause??0)>0&&(n.wait=0),(a.kind===`signal`?this.signals.walk(a):n.wait>.7&&!this.danger(a,n))?n.state=`cross`:a.kind===`zebra`&&n.wait>6&&(n.state=`cross`,n.s=n.dir===1?-.01:r+.01);else{n.v=n.speed*(a?.kind===`signal`&&!this.signals.walk(a)?1.25:1);let t=a&&Math.min(n.s,r-n.s)>0?a:void 0;if(!n.runner&&t){let t=n.x+Math.cos(n.a)*n.v*.9,r=n.z+Math.sin(n.a)*n.v*.9,i=!1;for(let e of[this.player,...this.vehicles]){if(Math.hypot(e.x-t,e.z-r)>9)continue;let a=(t-e.x)*Math.cos(e.a)+(r-e.z)*Math.sin(e.a),o=Math.abs((t-e.x)*Math.sin(e.a)-(r-e.z)*Math.cos(e.a)),s=Math.abs((n.x-e.x)*Math.sin(e.a)-(n.z-e.z)*Math.cos(e.a));if(o<e.width/2+.6&&s>e.width/2+.3&&a>-e.length/2-.4&&a<e.length/2+Math.max(.5,e.v*.8)){let t=Math.abs(e.v)<.4;if(t&&(n.held??0)>1.5&&(n.turned||a>e.length/2-.5))continue;if(n.v=0,i=t,!t)break}}n.v===0&&i&&(n.held=(n.held??0)+e,n.held>2&&!n.turned&&(n.turned=!0,n.dir=n.dir===1?-1:1,n.lat=-n.lat,n.held=0))}n.s+=n.v*e*n.dir}if(n.s>r||n.s<0){if(n.runner){this.people.splice(t,1);continue}let e=n.s>r?n.link.b:n.link.a;a?.users.delete(n);let i=this.net.walkNodes[e].map(e=>this.net.walks[e]).filter(e=>e!==n.link),o=i.filter(e=>e.crossing),s=i.filter(e=>!e.crossing),c=o.length&&(!s.length||this.rand()<(o[0].crossing.kind===`zebra`?.35:.3))&&!a?o:s.length?s:i,l=c[Math.floor(this.rand()*c.length)]??n.link;n.dir=l.a===e?1:-1,n.link=l,n.held=0,n.turned=!1,n.s=n.dir===1?0:l.path.length,n.wait=0,n.state=`cross`,l.crossing&&(n.state=`wait`,l.crossing.users.add(n))}let o=n.link.path.at(n.s,n.runner?0:n.lat*n.dir*(n.link.crossing?1:Math.min(1,Math.min(n.s,n.link.path.length-n.s)/2)),b2),s=n.x,c=n.z;n.x=o.x,n.z=o.z;let l=Math.hypot(n.x-s,n.z-c)>2.5;if(n.link.crossing&&!l){let t=n.link.path;Math.min(n.s,t.length-n.s)<1&&(n.x=s+(o.x-s)*Math.min(1,e*6),n.z=c+(o.z-c)*Math.min(1,e*6))}let u=o.a+(n.dir===1?0:Math.PI);n.a+=i(u-n.a)*Math.min(1,e*7),n.dx=Math.cos(u)*n.v,n.dz=Math.sin(u)*n.v,n.phase+=n.v*e*(n.kind===`child`?5.2:4.2),!n.runner&&Math.hypot(n.x-this.player.x,n.z-this.player.z)>215&&(a?.users.delete(n),n.link.crossing?.users.delete(n),this.spawnPerson(90,n))}}},S2=new WeakMap;function C2(e){let t=0;for(let n=0;n+4<=e.path.length;n+=1.5)t=Math.max(t,Math.abs(i(e.path.at(n+4).a-e.path.at(n).a))/4);return X(Math.sqrt(2.6/Math.max(t,.001)),4.2,28)}var w2=`#38d66b`,T2=`#ff3b30`,E2=`#3f8cff`,e4=`#ffb21c`;function t4(e,t,n,r,i,a,o,s,c,l,u=1/0,d=1,f=2.35,p=6.93){let m=t.dials,h=e=>f+(p-f)*X(e/o,0,1.02);e.lineCap=`butt`,e.strokeStyle=m.ink,e.globalAlpha=.25,e.lineWidth=2,e.beginPath(),e.arc(n,r,i,f,p),e.stroke(),e.globalAlpha=1,u<o&&(e.strokeStyle=T2,e.lineWidth=i*.06,e.beginPath(),e.arc(n,r,i*.96,h(u),p),e.stroke()),e.fillStyle=m.ink,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 ${i*.17}px ${m.font}`;for(let t=0;t<=o+.01;t+=s/c){let a=Math.abs(t/s-Math.round(t/s))<.01,o=h(t),c=a?.14:.07;e.strokeStyle=t>=u?T2:m.ink,e.lineWidth=a?i*.028:i*.014,e.beginPath(),e.moveTo(n+Math.cos(o)*i,r+Math.sin(o)*i),e.lineTo(n+Math.cos(o)*i*(1-c),r+Math.sin(o)*i*(1-c)),e.stroke(),a&&e.fillText(String(Math.round(t/d)),n+Math.cos(o)*i*.72,r+Math.sin(o)*i*.72)}e.globalAlpha=.6,e.font=`500 ${i*.12}px ${m.font}`,e.fillText(l,n,r+i*.36),e.globalAlpha=1;let g=h(a);e.strokeStyle=m.needle,e.lineWidth=i*.045,e.lineCap=`round`,e.beginPath(),e.moveTo(n-Math.cos(g)*i*.14,r-Math.sin(g)*i*.14),e.lineTo(n+Math.cos(g)*i*.88,r+Math.sin(g)*i*.88),e.stroke(),e.fillStyle=`#1b1d20`,e.beginPath(),e.arc(n,r,i*.1,0,7),e.fill()}function n4(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.scale(r/20,r/20),e.globalAlpha=a?1:.09,e.fillStyle=e.strokeStyle=a?o:`#aaa`,e.lineWidth=2,e.lineCap=`round`,e.textAlign=`center`,e.textBaseline=`middle`;let s=(...t)=>{e.beginPath();for(let n=0;n<t.length;n+=2)n?e.lineTo(t[n],t[n+1]):e.moveTo(t[n],t[n+1])};switch(i){case`left`:s(-10,0,0,-8,0,-3,9,-3,9,3,0,3,0,8),e.fill();break;case`right`:s(10,0,0,-8,0,-3,-9,-3,-9,3,0,3,0,8),e.fill();break;case`low`:case`high`:e.beginPath(),e.arc(0,0,7,-1.57,1.57),e.closePath(),e.stroke();for(let t of[-5,0,5])s(-3,t,-11,i===`low`?t+3:t),e.stroke();break;case`belt`:e.beginPath(),e.arc(0,-6,3.4,0,7),e.fill(),s(-6,9,-5,-1,5,-1,6,9),e.stroke(),s(-5,0,6,8),e.stroke();break;case`park`:e.beginPath(),e.arc(0,0,6.5,0,7),e.stroke(),e.font=`700 10px Arial`,e.fillText(`P`,0,.5),e.beginPath(),e.arc(0,0,10,2.4,3.9),e.stroke(),e.beginPath(),e.arc(0,0,10,-.75,.75),e.stroke();break;case`batt`:e.strokeRect(-9,-5,18,11),e.fillRect(-7,-8,4,3),e.fillRect(3,-8,4,3),e.font=`700 9px Arial`,e.fillText(`– +`,0,1);break;case`oil`:s(-10,-2,-3,-2,-1,4,6,4,11,-3),e.stroke(),s(-3,-2,4,-2,6,4),e.stroke();break;case`abs`:e.beginPath(),e.arc(0,0,9,0,7),e.stroke(),e.font=`700 7px Arial`,e.fillText(`ABS`,0,.5);break;case`ready`:e.font=`700 9px Arial`,e.fillText(`READY`,0,0)}e.restore()}var r4=e=>e.spec.drive===`manual`?e.gear===0?`N`:e.gear<0?`R`:String(e.gear):e.selector===`D`&&e.spec.drive===`auto`?`D${e.gear}`:e.selector;function i4(e,t,n,r,i,a){e.strokeStyle=`#8ea2a0`,e.lineWidth=2,e.strokeRect(t,n,r,i),e.fillStyle=`#8ea2a0`,e.fillRect(t+r,n+i*.3,r*.05,i*.4),e.fillStyle=a<.15?T2:w2,e.fillRect(t+3,n+3,(r-6)*a,i-6)}function a4(e,t,n,r,i,a=1,o=`#fff`){e.save(),e.translate(t,n),e.scale(r/100,r/100),e.strokeStyle=e.fillStyle=o,e.lineWidth=15,e.lineCap=`butt`,e.lineJoin=`round`;let s=(t,n,r)=>{e.save(),e.translate(t,n),e.rotate(r),e.beginPath(),e.moveTo(22,0),e.lineTo(-8,-23),e.lineTo(-8,23),e.fill(),e.restore()};if(e.beginPath(),i===`left`||i===`right`){let t=i===`left`?-1:1;e.moveTo(-18*t,44),e.lineTo(-18*t,-4),e.quadraticCurveTo(-18*t,-20,0,-20),e.lineTo(14*t,-20),e.stroke(),s(20*t,-20,t<0?Math.PI:0)}else if(i===`straight`)e.moveTo(0,44),e.lineTo(0,-16),e.stroke(),s(0,-22,-Math.PI/2);else if(i===`exit`){e.lineWidth=9,e.globalAlpha=.35,e.arc(0,-4,25,0,7),e.stroke(),e.globalAlpha=1,e.lineWidth=13;let t=Math.PI/2-a*Math.PI/2;e.beginPath(),e.moveTo(0,48),e.lineTo(0,21),e.arc(0,-4,25,Math.PI/2,t,!0),e.stroke(),s(Math.cos(t)*36,-4+Math.sin(t)*36,t),e.font=`700 30px "Inter Variable",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(String(a),0,-3)}else e.beginPath(),e.arc(0,-12,22,.6,Math.PI-.6,!0),e.lineTo(0,40),e.closePath(),e.fill(),e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(0,-12,8,0,7),e.fill();e.restore()}var o4=e=>e>=1e3?`${(e/1e3).toFixed(1).replace(`.`,`,`)} km`:`${Math.max(0,Math.round(e/10)*10)} m`,s4=`vorfahrtGewaehren.stop.vorfahrtstrasse.vorfahrt.rvl.t30.t50.t70.t100.zone30.zone30ende.einfahrtVerboten.einbahn.zebra.kreisel.kinder.baustelle.haltestelle.parken.gegenverkehrVorrang.vorrang.links.ampel.tram.ort.ortEnde.kurve.rechtsVorbei.fahrschule.ueberholverbot`.split(`.`),c4={ort:[1.5,1],ortEnde:[1.5,1],einbahn:[.9,.34],zone30:[.7,.7],zone30ende:[.7,.7]},l4=`#c1121c`,u4=`#154889`,d4=`#f7ba0b`,f4=(e,t,n,r,i,a=`#111`,o=700)=>{e.fillStyle=a,e.font=`${o} ${i}px "DIN Alternate","Bahnschrift","Inter Variable",Arial,sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r)},p4=(e,t,n)=>{e.fillStyle=n,e.beginPath(),e.arc(128,128,t,0,7),e.fill()},m4=(e,t,n)=>{e.fillStyle=n,e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),e.fill()},h4=e=>{p4(e,124,`#fff`),p4(e,121,l4),p4(e,94,`#fff`)},g4=e=>{m4(e,[[128,14],[252,230],[4,230]],`#fff`),m4(e,[[128,18],[248,227],[8,227]],l4),m4(e,[[128,64],[207,203],[49,203]],`#fff`)},_4=(e,t)=>{e.fillStyle=`#fff`,e.fillRect(6,6,244,244),e.fillStyle=t,e.fillRect(12,12,232,232)},v4=(e,t,n,r,i=`#111`)=>{e.strokeStyle=e.fillStyle=i,e.lineCap=`round`,e.lineWidth=9*r,e.beginPath(),e.arc(t,n-44*r,10*r,0,7),e.fill(),e.beginPath(),e.moveTo(t,n-28*r),e.lineTo(t-2*r,n+4*r),e.moveTo(t-2*r,n+4*r),e.lineTo(t-20*r,n+42*r),e.moveTo(t-2*r,n+4*r),e.lineTo(t+18*r,n+24*r),e.lineTo(t+24*r,n+44*r),e.moveTo(t,n-24*r),e.lineTo(t-20*r,n),e.moveTo(t,n-24*r),e.lineTo(t+22*r,n-4*r),e.stroke()},y4=(e,t,n,r,i,a,o)=>{let s=Math.atan2(i-n,r-t);e.save(),e.translate(r,i),e.rotate(s);let c=Math.hypot(r-t,i-n);e.fillStyle=o,e.fillRect(-c,-a/2,c-a*1.2,a),e.beginPath(),e.moveTo(0,0),e.lineTo(-a*1.7,-a*1.35),e.lineTo(-a*1.7,a*1.35),e.fill(),e.restore()},b4={vorfahrtGewaehren:e=>{m4(e,[[4,26],[252,26],[128,242]],`#fff`),m4(e,[[8,29],[248,29],[128,238]],l4),m4(e,[[52,54],[204,54],[128,186]],`#fff`)},stop:e=>{let t=e=>Array.from({length:8},(t,n)=>[128+e*Math.cos((n+.5)*Math.PI/4),128+e*Math.sin((n+.5)*Math.PI/4)]);m4(e,t(132),`#fff`),m4(e,t(124),l4),f4(e,`STOP`,128,134,92,`#fff`,800)},vorfahrtstrasse:e=>{m4(e,[[128,4],[252,128],[128,252],[4,128]],`#fff`),m4(e,[[128,46],[210,128],[128,210],[46,128]],d4),e.strokeStyle=`#222`,e.lineWidth=3,e.beginPath(),e.moveTo(128,8),e.lineTo(248,128),e.lineTo(128,248),e.lineTo(8,128),e.closePath(),e.stroke()},vorfahrt:e=>{g4(e),e.fillStyle=`#111`,e.fillRect(118,92,20,104),e.beginPath(),e.moveTo(128,76),e.lineTo(150,108),e.lineTo(106,108),e.fill(),e.fillRect(88,142,80,9)},rvl:e=>{g4(e),e.strokeStyle=`#111`,e.lineWidth=17,e.beginPath(),e.moveTo(98,118),e.lineTo(158,190),e.moveTo(158,118),e.lineTo(98,190),e.stroke()},t30:e=>{h4(e),f4(e,`30`,128,135,122)},t50:e=>{h4(e),f4(e,`50`,128,135,122)},t70:e=>{h4(e),f4(e,`70`,128,135,122)},t100:e=>{h4(e),f4(e,`100`,128,135,92)},zone30:e=>{e.fillStyle=`#fff`,e.fillRect(2,2,252,252),e.save(),e.translate(38,8),e.scale(.7,.7),h4(e),f4(e,`30`,128,135,122),e.restore(),f4(e,`ZONE`,128,220,56)},zone30ende:e=>{e.fillStyle=`#fff`,e.fillRect(2,2,252,252),e.save(),e.translate(38,8),e.scale(.7,.7),p4(e,121,`#999`),p4(e,96,`#fff`),f4(e,`30`,128,135,122,`#999`),e.restore(),f4(e,`ZONE`,128,220,56,`#999`),e.strokeStyle=`#111`,e.lineWidth=7;for(let t=-2;t<=2;t++)e.beginPath(),e.moveTo(40+t*13,230+t*6),e.lineTo(216+t*13,26+t*6),e.stroke()},einfahrtVerboten:e=>{p4(e,124,`#fff`),p4(e,121,l4),e.fillStyle=`#fff`,e.fillRect(38,104,180,48)},einbahn:e=>{e.fillStyle=`#fff`,e.fillRect(0,80,256,96),e.fillStyle=u4,e.fillRect(3,83,250,90),m4(e,[[14,104],[196,104],[196,88],[246,128],[196,168],[196,152],[14,152]],`#fff`),f4(e,`Einbahnstraße`,108,129,26,`#111`)},zebra:e=>{_4(e,u4),m4(e,[[128,34],[232,214],[24,214]],`#fff`),v4(e,128,150,1.05),e.fillStyle=`#111`;for(let t=0;t<5;t++)e.fillRect(56+t*32,198,18,9)},kreisel:e=>{p4(e,124,`#fff`),p4(e,121,u4);for(let t=0;t<3;t++)e.save(),e.translate(128,128),e.rotate(t*Math.PI*2/3),e.strokeStyle=`#fff`,e.lineWidth=20,e.beginPath(),e.arc(0,0,62,.35,-1.15,!0),e.stroke(),m4(e,[[Math.cos(-1.55)*62,Math.sin(-1.55)*62-2],[62*Math.cos(-1.08)+14,62*Math.sin(-1.08)-26],[62*Math.cos(-1.08)-10,62*Math.sin(-1.08)+26]],`#fff`),e.restore()},kinder:e=>{g4(e),v4(e,110,160,.72),v4(e,152,166,.6)},baustelle:e=>{g4(e),v4(e,122,152,.75),e.strokeStyle=`#111`,e.lineWidth=6,e.beginPath(),e.moveTo(118,134),e.lineTo(160,190),e.stroke(),m4(e,[[148,196],[186,196],[168,172]],`#111`)},haltestelle:e=>{p4(e,124,`#0a6b3c`),p4(e,112,d4),p4(e,92,d4),e.strokeStyle=`#0a6b3c`,e.lineWidth=14,e.beginPath(),e.arc(128,128,98,0,7),e.stroke(),f4(e,`H`,128,136,150,`#0a6b3c`,800)},parken:e=>{_4(e,u4),f4(e,`P`,128,138,200,`#fff`,700)},gegenverkehrVorrang:e=>{h4(e),y4(e,92,60,92,200,22,l4),y4(e,162,200,162,60,22,`#111`)},vorrang:e=>{_4(e,u4),y4(e,90,210,90,44,26,`#fff`),y4(e,172,60,172,200,20,l4)},links:e=>{p4(e,124,`#fff`),p4(e,121,u4),y4(e,210,128,44,128,34,`#fff`)},ampel:e=>{g4(e),e.fillStyle=`#111`,e.fillRect(108,90,40,104),x4(e,128,108,13,l4),x4(e,128,142,13,d4),x4(e,128,176,13,`#0a7a3c`)},tram:e=>{g4(e),e.fillStyle=`#111`,e.fillRect(100,108,56,72),e.fillStyle=`#fff`,e.fillRect(107,116,42,26),e.fillStyle=`#111`,e.fillRect(94,186,68,7),e.fillRect(124,92,8,16),e.fillRect(106,90,44,5)},ort:e=>{e.fillStyle=`#111`,e.fillRect(0,43,256,170),e.fillStyle=d4,e.fillRect(4,47,248,162),f4(e,`Gänsefurt`,128,112,50),f4(e,`Kreis Federsee`,128,172,26,`#111`,500)},ortEnde:e=>{e.fillStyle=`#111`,e.fillRect(0,43,256,170),e.fillStyle=d4,e.fillRect(4,47,248,162),f4(e,`Federsee 5 km`,128,84,28),f4(e,`Gänsefurt`,128,160,50),e.strokeStyle=l4,e.lineWidth=8,e.beginPath(),e.moveTo(14,200),e.lineTo(242,122),e.stroke()},kurve:e=>{g4(e),e.strokeStyle=`#111`,e.lineWidth=15,e.beginPath(),e.moveTo(112,192),e.quadraticCurveTo(108,140,140,118),e.stroke(),m4(e,[[164,98],[126,104],[152,138]],`#111`)},rechtsVorbei:e=>{p4(e,124,`#fff`),p4(e,121,u4),y4(e,70,70,190,190,34,`#fff`)},fahrschule:e=>{_4(e,`#0c3f7d`),f4(e,`FAHR`,128,88,70,`#fff`,800),f4(e,`SCHULE`,128,164,58,`#fff`,800)},ueberholverbot:e=>{h4(e);let t=(t,n)=>{e.fillStyle=n,e.fillRect(t,128,56,22),e.fillRect(t+10,110,36,20),e.beginPath(),e.arc(t+13,152,8,0,7),e.arc(t+43,152,8,0,7),e.fill()};t(64,l4),t(136,`#111`)}};function x4(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,7),e.fill()}function S4(e){let t=s4.indexOf(e),n=t%8,r=Math.floor(t/8),[i,a]=e===`einbahn`?[.3125,.6875]:e===`ort`||e===`ortEnde`?[43/256,213/256]:[0,1];return[n/8,1-(r+a)/4,(n+1)/8,1-(r+i)/4]}function C4(e,t=96){return vv(t,t,n=>{n.scale(t/256,t/256),b4[e](n)}).toDataURL()}var w4=e=>[e%2/2,1-(Math.floor(e/2)+1)*96/2048,e%2/2+.5,1-Math.floor(e/2)*96/2048],T4={altbau:[`#e9d9b4`,`#d9b98c`,`#c9d3c0`,`#e6c4ae`,`#d8dcd8`,`#e3cf9a`,`#bcc8d2`,`#d8a98e`],gruenderzeit:[`#efe3c8`,`#d3b07f`,`#cfd8d8`,`#dfb9a2`,`#c7d0b4`,`#ece8de`,`#c98f73`],modern:[`#f0efeb`,`#dcdcd8`,`#c9ccce`,`#e8e2d6`],nachkrieg:[`#e8e0cc`,`#dcd3bf`,`#e6d2b0`,`#d5dbd6`,`#ead9c8`],fachwerk:[`#f3eee0`,`#efe4c8`,`#f0e9da`],villa:[`#f4efe2`,`#e9dcc0`,`#dfe5e6`,`#f0d9c6`],buero:[`#b9c0c6`,`#a3a9ae`,`#d0cbc0`],halle:[`#aeb7bd`,`#c4c7c4`,`#8fa3b3`]},E4=[`#9c4a34`,`#8a3f2e`,`#6d4a3f`,`#4d4e54`,`#a5583c`,`#5a4640`];function e3(e,t){let n=o(t.seed),r=e=>e[Math.floor(n()*e.length)],i=t.width,a=t.depth,s=-i/2,c=i/2,l=t.style===`altbau`||t.style===`gruenderzeit`,u=r(T4[t.style]),d=l?`#f4efe3`:t.style===`fachwerk`?`#5a3a26`:`#e6e6e2`,f=t.shop?3.9:l?3.7:3.2,p=l?3.45:t.style===`halle`?5:2.95,m=f+(t.floors-1)*p,h=l?0:t.style===`modern`||t.style===`buero`?2:t.style===`fachwerk`?3:1,g=l?1.15:t.style===`buero`?2.1:t.style===`modern`?1.9:1.3,_=l?2:t.style===`buero`?1.7:t.style===`modern`?1.9:1.4,v=Math.max(2,Math.round((i-.6)/(t.style===`modern`||t.style===`buero`?3.1:l?2.35:2.7))),y=i/v,b=1/3,x=(e,t,n,r)=>[e*b,t*b,n*b,r*b],S=e=>{let t=Math.floor(n()*4);return[e/4,1-(t+1)/4,(e+1)/4,1-t/4]},C=()=>n()<.45?`winLit`:`win`;if(t.style===`halle`){e.color(u).box(`metal`,s,0,-a,c,m,0,`y`),e.color(`#4b5560`).box(`plain`,s-.1,m,-a-.1,c+.1,m+.5,.1,`y`),e.color(`#ffffff`);for(let t=0;t<v;t++){let n=s+t*y+.5;e.color(t%3?`#66717a`:`#3f4a55`).box(`metal`,n,0,0,n+y-1,3.6,.06,`yz`)}return Math.floor(n()*16),m}let w=l?.24:.16,T=(t,n,r,i,a,o,s,c,l)=>{e.color(u);let d=(t,n,r,i)=>{r-t>.01&&i-n>.01&&e.quad(`plaster`,[t,n,0],[r,n,0],[r,i,0],[t,i,0],x(t,n,r,i))};d(t,r,n,s),d(t,c,n,i),d(t,s,a,c),d(o,s,n,c),e.quad(`plaster`,[a,s,0],[a,s,-w],[a,c,-w],[a,c,0]).quad(`plaster`,[o,s,-w],[o,s,0],[o,c,0],[o,c,-w]),e.quad(`plaster`,[a,c,-w],[o,c,-w],[o,c,0],[a,c,0]).quad(`plaster`,[a,s,0],[o,s,0],[o,s,-w],[a,s,-w]),l()},E=Math.floor(n()*v),D=l&&n()<.5||t.style===`modern`||t.style===`nachkrieg`&&n()<.5?(E+1+Math.floor(n()*(v-1)))%v:-1;for(let a=0;a<t.floors;a++){let o=a===0?0:f+(a-1)*p,u=a===0?f:o+p;if(a===0&&t.shop){let t=Math.max(1,Math.floor((i-2.2)/6.2)),a=(i-1.5-.8)/t;T(s,s+1.5+.4,0,u,s+.4,s+.4+1.5-.4,.05,2.6,()=>t3(e,s+.4,s+1.5,.05,2.6,w,r([`#4a2f22`,`#2d4436`,`#34414f`])));for(let i=0;i<t;i++){let o=s+1.5+.4+i*a,l=Math.floor(n()*Tv.length);if(T(o,i===t-1?c:o+a,0,u,o+.2,o+a-.2,.18,3.35,()=>{let t=l%4/4,n=1-Math.floor(l/4)/4;e.color(`#ffffff`).quad(`shop`,[o+.2,.18,-w],[o+a-.2,.18,-w],[o+a-.2,3.35,-w],[o+.2,3.35,-w],[t,n-.25,t+.25,n])}),n()<.55){let t=r([`#a3302c`,`#2f6043`,`#24507a`,`#c98a2b`,`#6e6a62`]);for(let n=0;n<8;n++){let r=o+.2+(a-.4)*n/8,i=r+(a-.4)/8;e.color(n%2?`#f3efe4`:t).quad(`cloth`,[r,2.42,1.25],[i,2.42,1.25],[i,2.78,0],[r,2.78,0]).quad(`cloth`,[r,2.2,1.25],[i,2.2,1.25],[i,2.42,1.25],[r,2.42,1.25])}}}}else for(let i=0;i<v;i++){let c=s+i*y,f=c+y/2;if(a===0&&i===E){T(c,c+y,0,u,f-.62,f+.62,.05,2.65,()=>t3(e,f-.62,f+.62,.05,2.65,w,r([`#4a2f22`,`#2d4436`,`#34414f`,`#6b2a22`]))),e.color(`#b9b5aa`).box(`plain`,f-.85,0,0,f+.85,.16,.45,`yz`),l||e.color(`#8a9096`).box(`plain`,f-.95,2.8,0,f+.95,2.9,.9,`z`);continue}let p=i===D&&a>0,m=g/2,v=p?o+.12:o+(a===0?1:t.style===`modern`?.55:.82),b=Math.min(v+_+(p?.7:0),u-.3);if(T(c,c+y,o,u,f-m,f+m,v,b,()=>{e.color(`#ffffff`).quad(C(),[f-m,v,-w],[f+m,v,-w],[f+m,b,-w],[f-m,b,-w],S(h))}),e.color(d),p||e.box(`plain`,f-m-.08,v-.09,-.02,f+m+.08,v,.12,`yz`),l&&(e.box(`plain`,f-m-.16,v,0,f-m,b,.05,`zyY`).box(`plain`,f+m,v,0,f+m+.16,b,.05,`zyY`),e.box(`plain`,f-m-.24,b,0,f+m+.24,b+.2,.13,`z`),t.style===`gruenderzeit`&&a===1)){let t=[[f-m-.26,b+.2,.1],[f+m+.26,b+.2,.1],[f,b+.55,.1]];e.tri(`plain`,t[0],t[1],t[2])}if(p){let i=y*.46,a=1.15;if(e.color(`#cfcac0`).box(`plain`,f-i,o-.08,0,f+i,o+.08,a,`z`),l){e.color(`#24272b`);for(let t=0;t<=12;t++){let n=f-i+2*i*t/12;e.box(`plain`,n-.012,o+.08,1.1099999999999999,n+.012,o+1,1.135,`yY`)}e.box(`plain`,f-i,o+1,1.0899999999999999,f+i,o+1.05,a);for(let t of[f-i,f+i-.03])e.box(`plain`,t,o+.08,0,t+.03,o+1.05,a,`yz`)}else e.color(t.style===`modern`?`#9fb4bd`:r([`#c98f3c`,`#7d95a5`,`#b1684c`])).box(`plain`,f-i,o+.08,1.0999999999999999,f+i,o+1.02,a).box(`plain`,f-i,o+.08,0,f-i+.05,o+1.02,a,`z`).box(`plain`,f+i-.05,o+.08,0,f+i,o+1.02,a,`z`);if(n()<.6){e.color(`#4d7a35`).box(`plain`,f-i+.1,o+.85,a,f+i-.1,o+1.1,1.3499999999999999,`z`);for(let t=0;t<7;t++)e.color(r([`#d4364a`,`#e8b13a`,`#c65fa8`])).box(`plain`,f-i+.15+t*i*.26,o+1.02,1.17,f-i+.27+t*i*.26,o+1.15,1.3699999999999999,`yz`)}}}}e.color(u),e.quad(`plaster`,[c,0,-a],[s,0,-a],[s,m,-a],[c,m,-a],x(0,0,i,m)),e.quad(`plaster`,[s,0,-a],[s,0,0],[s,m,0],[s,m,-a],x(0,0,a,m)).quad(`plaster`,[c,0,0],[c,0,-a],[c,m,-a],[c,m,0],x(0,0,a,m)),e.color(`#ffffff`);let O=n=>{let r=n?a:i,o=Math.max(1,Math.floor(r/3.6));for(let i=0;i<t.floors;i++)for(let t=0;t<o;t++){let l=(i===0?0:f+(i-1)*p)+.95,u=(t+.5)/o*r,d=Math.min(g,1.4)/2,m=Math.min(_,1.8);if(n===0){let t=c-u;e.quad(C(),[t+d,l,-a-.02],[t-d,l,-a-.02],[t-d,l+m,-a-.02],[t+d,l+m,-a-.02],S(h))}else if(n===-1){let t=-a+u;e.quad(C(),[s-.02,l,t-d],[s-.02,l,t+d],[s-.02,l+m,t+d],[s-.02,l+m,t-d],S(h))}else{let t=-u;e.quad(C(),[c+.02,l,t+d],[c+.02,l,t-d],[c+.02,l+m,t-d],[c+.02,l+m,t+d],S(h))}}};if(O(0),t.openLeft&&O(-1),t.openRight&&O(1),l){if(e.color(d).box(`plain`,s,f-.28,0,c,f-.05,.14,`z`).box(`plain`,s,m-.42,0,c,m-.2,.18,`z`).box(`plain`,s,m-.2,0,c,m+.02,.38,`z`),e.color(`#a39c8d`).box(`plain`,s,0,0,c,.55,.05,`zy`),t.style===`gruenderzeit`){e.color(d);for(let t of[s,c-.4])for(let n=0;n<Math.floor(m/.7);n+=2)e.box(`plain`,t,n*.7+.6,0,t+.4,n*.7+1.2,.05,`z`)}}else(t.style===`nachkrieg`||t.style===`villa`)&&e.color(`#8f8a80`).box(`plain`,s,0,0,c,.4,.03,`zy`);if(t.style===`fachwerk`){e.color(`#54331f`);for(let n=1;n<t.floors;n++){let t=f+(n-1)*p;e.box(`plain`,s,t-.12,0,c,t+.14,.09,`z`);for(let n=0;n<=v;n++){let r=Math.min(Math.max(s+n*y,s+.1),c-.1);e.box(`plain`,r-.1,t,0,r+.1,t+p,.07,`zyY`)}for(let r=0;r<v;r++){let i=s+r*y+.1,a=i+.55;if((r+n)%2)e.quad(`plain`,[i,t+.1,.05],[i+.18,t+.1,.05],[a,t+p,.05],[a-.18,t+p,.05]);else{let n=i+y-.2;e.quad(`plain`,[n-.18,t+.1,.05],[n,t+.1,.05],[n-.4,t+p,.05],[n-.58,t+p,.05])}}}e.box(`plain`,s,m-.2,0,c,m,.1,`z`)}if(e.color(`#7e8587`).box(`plain`,c-.22,0,.02,c-.12,m,.12,`yYz`),t.style===`modern`||t.style===`buero`)return e.color(`#8b9094`).quad(`plain`,[s,m,0],[c,m,0],[c,m,-a],[s,m,-a]),e.color(`#d9d9d5`).box(`plain`,s-.05,m-.02,-.25,c+.05,m+.45,.08,`y`).box(`plain`,s-.05,m,-a,s+.2,m+.45,0,`y`).box(`plain`,c-.2,m,-a,c+.05,m+.45,0,`y`),e.color(`#777d82`).box(`plain`,-1.5,m,-a*.7,1.2,m+2.1,-a*.4,`y`),t.style===`modern`&&t.floors>2&&e.color(r([`#a8734a`,`#69757d`,`#8b5a3c`])).box(`plain`,s+y*E,f,0,s+y*E+.25,m,.06,`z`),m+.45;let k=r(E4),A=t.style===`fachwerk`?1.15:l?.8:.72,j=a/2*A,M=-a/2;e.color(k);let N=Math.hypot(a/2+.45,j);if(t.style===`villa`){let t=Math.min(i/2-.4,a/2),n=[s-.45,m-.15,.45],r=[c+.45,m-.15,.45],o=[c+.45,m-.15,-a-.45],l=[s-.45,m-.15,-a-.45],u=[s+t,m+j,M],d=[c-t,m+j,M];e.quad(`roof`,n,r,d,u,[0,0,i/2.4,N/2.4]).quad(`roof`,o,l,u,d,[0,0,i/2.4,N/2.4]).tri(`roof`,r,o,d,[[0,0],[a/2.4,0],[a/4.8,N/2.4]]).tri(`roof`,l,n,u,[[0,0],[a/2.4,0],[a/4.8,N/2.4]]),e.color(`#e9e4d8`).quad(`plain`,l,o,r,n)}else{let t=m-.45*A;e.quad(`roof`,[s,t,.45],[c,t,.45],[c,m+j,M],[s,m+j,M],[0,0,i/2.4,N/2.4]).quad(`roof`,[c,t,-a-.45],[s,t,-a-.45],[s,m+j,M],[c,m+j,M],[0,0,i/2.4,N/2.4]),e.color(u).tri(`plaster`,[s,m,-a],[s,m,0],[s,m+j,M]).tri(`plaster`,[c,m,0],[c,m,-a],[c,m+j,M]),e.color(`#6f7678`).box(`plain`,s,t-.08,.43,c,t+.05,.5700000000000001);let r=n()<.75?Math.max(1,Math.floor(v/2)):0;for(let t=0;t<r;t++){let n=s+i*(t+.5)/r,a=m+.9*A,o=1.45,c=-((a+o-m)/A);e.color(l?d:u).quad(`plaster`,[n-.75,a-.1,-.9],[n+.75,a-.1,-.9],[n+.75,a+o,-.9],[n-.75,a+o,-.9]),e.tri(`plaster`,[n-.75,a,-.9],[n-.75,a+o,-.9],[n-.75,a+o,c]).tri(`plaster`,[n+.75,a,-.9],[n+.75,a+o,c],[n+.75,a+o,-.9]),e.color(`#ffffff`).quad(C(),[n-.5,a+.15,-.87],[n+.5,a+.15,-.87],[n+.5,a+o-.1,-.87],[n-.5,a+o-.1,-.87],S(h));let f=c-.45/A;e.color(k).quad(`roof`,[n-.9,a+o,-.7],[n,a+o+.45,-.7],[n,a+o+.45,f],[n-.9,a+o,c]).quad(`roof`,[n,a+o+.45,-.7],[n+.9,a+o,-.7],[n+.9,a+o,c],[n,a+o+.45,f]),e.color(d).tri(`plain`,[n-.8,a+o,-.9],[n+.8,a+o,-.9],[n,a+o+.4,-.9])}}e.color(`#8b4b3a`);let P=s+i*(.2+n()*.6);return e.box(`plain`,P-.35,m+j*.5,M-.9,P+.35,m+j+.9,M-.3,`y`),m+j}function t3(e,t,n,r,i,a,o){e.color(o).quad(`plain`,[t,r,-a],[n,r,-a],[n,i,-a],[t,i,-a]);let s=(t+n)/2;e.color(`#cfe0e6`).quad(`win`,[s-.28,r+1.2,-a+.02],[s+.28,r+1.2,-a+.02],[s+.28,i-.25,-a+.02],[s-.28,i-.25,-a+.02],[.52,.8,.7,.96]),e.color(`#d8d2c0`).box(`plain`,n-.2,r+1,-a,n-.12,r+1.12,-a+.08,`z`)}var n3={kirche:[16,34],rathaus:[34,16],bahnhof:[46,16],schule:[40,15],krankenhaus:[44,18],supermarkt:[38,24],fahrschule:[14,11]};function r3(e,t){let[n,r]=n3[t],i=(t,n,r,i=7)=>e.color(`#ffffff`).quad(`label`,[-i/2,t,n],[i/2,t,n],[i/2,t+i/8,n],[-i/2,t+i/8,n],[0,1-(r+1)/8,1,1-r/8]),a=[`rathaus`,`bahnhof`,`schule`,`krankenhaus`,`supermarkt`,`fahrschule`];if(t===`kirche`){e.color(`#cdbf9f`),e.box(`plaster`,-5,0,-34,5,9,-7,`yZ`,1/3),e.color(`#54575e`).quad(`roof`,[-5.6,8.7,-6.8],[-5.6,8.7,-34.4],[0,16,-34.4],[0,16,-6.8],[0,0,11,4]).quad(`roof`,[5.6,8.7,-34.4],[5.6,8.7,-6.8],[0,16,-6.8],[0,16,-34.4],[0,0,11,4]),e.color(`#cdbf9f`).tri(`plaster`,[5,9,-34],[-5,9,-34],[0,16,-34]),e.box(`plaster`,-3.6,0,-7.4,3.6,24,0,`y`,1/3);let t=[0,45,-3.7];e.color(`#3f6b5c`);let n=[[-3.9,24,.3],[3.9,24,.3],[3.9,24,-7.7],[-3.9,24,-7.7]];for(let r=0;r<4;r++)e.tri(`roof`,n[r],n[(r+1)%4],t,[[0,0],[3,0],[1.5,9]]);e.color(`#d9b64a`).box(`plain`,-.06,45,-3.76,.06,47,-3.64).box(`plain`,-.5,46.1,-3.76,.5,46.25,-3.64),e.color(`#39404a`);for(let t=0;t<6;t++)for(let n of[-1,1]){let r=-10-t*4;e.quad(`winLit`,n<0?[-5.02,2.5,r-.7]:[5.02,2.5,r+.7],n<0?[-5.02,2.5,r+.7]:[5.02,2.5,r-.7],n<0?[-5.02,7.4,r+.7]:[5.02,7.4,r-.7],n<0?[-5.02,7.4,r-.7]:[5.02,7.4,r+.7],[.51,.01,.74,.24])}e.color(`#4a2f22`).quad(`plain`,[-1.4,.05,.04],[1.4,.05,.04],[1.4,4,.04],[-1.4,4,.04]),e.color(`#f4efe0`).push().translate(0,20.5,.06).lathe(`plain`,[[.001,0],[1.4,0]],24).pop(),e.push().translate(0,20.5,.05).rotX(Math.PI/2),e.color(`#f6f1e2`).cyl(`plain`,1.5,0,.05,24),e.color(`#1a1a1a`).box(`plain`,-.06,.05,-1.1,.06,.08,.1).box(`plain`,-.1,.05,-.08,.8,.08,.08),e.pop(),e.color(`#2c2f33`).quad(`plain`,[-1,14,.03],[1,14,.03],[1,18,.03],[-1,18,.03]);return}let o=e3(e,{...{rathaus:{width:n,depth:r,floors:3,style:`gruenderzeit`,shop:!1,seed:5},bahnhof:{width:n,depth:r,floors:2,style:`gruenderzeit`,shop:!1,seed:12},schule:{width:n,depth:r,floors:3,style:`nachkrieg`,shop:!1,seed:9},krankenhaus:{width:n,depth:r,floors:5,style:`buero`,shop:!1,seed:4},supermarkt:{width:n,depth:r,floors:1,style:`halle`,shop:!1,seed:3},fahrschule:{width:n,depth:r,floors:3,style:`altbau`,shop:!0,seed:28}}[t],openLeft:!0,openRight:!0}),s=a.indexOf(t);if(i(t===`supermarkt`?4:t===`krankenhaus`?15.2:t===`fahrschule`?4:3.45,t===`fahrschule`?.2:.42,s,t===`fahrschule`?6:8),t===`rathaus`||t===`bahnhof`){e.color(`#efe3c8`).box(`plaster`,-2.2,o-3.5,-r/2-2.2,2.2,o+3,-r/2+2.2,`y`,1/3);let n=[0,o+(t===`rathaus`?9.5:6),-r/2];e.color(`#3f6b5c`);let i=[[-2.5,o+3,-r/2+2.5],[2.5,o+3,-r/2+2.5],[2.5,o+3,-r/2-2.5],[-2.5,o+3,-r/2-2.5]];for(let t=0;t<4;t++)e.tri(`roof`,i[t],i[(t+1)%4],n);if(e.push().translate(0,o+1.3,-r/2+2.21).rotX(Math.PI/2),e.color(`#fbf7ea`).cyl(`plain`,1.15,0,.05,24),e.color(`#1a1a1a`).box(`plain`,-.05,.05,-.85,.05,.08,.08).box(`plain`,-.08,.05,-.06,.6,.08,.06),e.pop(),t===`rathaus`)for(let[t,n,r,i]of[[-6,`#111111`,`#c1121c`,`#f7ba0b`],[6,`#154889`,`#f7ba0b`,`#154889`]])e.push().translate(t,4.4,.1).rotX(.9),e.color(`#dddddd`).cyl(`plain`,.03,0,2.6,6),e.pop(),e.color(n).quad(`cloth`,[t,5.4,2],[t+1.1,5.3,2.1],[t+1.1,5.7,2.1],[t,5.8,2]).color(r).quad(`cloth`,[t,5,2],[t+1.1,4.9,2.1],[t+1.1,5.3,2.1],[t,5.4,2]).color(i).quad(`cloth`,[t,4.6,2],[t+1.1,4.5,2.1],[t+1.1,4.9,2.1],[t,5,2])}}var i3=[`RATHAUS`,`BAHNHOF GÄNSEFURT`,`GRUNDSCHULE AM PARK`,`KLINIKUM GÄNSEFURT`,`FRISCHEMARKT`,`FAHRSCHULE GANS`];function a3(e,t,n=2){switch(t){case`bench`:e.color(`#8a5a33`);for(let t=0;t<4;t++)e.box(`plain`,-.9,.44,-.2+t*.12,.9,.48,-.1+t*.12);for(let t=0;t<3;t++)e.box(`plain`,-.9,.58+t*.13,-.28,.9,.68+t*.13,-.24);e.color(`#2a2d30`).box(`plain`,-.75,0,-.25,-.69,.46,.24).box(`plain`,.69,0,-.25,.75,.46,.24);break;case`bin`:e.color(`#d2691e`).cyl(`plain`,.2,.45,1.05,12,.22),e.color(`#444a4e`).cyl(`plain`,.03,0,1.2,6);break;case`cone`:e.color(`#d8431a`).cyl(`plain`,.17,.03,.62,12,.03).box(`plain`,-.2,0,-.2,.2,.03,.2),e.color(`#ffffff`).cyl(`plain`,.128,.25,.4,12,.093,!1);break;case`barrier`:for(let t=0;t<8;t++)e.color(t%2?`#c1121c`:`#f5f5f5`).box(`plain`,-1+t*.25,.8,-.03,-.75+t*.25,1.05,.03);e.color(`#777777`).box(`plain`,-.95,0,-.25,-.88,.85,.25).box(`plain`,.88,0,-.25,.95,.85,.25),e.color(`#ff9d1c`);for(let t of[-.8,.8])e.push().translate(t,1.18,0).box(`lampAmber`,-.08,-.1,-.05,.08,.1,.05).pop();break;case`postbox`:e.color(`#f2c200`).box(`plain`,-.3,.7,-.2,.3,1.5,.2),e.color(`#111111`).box(`plain`,-.2,1.3,.2,.2,1.34,.21),e.color(`#555555`).box(`plain`,-.06,0,-.06,.06,.7,.06);break;case`litfass`:e.color(`#d9d2c0`).cyl(`plain`,.72,0,.35,20);for(let t=0;t<6;t++)e.color([`#c0392b`,`#e8c547`,`#2e86ab`,`#f0ece0`,`#3c6e47`,`#7b3f61`][t]).lathe(`plain`,[[.68,.35],[.68,2.6]],4,t*Math.PI/3,(t+1)*Math.PI/3);e.color(`#3f6b5c`).cyl(`plain`,.82,2.6,2.75,20).cyl(`plain`,.78,2.75,3.3,20,.05);break;case`bikerack`:e.color(`#9aa0a4`);for(let t=0;t<4;t++){let n=-1.5+t;e.tube(`plain`,[[n,0,-.35],[n,.8,-.35],[n,.85,-.3],[n,.85,.3],[n,.8,.35],[n,0,.35]],.022,5)}break;case`fountain`:e.color(`#b8ad98`).lathe(`plain`,[[4,0],[4,.6],[3.6,.6],[3.6,.3]],32),e.color(`#5d8ea3`).lathe(`water`,[[3.6,.42],[.001,.42]],32),e.color(`#b8ad98`).lathe(`plain`,[[.7,.3],[.4,.8],[.35,1.8],[1.5,2.1],[1.6,2.3],[.3,2.2],[.25,3.2],[.5,3.5],[.001,3.9]],20),e.color(`#cfe6ee`);for(let t=0;t<10;t++){let n=t*.628,r=[];for(let e=0;e<=6;e++){let t=e/6;r.push([Math.sin(n)*(1.5+t*1.3),2.25+t*.7-t*t*2.5,Math.cos(n)*(1.5+t*1.3)])}e.tube(`water`,r,.03,4)}break;case`excavator`:e.color(`#2a2c2e`).box(`plain`,-1.3,0,-1.6,-.8,.75,1.6).box(`plain`,.8,0,-1.6,1.3,.75,1.6),e.color(`#e4a51b`).box(`plain`,-1.15,.8,-1.9,1.15,1.7,.9).box(`plain`,-1.1,1.7,-.2,.1,2.9,1),e.color(`#20282d`).box(`plain`,-1.06,1.9,1,.06,2.8,1.03).box(`plain`,-1.13,1.9,-.1,-1.1,2.8,.9),e.color(`#e4a51b`).tube(`plain`,[[.6,1.4,.8],[.6,3.6,2.4],[.6,3.2,3.6],[.6,1.2,4.4]],.18,6),e.color(`#555555`).box(`plain`,.1,.3,4,1.1,1.2,4.7);break;case`shelter`:e.color(`#5b6369`);for(let t of[-n/2,0,n/2])e.box(`plain`,t-.04,0,-1,t+.04,2.5,-.92);e.box(`plain`,-n/2-.1,2.45,-1.05,n/2+.1,2.57,.55),e.color(`#ffffff`).box(`glass`,-n/2,.25,-.98,n/2,2.3,-.96),e.color(`#8a5a33`).box(`plain`,-n/2+.4,.46,-.85,.8,.52,-.45),e.color(`#24507a`).box(`plain`,n/2-1.3,.5,-.9,n/2-.2,2.1,-.82);break;case`planter`:e.color(`#9b9488`).box(`plain`,-.7,0,-.35,.7,.5,.35),e.color(`#4d7a35`).box(`plain`,-.62,.5,-.28,.62,.72,.28);for(let t=0;t<8;t++)e.color([`#d4364a`,`#e8b13a`,`#f0f0f0`][t%3]).box(`plain`,-.6+t*.15,.7,-.2+t%3*.13,-.5+t*.15,.82,-.1+t%3*.13,`y`);break;case`charger`:e.color(`#eef1f1`).box(`plain`,-.25,0,-.16,.25,1.6,.16),e.color(`#1e9e6a`).box(`plain`,-.25,1.35,.16,.25,1.5,.17),e.color(`#111111`).box(`plain`,-.15,1,.16,.15,1.25,.17).tube(`plain`,[[.26,.9,0],[.4,.5,.1],[.42,.3,.2],[.27,.7,.1]],.02,5);break;case`hedge`:e.color(`#ffffff`).box(`hedge`,-n/2,0,-.3,n/2,1.05,.3,`y`,.9)}}function o3(e,t){return t?(e.color(`#22302b`).cyl(`plain`,.09,0,.9,8,.06).cyl(`plain`,.045,.9,3.7,8,.04,!1).box(`plain`,-.4,3.35,-.02,.4,3.39,.02),e.lathe(`plain`,[[.05,3.7],[.16,3.85]],6).lathe(`plain`,[[.27,4.35],[.05,4.62],[.03,4.75]],6),e.color(`#ffe2a8`).lathe(`lamp`,[[.15,3.85],[.24,4.35]],6),[0,4.1,0]):(e.color(`#6d757a`).cyl(`plain`,.09,0,1,8).cyl(`plain`,.07,1,7.2,8,.05,!1).tube(`plain`,[[0,7.1,0],[0,7.6,.25],[0,7.75,.9],[0,7.78,1.7]],.04,6).box(`plain`,-.14,7.72,1.4,.14,7.84,2.2),e.color(`#fff0cf`).quad(`lamp`,[-.12,7.71,1.45],[.12,7.71,1.45],[.12,7.71,2.15],[-.12,7.71,2.15]).quad(`lamp`,[-.12,7.71,2.15],[.12,7.71,2.15],[.12,7.71,1.45],[-.12,7.71,1.45]),[0,7.7,1.8])}var s3=170,c3=.12,l3=class e{net;group=new fi;boxes=[];discs=[];lamps=[];mats={};landmarks=new Map;M=new av;lenses;lensOf=[];lensPos=[];pools;streetNames=[];boxGrid=new Map;discGrid=new Map;constructor(e){this.net=e}async build(e){await e(.05,`Asphalt anrühren`),this.materials(),await e(.25,`Straßen bauen`),this.streetNames=[...new Set(this.net.edges.map(e=>e.def.name))];for(let e of this.net.edges)this.at(e.center.at(e.center.length/2)),this.street(e);for(let e of this.net.nodes)this.at(e),this.junction(e);await e(.4,`Schilder aufstellen`),this.signs(),this.signalHeads(),await e(.5,`Häuser hochziehen`),this.houses(),await e(.75,`Bäume pflanzen`),this.greenery(),this.ground(),await e(.85,`Laternen anschließen`),this.finish()}at(e){this.M.prefix=`${Math.floor(e.x/s3)},${Math.floor(e.z/s3)}|`}place(e,t,n,r){this.M.set(new J().makeRotationY((e=>Math.PI/2-e)(r)).setPosition(e,t,n))}materials(){let e=e=>new vd({vertexColors:!0,roughness:.9,...e}),t=function(){let e=bv(512,4,4,3),t=o(5),n=new Float32Array(262144),r=xv(512,(r,i,a)=>{let o=t();n[a]=o;let s=168+(e[a]-.5)*60+(o-.5)*52+(o>.985?45:0);return[s,s,s*1.01]}),i=r.getContext(`2d`);i.strokeStyle=`rgba(40,40,44,.35)`,i.lineWidth=1.3;for(let e=0;e<5;e++){let e=t()*512,n=t()*512;i.beginPath(),i.moveTo(e,n);for(let r=0;r<14;r++)e+=(t()-.5)*34,n+=t()*18,i.lineTo(e,n);i.stroke()}return i.fillStyle=`rgba(70,70,74,.16)`,i.fillRect(300,60,130,90),{map:yv(r),normal:Sv(n,512,.5)}}(),n=Cv(6,6,61,[196,192,184],.12,.5),r=Cv(14,14,62,[128,126,124],.4,.5),i=function(){let e=bv(256,4,5,11),t=o(12),n=new Float32Array(65536);return{map:yv(xv(256,(r,i,a)=>{let o=t();n[a]=e[a]+o*.35;let s=236+(e[a]-.5)*34+(o-.5)*12;return[s,s,s*.99]})),normal:Sv(n,256,.7)}}(),a=function(){let e=bv(256,4,4,21),t=o(22),n=Array.from({length:64},()=>t()),r=new Float32Array(65536);return{map:yv(xv(256,(t,i,a)=>{let o=Math.floor(i/32),s=i%32/32,c=(t+o%2*16)%32/32,l=Math.floor((t+o%2*16)%256/32);r[a]=Math.sin(c*Math.PI)*.7+s*.8;let u=(.72+.28*Math.sin(c*Math.PI))*(s>.93?.55:1)*(.86+n[o*8+l]*.24)*(.85+e[a]*.3);return[235*u,235*u,235*u]})),normal:Sv(r,256,1.6)}}(),s=function(){let e=e=>vv(1024,1024,t=>{let n=o(41);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=i*256,o=r*256;t.fillStyle=e===`map`?[`#f1efe8`,`#e9e6dd`,`#50555b`,`#5b4636`][i]:e===`glow`?`#000`:`#a8a8a8`,t.fillRect(a,o,256,256);let s=i===0?[[18,18,104,66],[134,18,104,66],[18,98,104,140],[134,98,104,140]]:i===1?[[18,18,104,220],[134,18,104,220]]:i===2?[[10,10,236,236]]:[[18,18,104,104],[134,18,104,104],[18,134,104,104],[134,134,104,104]];for(let[i,c,l,u]of s){if(t.save(),t.beginPath(),t.rect(a+i,o+c,l,u),t.clip(),e===`rough`){t.fillStyle=`#121212`,t.fillRect(a+i,o+c,l,u),t.restore();continue}let s=t.createLinearGradient(0,o,0,o+256);if(e===`map`?(s.addColorStop(0,`#2c3740`),s.addColorStop(1,`#151b20`)):(s.addColorStop(0,`#ffdf9e`),s.addColorStop(1,`#c98d45`)),t.fillStyle=s,t.fillRect(a,o,256,256),r===1)for(let n of[0,1])for(let r=0;r<5;r++)t.fillStyle=e===`map`?`rgba(${205-r*12},${200-r*12},${186-r*12},.8)`:`rgba(255,${205-r*12},130,.9)`,t.fillRect(n?a+256-18-(r+1)*14:a+18+r*14,o,12,256);else if(r===2){t.fillStyle=e===`map`?`#aba596`:`#a8763a`,t.fillRect(a,o,256,92),t.fillStyle=e===`map`?`#33502f`:`#4a3a1c`;for(let e=0;e<16;e++)t.beginPath(),t.ellipse(a+70+n()*60,o+196-n()*46,12,5,n()*3,0,7),t.fill()}else if(r===3){t.fillStyle=e===`map`?`rgba(214,214,206,.5)`:`rgba(255,236,190,.6)`,t.fillRect(a,o,256,256),t.fillStyle=`rgba(0,0,0,.07)`;for(let e=0;e<256;e+=9)t.fillRect(a+e,o,3,256)}else e===`glow`&&(t.fillStyle=`rgba(90,50,20,.75)`,t.fillRect(a+40,o+120,70,120),t.beginPath(),t.fillStyle=`#fff3cf`,t.arc(a+170,o+60,20,0,7),t.fill());e===`map`&&(t.fillStyle=`rgba(190,215,235,.10)`,t.beginPath(),t.moveTo(a,o+256),t.lineTo(a+110,o),t.lineTo(a+170,o),t.lineTo(a+60,o+256),t.fill()),t.restore(),e===`map`&&(t.strokeStyle=`rgba(0,0,0,.45)`,t.lineWidth=3,t.strokeRect(a+i,o+c,l,u))}}});return{map:yv(e(`map`),!0,!1),glow:yv(e(`glow`),!0,!1),rough:yv(e(`rough`),!1,!1)}}(),c=function(){let e=[`#7a3b1e`,`#a11f2a`,`#1f3b57`,`#c77a2c`,`#3d6b43`,`#2b2b30`,`#e4c7a1`,`#2a5e78`,`#355e3b`,`#5a1f3a`,`#c4451f`,`#8c2320`,`#4a3b2a`,`#d0991a`,`#1f2f3f`,`#6d3f66`],t=t=>vv(2048,1024,n=>{let r=o(51);for(let i=0;i<16;i++){let a=i%4*512,o=Math.floor(i/4)*256;n.fillStyle=t?`#000`:e[i],n.fillRect(a,o,512,256),n.fillStyle=i===6?`#5a2f1a`:`#fff6e2`,n.font=`600 ${Tv[i].length>15?38:46}px Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(Tv[i],a+256,o+33,482);let s=n.createLinearGradient(0,o+66,0,o+256);s.addColorStop(0,t?`#ffe2ab`:`#3a4247`),s.addColorStop(1,t?`#c78e4c`:`#20262a`);for(let[e,c]of[[14,186],[214,84],[312,186]])if(n.fillStyle=s,n.fillRect(a+e,o+66,c,184),c<100)n.fillStyle=t?`#402a12`:`#caa`,n.fillRect(a+e+68,o+150,6,34);else{for(let s=0;s<16;s++){let c=a+e+8+s%8*22,l=o+(s<8?172:238),u=14+r()*34;n.fillStyle=`hsl(${(i*47+s*31)%360} ${t?60:45}% ${t?45:52}%)`,i%3==0?(n.beginPath(),n.ellipse(c+8,l-7,10,7,0,0,7),n.fill()):n.fillRect(c,l-u,16,u)}n.fillStyle=t?`#4a3016`:`#7d6a52`,n.fillRect(a+e,o+172,c,4),n.fillRect(a+e,o+240,c,10),t||(n.fillStyle=`rgba(200,225,240,.13)`,n.beginPath(),n.moveTo(a+e,o+250),n.lineTo(a+e+90,o+66),n.lineTo(a+e+140,o+66),n.lineTo(a+e+50,o+250),n.fill())}}});return{map:yv(t(!1),!0,!1),glow:yv(t(!0),!0,!1)}}(),l=this.mats;l.asphalt=e({map:t.map,normalMap:t.normal,roughness:.93}),l.slab=e({map:n.map,normalMap:n.normal}),l.cobble=e({map:r.map,normalMap:r.normal}),l.kerb=e({roughness:.85}),l.mark=e({roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l.plaster=e({map:i.map,normalMap:i.normal}),l.roof=e({map:a.map,normalMap:a.normal,side:2}),l.plain=e({roughness:.75}),l.metal=e({roughness:.45,metalness:.4}),l.cloth=e({side:2,roughness:1}),l.grass=e({map:wv(),roughness:1}),l.hedge=e({map:wv(),roughness:1,color:0xb8d09a}),l.glass=e({transparent:!0,opacity:.28,roughness:.05,metalness:.2}),l.water=e({roughness:.08,metalness:.1,transparent:!0,opacity:.8});let u={map:s.map,roughnessMap:s.rough,roughness:1,metalness:.15};l.win=e(u),l.winLit=e({...u,emissiveMap:s.glow,emissive:0xffffff,emissiveIntensity:0}),l.shop=e({map:c.map,emissiveMap:c.glow,emissive:0xffffff,emissiveIntensity:0,roughness:.35}),l.sign=e({map:yv(vv(2048,1024,e=>{s4.forEach((t,n)=>{e.save(),e.translate(n%8*256,Math.floor(n/8)*256),e.beginPath(),e.rect(0,0,256,256),e.clip(),b4[t](e),e.restore()})}),!0,!1),alphaTest:.5,roughness:.4,emissive:0xffffff,emissiveIntensity:.05}),l.sign.emissiveMap=l.sign.map,l.signBack=e({map:l.sign.map,alphaTest:.5,color:0,emissive:8160135,emissiveIntensity:.3}),l.name=e({map:function(e){return yv(vv(1024,2048,t=>{e.forEach((e,n)=>{let r=n%2*512,i=Math.floor(n/2)*96;t.fillStyle=`#fff`,t.fillRect(r,i,512,96),t.fillStyle=`#163f7a`,t.fillRect(r+5,i+5,502,86),f4(t,e,r+256,i+50,54,`#fff`,600)})}),!0,!1)}([...new Set(this.net.edges.map(e=>e.def.name))]),roughness:.4}),l.lamp=e({emissive:0xffd9a0,emissiveIntensity:0}),l.lampAmber=e({emissive:0xff8a10,emissiveIntensity:1.6}),l.label=e({transparent:!0,alphaTest:.4,map:yv(vv(1024,1024,e=>{i3.forEach((t,n)=>{e.fillStyle=n===4?`#1f7a3f`:n===5?`#123f7c`:`#2b2622`,n>=4&&(e.fillRect(0,n*128,1024,128),e.fillStyle=`#fff`),e.font=`700 92px Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,512,n*128+68,980)})}),!0,!1),emissive:0xffffff,emissiveIntensity:0}),l.label.emissiveMap=l.label.map}strip(e,t,n,r,i,a,o,s=o,c=1/6,l=!1){let u=Math.max(1,Math.ceil((r-n)/4)),d=this.M;d.set(new J);let f=[],p=[];for(let e=0;e<=u;e++){let d=n+(r-n)*e/u,m=t.center.at(d,i),h=t.center.at(d,a);f.push([[m.x,o,m.z],[h.x,s,h.z]]),p.push(l?[[d*c,0],[d*c,(a-i)*c]]:[[m.x*c,m.z*c],[h.x*c,h.z*c]])}d.grid(e,f,!1,(e,t)=>p[e][t])}kerb(e,t,n,r,i){let a=Math.max(1,Math.ceil((n-t)/4)),o=[[],[]];for(let i=0;i<=a;i++){let s=e.center.at(t+(n-t)*i/a,r);o[0].push([s.x,0,s.z]),o[1].push([s.x,c3,s.z])}this.M.set(new J).color(`#a9a69e`).grid(`kerb`,o,i>0),this.M.color(`#bdbab2`),this.strip(`kerb`,e,t,n,i>0?r:r-.14,i>0?r+.14:r,.122)}mark(e,t,n,r,i=.12){this.M.color(`#e9e9e4`),this.strip(`mark`,e,t,n,r-i/2,r+i/2,.012)}dashed(e,t,n,r,i,a,o=.12){for(let s=t;s+i*.6<n;s+=i+a)this.mark(e,s,Math.min(s+i,n),r,o)}street(e){let{def:t,prof:n,center:r,hw:i}=e,a=r.length,o=this.M;o.color(t.cls===`tramstr`?`#c9c4bb`:t.cls===`wohn`||t.cls===`einbahn`?`#d2d0cc`:`#bcbbba`),t.cls===`tramstr`||t.cls===`einbahn`?this.strip(`cobble`,e,0,a,-i,i,0,0,1/3):t.cls!==`gleis`&&this.strip(`asphalt`,e,0,a,-i,i,0),n.tram&&this.tracks(e);let s=this.net.bays.filter(t=>t.edge===e);for(let n of[1,-1]){let c=e=>n*e,l=(t,r,i,a,o,s,c=s,l)=>n>0?this.strip(t,e,r,i,a,o,s,c,l):this.strip(t,e,r,i,-o,-a,c,s,l);if(t.cls===`land`||t.cls===`gleis`){o.color(`#ffffff`),l(`grass`,0,a,i,i+1.6,0,.03,1/7);continue}let u=s.filter(e=>e.side===n).map(e=>e.s),d=[],f=0;for(let e=0;e<u.length;){let t=e;for(;t+1<u.length&&u[t+1]-u[t]<7;)t++;let n=u[e]-3,r=u[t]+3;n>f&&d.push([f,n,!1]),d.push([n,r,!0]),f=r,e=t+1}f<a&&d.push([f,a,!1]);for(let[a,s,u]of d){let d=u?i+i2:i;if(u){o.color(`#c4beb4`),l(`cobble`,a,s,i,d,.004,.004,1/3),o.color(`#e9e9e4`);for(let e=a;e<=s+.1;e+=6)l(`mark`,Math.min(e,s-.06)-.05,Math.min(e,s-.06)+.05,i+.05,d-.1,.014);for(let[e,t]of[[a,1],[s,-1]]){let a=r.at(e,c(i)),s=r.at(e,c(d));o.set(new J).color(`#a9a69e`);let l=n*t>0;o.quad(`kerb`,...l?[[a.x,0,a.z],[s.x,0,s.z],[s.x,c3,s.z],[a.x,c3,a.z]]:[[s.x,0,s.z],[a.x,0,a.z],[a.x,c3,a.z],[s.x,c3,s.z]])}}this.kerb(e,a,s,c(d),n),o.color(t.use===`markt`?`#d8c7a8`:`#c9c7c2`),l(`slab`,a,s,d+.14,e.outer,c3,c3,1/3)}o.color(t.use===`stadt`||t.use===`markt`?`#c0bcb2`:`#ffffff`),l(t.use===`stadt`||t.use===`markt`?`slab`:`grass`,0,a,e.outer,e.outer+2,c3,-.06,t.use===`stadt`||t.use===`markt`?1/3:1/7)}if(t.cls===`haupt`&&this.centreLine(e),t.cls===`ring`){this.mark(e,0,a,.1),this.mark(e,0,a,-.1);for(let t of[1,-1])this.laneLine(e,t,n.laneW)}if(t.cls===`allee`)for(let t of[1,-1])this.laneLine(e,t,n.median/2+n.laneW);if(t.cls===`tramstr`&&this.dashed(e,8,a-8,0,3,6),t.cls===`land`){this.dashed(e,0,a,0,4,8);for(let t of[1,-1])this.mark(e,0,a,t*(i-.2))}if(t.works&&this.roadworks(e),t.cls===`land`&&a>200)for(let e=10;e<a;e+=40)for(let t of[1,-1]){let n=r.at(e,t*(i+.6));this.at(n),this.place(n.x,0,n.z,n.a),this.M.color(`#f4f4f0`).box(`plain`,-.06,0,-.04,.06,1,.04,`y`).color(`#151515`).box(`plain`,-.065,.72,-.045,.065,.9,.045).color(`#ff9a2a`).box(`lampAmber`,-.02,.76,-.05,.02,.86,.05)}for(let r of e.lanes)if(!r.tram){let i=r.dir===1?e.armB:e.armA,s=r.dir*(n.oneway?0:n.median/2+n.laneW*(r.idx+.5)),c=e=>r.dir===1?e:a-e,l=n.laneW/2-.08,u=(t,n,r,i)=>{o.color(`#e9e9e4`),this.strip(`mark`,e,Math.min(c(t),c(n)),Math.max(c(t),c(n)),r,i,.013)},d=r.stop+.1;if(i.ctrl===`signal`||i.ctrl===`stop`)u(d,d+.5,s-l,s+l);else if(i.ctrl===`yield`||i.ctrl===`circle`)for(let e=0;e<4;e++)u(d,d+.4,s-l+e*2*l/4+.12,s-l+(e+1)*2*l/4-.12);if(n.lanes>1&&r.out.length)for(let t of[9,34])this.laneArrow(e,r.stop-t,s,r.dir,new Set(r.out.map(e=>e.turn)));t.cls===`wohn`&&a>60&&r.dir===1&&this.number30(e,20,s,1)}for(let t of e.crossings)this.crossing(t)}centreLine(e){let t=e.center.length,n=e=>e.ctrl===`signal`?24:e.ctrl===`circle`?14:e.ctrl===`stop`||e.ctrl===`yield`?16:0,r=n(e.armA),i=n(e.armB);r&&this.mark(e,1,r,0),i&&this.mark(e,t-i,t-1,0),this.dashed(e,r+3,t-i-1,0,3,6)}laneLine(e,t,n){let r=e.center.length,i=(t===1?e.armB:e.armA).ctrl===`signal`?24:0;t===1?(this.dashed(e,2,r-i-1,n,3,6),i&&this.mark(e,r-i,r-5,n)):(this.dashed(e,i+3,r-1,-n,3,6),i&&this.mark(e,5,i,-n))}onLane(e,t,n,r,i=.013){let a=e.center.length,o=e.center.at(r===1?t:a-t,n);this.place(o.x,i,o.z,o.a+(r===1?0:Math.PI))}flat(e){let t=e.map(([e,t])=>new G(e,t));rd.isClockWise(t)&&t.reverse();for(let[e,n,r]of rd.triangulateShape(t,[]))this.M.tri(`mark`,[t[e].x,0,t[e].y],[t[r].x,0,t[r].y],[t[n].x,0,t[n].y])}laneArrow(e,t,n,r,i){if(!(t<10)){this.onLane(e,t,n,r),this.M.color(`#e9e9e4`),this.flat([[-.08,-2.5],[.08,-2.5],[.08,i.has(`straight`)?1.2:.6],[-.08,i.has(`straight`)?1.2:.6]]),i.has(`straight`)&&this.flat([[-.3,1.2],[.3,1.2],[0,2.6]]);for(let[e,t]of[[`left`,1],[`right`,-1]])i.has(e)&&(this.flat([[.08*t,0],[.62*t,.75],[.62*t,1],[.08*t,.45]]),this.flat([[.6*t,.35],[.6*t,1.45],[1.15*t,.9]]))}}number30(e,t,n,r){this.onLane(e,t,n,r),this.M.color(`#dededa`);let i=(e,t,n,r)=>this.flat([[e,t],[n,t],[n,r],[e,r]]);for(let[e,t]of[[.55,!0],[-.55,!1]]){let n=e+.35,r=e-.35;i(r,1.15,n,1.4),i(r,-1.4,n,-1.15),i(r,-1.4,r+.16,1.4),t?i(r,-.13,n,.13):i(n-.16,-1.4,n,1.4)}}crossing(e){let t=e.edge,n=t.hw;if(e.kind===`zebra`){this.M.color(`#eeeeea`);for(let r=-n+.25;r<n-.2;r+=1)this.strip(`mark`,t,e.s-2,e.s+2,r,Math.min(r+.5,n),.013)}else for(let r of[-1.7,1.7])for(let i=-n;i<n;i+=.7)this.strip(`mark`,t,e.s+r-.06,e.s+r+.06,i,Math.min(i+.45,n),.013)}tracks(e){let{def:t,prof:n,center:r}=e,i=r.length,a=this.M,o=t.cls!==`tramstr`;if(o){let t=n.median/2-.15;a.color(`#e4f0d8`),this.strip(`grass`,e,0,i,-t,t,.06,.06,1/7);for(let n of[1,-1]){let o=[[],[]],s=Math.ceil(i/4);for(let e=0;e<=s;e++){let a=r.at(i*e/s,n*(t+.12));o[0].push([a.x,0,a.z]),o[1].push([a.x,.1,a.z])}a.set(new J).color(`#a9a69e`).grid(`kerb`,o,n>0),this.strip(`kerb`,e,0,i,n>0?t-.06:-t-.12,n>0?t+.12:-t+.06,.1)}}for(let t of[1.65,-1.65])for(let n of[-.72,.72])a.color(`#5b5450`),o||this.strip(`kerb`,e,0,i,t+n-.09,t+n+.09,.006),a.color(`#b8b4ae`),this.strip(`metal`,e,0,i,t+n-.035,t+n+.035,o?.13:.011);for(let t=12;t<i;t+=32)for(let n of o?[0]:[1,-1]){let i=r.at(t,n*(e.outer-.6));this.at(i),this.place(i.x,0,i.z,i.a+Math.PI/2),a.color(`#5d666b`).cyl(`plain`,.1,0,7,8,.07),o?a.box(`plain`,-.03,6.2,-2.4,.03,6.28,2.4):a.box(`plain`,-.012,6.6,n>0?-e.outer:0,.012,6.62,n>0?0:e.outer),this.discs.push({x:i.x,z:i.z,r:.12})}a.color(`#333333`);for(let e of[1.65,-1.65]){let t=[];for(let n=0;n<=i;n+=8){let i=r.at(n,e);t.push([i.x,5.9,i.z])}this.at(r.at(i/2)),a.set(new J).tube(`plain`,t,.012,3)}if(t.tramstop){let s=t.tramstop*i;for(let t of[1,-1]){let i=o?t*(n.median/2-.35):t*(e.outer-1.2),c=r.at(s-t*0,i);this.at(c),o?(a.color(`#bdb9b0`),this.strip(`slab`,e,s-15,s+15,t>0?3:-3.5,t>0?3.5:-3,.2,.2,1/3)):(this.place(c.x,c3,c.z,c.a+(t>0?-Math.PI/2:Math.PI/2)),a3(a,`shelter`,6),this.boxes.push({x:c.x,z:c.z,a:c.a,hl:3.1,hw:.3})),this.sign(`haltestelle`,r.at(s+t*11,t*(e.hw+.7)),c.a+(t>0?Math.PI:0),2.6)}}if(t.cls===`gleis`){let t=e.a.def.kind===`end`?6:i-6,n=r.at(t);this.at(n),this.place(n.x,0,n.z,n.a+(t<i/2?0:Math.PI)),a.color(`#a9a194`).box(`plaster`,-6,0,-14,-3.7,6.8,0).box(`plaster`,3.7,0,-14,6,6.8,0).box(`plaster`,-6,5.6,-14,6,7.4,0).color(`#0a0b0c`).quad(`plain`,[-3.7,0,-9],[3.7,0,-9],[3.7,5.6,-9],[-3.7,5.6,-9]),a.color(`#ffffff`).quad(`grass`,[-20,0,-14.5],[20,0,-14.5],[12,9,-30],[-12,9,-30]).quad(`grass`,[-20,0,-1],[-6,7.2,-1],[-6,7.2,-14],[-20,0,-14.5]).quad(`grass`,[6,7.2,-1],[20,0,-1],[20,0,-14.5],[6,7.2,-14]),this.boxes.push({x:n.x,z:n.z,a:n.a+Math.PI/2,hl:14,hw:1})}}roadworks(e){let t=e.center.length/2,n=e.prof.laneW/2,r=this.M;r.color(`#6b5642`),this.strip(`grass`,e,t-9,t+9,.5,e.hw-.2,.02);let i=(t,n,i,a=0)=>{let o=e.center.at(t,n);this.place(o.x,0,o.z,o.a+Math.PI+a),a3(r,i),i===`barrier`?this.boxes.push({x:o.x,z:o.z,a:o.a+Math.PI/2,hl:1,hw:.2}):i===`cone`&&this.discs.push({x:o.x,z:o.z,r:.2,soft:!0})};i(t-12.5,n,`barrier`),i(t+12.5,n,`barrier`,Math.PI);for(let e=-10;e<=10;e+=4)i(t+e,.35,`cone`);i(t+2,n,`excavator`,Math.PI/2-.2);let a=e.center.at(t+1,n);this.boxes.push({x:a.x,z:a.z,a:a.a,hl:4,hw:1.2}),this.sign(`baustelle`,e.center.at(t-62,e.hw+.7),e.center.at(t-62).a+Math.PI),this.sign(`gegenverkehrVorrang`,e.center.at(t-34,e.hw+.7),e.center.at(t-34).a+Math.PI),this.sign(`baustelle`,e.center.at(t+62,-e.hw-.7),e.center.at(t+62).a),this.sign(`vorrang`,e.center.at(t+34,-e.hw-.7),e.center.at(t+34).a)}junction(e){if(e.arms.length<2)return;let t=this.M.set(new J),n=[];for(let r=0;r<e.arms.length;r++){let i=e.arms[r],a=e.arms[(r+1)%e.arms.length],o=i.edge,s=i.end===0?0:o.center.length,c=i.end===0?1:-1,l=o.center.at(s,-c*o.hw);n.push(l);let u=this.net.corner(e,i,a,i.edge.hw,a.edge.hw,6);n.push(...u);let d=e=>e.def.cls===`land`||e.def.cls===`gleis`,f=this.net.corner(e,i,a,i.edge.outer,a.edge.outer,1.2),p=this.net.corner(e,i,a,i.edge.outer+2,a.edge.outer+2,.6),m=(e,t)=>e.map(e=>[e.x,t,e.z]),h=(e,t)=>(n,r)=>[e[n][r].x*t,e[n][r].z*t],g=d(i.edge)&&d(a.edge);t.set(new J).color(`#a9a69e`),g||t.grid(`kerb`,[m(u,0),m(u,c3)],!0),t.color(g?`#ffffff`:`#c9c7c2`).grid(g?`grass`:`slab`,[m(u,g?0:c3),m(f,g?.03:c3)],!1,h([u,f],g?1/7:1/3)),t.color(`#ffffff`).grid(`grass`,[m(f,g?.03:c3),m(p,-.06)],!1,h([f,p],1/7))}let r=e.arms.every(e=>e.edge.def.cls===`tramstr`||e.edge.def.cls===`einbahn`);t.color(e.arms.some(e=>e.edge.prof.limit>30)?`#bcbbba`:`#d2d0cc`);let i=n.map(e=>new G(e.x,e.z));rd.isClockWise(i)&&i.reverse();let a=1/6;for(let[e,n,o]of rd.triangulateShape(i,[]))t.tri(r?`cobble`:`asphalt`,[i[e].x,0,i[e].y],[i[o].x,0,i[o].y],[i[n].x,0,i[n].y],[[i[e].x*a,i[e].y*a],[i[o].x*a,i[o].y*a],[i[n].x*a,i[n].y*a]]);if(e.def.kind===`plain`){for(let n of e.conns)if(n.from.idx===0&&n.armIn===e.arms[0]){let e=n.from.edge.prof.laneW/2;for(let r=0;r<n.path.length;r+=1){let i=n.path.at(r,-e-.06),a=n.path.at(r,-e+.06),o=n.path.at(r+1,-e+.06),s=n.path.at(r+1,-e-.06);t.color(`#e9e9e4`).quad(`mark`,[i.x,.012,i.z],[a.x,.012,a.z],[o.x,.012,o.z],[s.x,.012,s.z])}}}for(let n of e.conns)if(n.tram)for(let e of[-.72,.72])for(let r=0;r<n.path.length-.01;r+=3){let i=Math.min(r+3,n.path.length),a=n.path.at(r,e-.04),o=n.path.at(r,e+.04),s=n.path.at(i,e+.04),c=n.path.at(i,e-.04);t.color(`#8d8984`).quad(`metal`,[a.x,.012,a.z],[o.x,.012,o.z],[s.x,.012,s.z],[c.x,.012,c.z])}if(e.def.kind===`roundabout`){if(t.set(new J().makeTranslation(e.x,0,e.z)),t.color(`#b9b1a4`).lathe(`cobble`,[[9.4,.015],[8,.05]],40),t.color(`#a9a69e`).lathe(`kerb`,[[8,0],[8,.2],[7.75,.2]],40),t.color(`#ffffff`).lathe(`grass`,[[7.75,.2],[4,.75],[.001,1]],32),e.id===`D3`)t.translate(0,.55,0),a3(t,`fountain`);else{t.color(`#d9cdb2`).cyl(`plain`,.7,.8,1.6,8,.6).color(`#5b6f7c`).lathe(`metal`,[[.5,1.6],[1.1,2.6],[.8,3.6],[.2,4.2],[.001,5.6]],6);for(let e=0;e<26;e++){let n=e*.2417;t.color([`#d4364a`,`#e8b13a`,`#c65fa8`,`#f3f0e6`][e%4]).box(`plain`,Math.cos(n)*5-.35,.5,Math.sin(n)*5-.35,Math.cos(n)*5+.35,.95,Math.sin(n)*5+.35,`y`)}}this.discs.push({x:e.x,z:e.z,r:7.6});for(let t of e.arms){let n=+t.a,r=e.x+Math.cos(n)*7.2,i=e.z+Math.sin(n)*7.2;this.sign(`kreisel`,{x:r,z:i},n,1.2)}}}sign(e,t,n,r=2.2,i=!0){let[a,o]=c4[e]??[.66,.66];this.at(t),this.place(t.x,0,t.z,n);let s=this.M;i&&(s.color(`#8f979b`).cyl(`plain`,.035,0,r+o,6,.035,!1),this.discs.push({x:t.x,z:t.z,r:.1})),s.color(`#ffffff`).quad(`sign`,[-a/2,r,.05],[a/2,r,.05],[a/2,r+o,.05],[-a/2,r+o,.05],S4(e));let[c,l,u,d]=S4(e);s.color(`#ffffff`).quad(`signBack`,[a/2,r,.04],[-a/2,r,.04],[-a/2,r+o,.04],[a/2,r+o,.04],[u,l,c,d])}signs(){for(let e of this.net.edges){let t=e.center.length;for(let n of[1,-1]){if(e.def.cls===`gleis`){if((n===1?e.b:e.a).def.kind===`end`){let r=e.center.at(n===1?5:t-5,n*3.9);this.sign(`einfahrtVerboten`,r,e.center.at(5).a+(n===1?Math.PI:0))}continue}let r=(r,i=.55)=>e.center.at(n===1?r:t-r,n*(e.hw+i)),i=r=>e.center.at(n===1?r:t-r).a+(n===1?Math.PI:0),a=n===1?e.armA:e.armB,o=n===1?e.armB:e.armA;if(e.prof.oneway&&(n===1?(this.sign(`einbahn`,r(3),i(3)+.5,2.3),this.sign(`t30`,r(12),i(12))):(this.sign(`einfahrtVerboten`,r(2.5),i(2.5)),this.sign(`einfahrtVerboten`,e.center.at(t-2.5,e.hw+.55),i(2.5))),n===-1))continue;let s=t-(o.ctrl===`signal`?13:4);o.ctrl===`stop`?this.sign(`stop`,r(t-2),i(t-2)):o.ctrl===`yield`?this.sign(`vorfahrtGewaehren`,r(t-2),i(t-2)):o.ctrl===`main`?this.sign(`vorfahrtstrasse`,r(s),i(s)):o.ctrl===`circle`?(this.sign(`vorfahrtGewaehren`,r(t-2.5),i(t-2.5),2.75),this.sign(`kreisel`,r(t-2.5),i(t-2.5),2.05,!1)):o.node.def.kind===`rvl`&&t>60&&(e.i+ +(n>0))%3==0&&this.sign(`rvl`,r(t-26),i(t-26));let c=e.def.cls===`wohn`,l=a.node.arms.filter(e=>e!==a).map(e=>e.edge);c&&l.some(e=>e.def.cls!==`wohn`)&&this.sign(`zone30`,r(9),i(9),2.1),!c&&e.limit===50&&l.some(e=>e.def.cls===`wohn`)&&a.ctrl!==`main`&&this.sign(`t50`,r(9),i(9)),e.def.cls===`ring`&&this.sign(`t70`,r(10),i(10)),e.def.cls===`tramstr`&&this.sign(`t30`,r(10),i(10),2.2),e.def.cls===`haupt`&&l.some(e=>e.def.cls===`ring`)&&this.sign(`t50`,r(10),i(10)),e.def.cls===`land`&&(e.limit===100?(this.sign(`ortEnde`,r(4,1.4),i(4),1.6),this.sign(`t100`,r(18,1),i(18)),this.sign(`kurve`,r(t*.28,1),i(t*.28))):a.node.def.kind===`plain`&&this.sign(`ort`,r(5,1.4),i(5),1.6),e.limit===100&&this.sign(`t70`,r(t-60,1),i(t-60))),e.def.school&&(this.sign(`kinder`,r(26),i(26)),this.sign(`kinder`,r(t*.8),i(t*.8))),e.def.park&&e.def.park[n===1?0:1]&&this.sign(`parken`,r(13.4,.5),i(13.4)+.3,2.3);for(let a of e.crossings)if(a.kind===`zebra`){let e=(n===1?a.s:t-a.s)-2.6;this.sign(`zebra`,r(e),i(e),2.25)}}}for(let e of this.net.nodes)if(!(e.arms.length<3))for(let t of e.def.kind===`signal`?[0,2]:[0]){let n=e.arms[t%e.arms.length],r=e.arms[(t+1)%e.arms.length];if(!r||n.edge.def.cls===`gleis`||r.edge.def.cls===`gleis`)continue;let i=this.net.corner(e,n,r,n.edge.outer-.5,r.edge.outer-.5,1),a=i[Math.floor(i.length/2)];this.at(a),this.M.set(new J().makeTranslation(a.x,0,a.z)).color(`#8f979b`).cyl(`plain`,.035,0,3.1,6,.035,!1),this.discs.push({x:a.x,z:a.z,r:.1});for(let[e,t]of[n,r].entries())for(let n of[0,Math.PI]){this.place(a.x,0,a.z,t.a+Math.PI/2+n);let r=2.75-e*.28;this.M.color(`#ffffff`).quad(`name`,[-.625,r,.045],[.625,r,.045],[.625,r+.235,.045],[-.625,r+.235,.045],w4(this.streetNames.indexOf(t.edge.def.name)))}}}signalHeads(){let e=this.M,t=(t,n,r,i,a)=>{this.lensOf.push(i),this.lensPos.push(e.m.clone().multiply(new J().makeTranslation(t,n,r)).multiply(new J().makeScale(a,a,1)))},n=(n,r,i)=>{e.color(`#15181a`).box(`plain`,n-.17,r-.5,-.12,n+.17,r+.5,.1),e.color(`#0c0e0f`).box(`plain`,n-.3,r-.62,-.03,n+.3,r+.62,0);for(let[a,o]of[`red`,`yellow`,`green`].entries()){let s=r+.31-a*.31;t(n,s,.115,{arm:i,col:o},.115),e.color(`#0c0e0f`),e.push().translate(n,s,.1).rotX(Math.PI/2).lathe(`plain`,[[.135,0],[.14,.16]],10,Math.PI/2,Math.PI*1.5).pop()}};for(let r of this.net.nodes)for(let i of r.arms){if(i.ctrl!==`signal`)continue;let a=i.edge,o=a.center.length,s=i.end===1?1:-1,c=e=>i.end===1?o-e:e,l=a.center.at(c(0)).a+(i.end===1?Math.PI:0);if(a.lanes.some(e=>!e.tram&&e.to===r)){let t=a.center.at(c(.5),s*(a.hw+.55));this.at(t),this.place(t.x,0,t.z,l),e.color(`#5d666b`).cyl(`plain`,.07,0,a.prof.lanes>1?5.9:3.4,8,.06),n(0,2.75,i),this.discs.push({x:t.x,z:t.z,r:.12});let r=a.prof.lanes>1?4.4:0;if(r&&(e.color(`#5d666b`).box(`plain`,-r-.1,5.72,-.04,0,5.8,.04),n(-r,5.3,i)),a.prof.median>0){let t=a.center.at(c(.5),s*2.95);this.place(t.x,0,t.z,l),e.color(`#5d666b`).cyl(`plain`,.06,0,3.4,8),n(0,2.75,i)}}if(i.crossing)for(let n of[1,-1]){let r=a.center.at(i.crossing.s-1.95*(i.end===1?-1:1)*-1,n*(a.hw+.5));this.at(r),this.place(r.x,0,r.z,a.center.at(i.crossing.s).a-n*Math.PI/2),e.color(`#5d666b`).cyl(`plain`,.05,0,2.6,8),e.color(`#15181a`).box(`plain`,-.15,2,0,.15,2.65,.14),t(0,2.48,.15,{crossing:i.crossing,col:`red`},.1),t(0,2.17,.15,{crossing:i.crossing,col:`green`},.1),e.color(`#e8b400`).box(`plain`,-.08,1,.05,.08,1.2,.14)}}this.lenses=new ac(new il(1,16),new rs({toneMapped:!1}),this.lensPos.length),this.lensPos.forEach((e,t)=>this.lenses.setMatrixAt(t,e)),this.lenses.frustumCulled=!1}static ON={red:new Y(1.6,.08,.05),yellow:new Y(1.7,.85,.05),green:new Y(.05,1.5,.65)};static OFF={red:new Y(.07,.012,.01),yellow:new Y(.07,.045,.008),green:new Y(.008,.055,.03)};updateSignals(t){for(let n=0;n<this.lensOf.length;n++){let r=this.lensOf[n],i;if(r.arm){let e=t.state(r.arm);i=r.col===`red`?e===`red`||e===`redyellow`:r.col===`yellow`?e===`yellow`||e===`redyellow`:e===`green`}else i=t.walk(r.crossing)===(r.col===`green`);this.lenses.setColorAt(n,i?e.ON[r.col]:e.OFF[r.col])}this.lenses.instanceColor.needsUpdate=!0}free(e,t,n,r,i,a,o=0){let s=Math.cos(n),c=Math.sin(n),l=[];for(let n of[-1,-.33,.33,1])for(let a of[-1,0,1])l.push({x:e+s*r*n-c*i*a,z:t+c*r*n+s*i*a});for(let n of this.net.edges)if(!(Math.hypot(n.center.at(n.center.length/2).x-e,n.center.at(n.center.length/2).z-t)>n.full.length/2+70)){for(let e of l)if(n.full.project(e.x,e.z).d<n.outer+(n===a?.12:n.def.cls===`gleis`?3:.8)-o)return!1}for(let e of this.net.nodes)if(e.def.kind===`roundabout`){for(let t of l)if(Math.hypot(e.x-t.x,e.z-t.z)<20.5)return!1}for(let a of this.boxes)if(!(Math.hypot(a.x-e,a.z-t)>r+i+a.hl+a.hw)&&u3({x:e,z:t,a:n,hl:r-.25,hw:i-.25},a))return!1;return!0}houses(){let e=this.M,t=this.boxes.splice(0);for(let[n,r,i,a,o,s]of[[`kirche`,`D3`,`D4`,.72,1,4],[`rathaus`,`C3`,`C4`,.42,1,13],[`bahnhof`,`C6`,`D6`,.45,-1,5],[`schule`,`B3`,`B4`,.5,-1,9],[`krankenhaus`,`A5`,`B5`,.5,-1,8],[`supermarkt`,`E3`,`E4`,.5,1,14],[`fahrschule`,`B2`,`M2`,.5,1,1]]){let c=this.net.edges.find(e=>e.def.a===r&&e.def.b===i),[l,u]=n3[n],d=c.center.length*a,f=o*(c.outer+s),p=c.center.at(d,f),m=p.a-o*Math.PI/2;this.at(p),this.place(p.x,0,p.z,m),r3(e,n);let h=c.center.at(d,o*(c.outer+s+u/2));if(this.boxes.push({x:h.x,z:h.z,a:h.a,hl:l/2,hw:u/2}),this.landmarks.set(n,c.center.at(d)),s>3){e.color(n===`rathaus`?`#d8c7a8`:n===`supermarkt`?`#9a9a9a`:`#c9c7c2`);let r=l/2+2,i=o>0?[c.outer,c.outer+s+1]:[-c.outer-s-1,-c.outer];if(this.strip(n===`supermarkt`?`asphalt`:`slab`,c,d-r,d+r,i[0],i[1],.13,.13,1/3),n===`rathaus`){let t=c.center.at(d+12,o*(c.outer+6));this.place(t.x,c3,t.z,m),a3(e,`fountain`),this.discs.push({x:t.x,z:t.z,r:4});for(let t of[-8,-3]){let n=c.center.at(d+t,o*(c.outer+6));this.place(n.x,c3,n.z,m),a3(e,`bench`)}}let a=c.center.at(d,o*(c.outer+s/2));this.boxes.push({x:a.x,z:a.z,a:a.a,hl:l/2+2,hw:s/2}),t.push()}}this.boxes.filter((e,t)=>t<0);for(let t of this.net.edges){let n=t.def.use??`wohnen`;if(n===`feld`)continue;let r=o(1e3+t.i*17);for(let i of[1,-1]){[`A`,`E`].includes(t.def.a[0])&&(t.def.a[0],t.def.b[0]);let a=n===`villen`?5:n===`wohnen`?t.i%2?2.5:.4:n===`gewerbe`?6:.4,o=-30;for(;o<t.center.length+30;){let s,c,l,u,d=!1,f=r();n===`villen`?(s=`villa`,c=10+r()*3,l=9,u=2):n===`gewerbe`?(s=f<.5?`buero`:f<.8?`halle`:`modern`,c=20+r()*12,l=15,u=s===`halle`?1:3+Math.floor(r()*3)):n===`markt`?(s=f<.45?`fachwerk`:`altbau`,c=9+r()*5,l=11,u=3+Math.floor(r()*1.6),d=!0):n===`stadt`?(s=f<.38?`gruenderzeit`:f<.72?`altbau`:f<.88?`modern`:`nachkrieg`,c=12+r()*8,l=12,u=4+Math.floor(r()*1.8),d=r()<.55):(s=f<.4?`nachkrieg`:f<.6?`altbau`:f<.8?`villa`:`modern`,c=11+r()*6,l=10,u=s===`villa`?2:3);let p=t.center.at(o+c/2,i*(t.outer+a+l/2)),m=t.center.at(o,i*(t.outer+a)),h=t.center.at(o+c,i*(t.outer+a)),g=Math.atan2(h.z-m.z,h.x-m.x);if(!this.free(p.x,p.z,g,c/2,l/2,t,0)){o+=1.5;continue}let _=n===`villen`||n===`wohnen`&&s===`villa`||n===`gewerbe`;if(this.at(p),t.center.at(o+c/2,i*(t.outer+a)),this.place((m.x+h.x)/2,0,(m.z+h.z)/2,g-i*Math.PI/2),e.translate(0,.06999999999999999,0),e3(e,{width:c,depth:l,floors:u,style:s,shop:d,seed:Math.floor(r()*1e9),openLeft:!0,openRight:!0}),e.color(`#8f8a80`).box(`plain`,-c/2,-.3,-l,c/2,.02,.02,`yY`),this.boxes.push({x:p.x,z:p.z,a:g,hl:c/2,hw:l/2}),a>2&&n!==`gewerbe`){let n=t.center.at(o+c/2-1.4,i*(t.outer+.45));this.place(n.x,0,n.z,n.a-i*Math.PI/2),a3(e,`hedge`,c-3)}o+=c+(_?4+r()*4:r()<.06?4:.02)}}}this.boxes.push(...t)}greenery(){let e=o(9),t=this.M,n=[];for(let r of this.net.edges){if(r.def.cls===`gleis`)continue;let i=r.center.length,a=(e,t)=>r.crossings.some(n=>Math.abs(n.s-e)<t);if(r.def.cls===`land`){for(let t=14;t<i;t+=13)for(let i of[1,-1])if(e()<.75){let a=r.center.at(t+e()*4,i*(r.hw+3.6+e()));n.push({...a,k:1,s:.95+e()*.4,y:-.05}),this.discs.push({x:a.x,z:a.z,r:.35})}if(r.def.practice)for(let t=0;t<260;t++){let t=e()<.5?1:-1,a=r.center.at(e()*i,t*(r.hw+14+e()*90));n.push({...a,k:Math.floor(e()*3),s:.7+e()*.8,y:-.05})}continue}let o=r.def.use===`markt`||r.def.cls===`einbahn`,s=r.hw>6,c=o?22:30;for(let l of[1,-1]){let u=this.net.bays.some(e=>e.edge===r&&e.side===l),d=r.hw+(u?i2:0)+.55;for(let e=l>0?9:9+(s?0:c/2);e<i-6;e+=c){if(a(e,3))continue;let n=r.center.at(e,l*d);this.at(n),this.place(n.x,c3,n.z,n.a-l*Math.PI/2);let i=new K(...o3(t,o)).applyMatrix4(t.m);this.lamps.push(i),this.discs.push({x:n.x,z:n.z,r:.13})}if(r.def.trees)for(let o=15;o<i-12;o+=10){let u=(o-(l>0?9:9+(s?0:c/2)))%c;if(a(o,5)||Math.min(u,c-u)<2.6||o>i-26)continue;let f=r.center.at(o,l*(d+.35));n.push({...f,k:r.def.cls===`allee`?0:r.i%3,s:.8+e()*.3,y:c3}),this.discs.push({x:f.x,z:f.z,r:.22}),this.at(f),this.place(f.x,.126,f.z,f.a),t.color(`#6d5a45`).quad(`grass`,[-.7,0,.7],[.7,0,.7],[.7,0,-.7],[-.7,0,-.7])}if(r.def.use===`stadt`||r.def.use===`markt`)for(let n=20;n<i-16;n+=17+e()*12){if(a(n,4))continue;let i=[`bench`,`bin`,`planter`,`bikerack`,`postbox`,`litfass`,`planter`,`charger`][Math.floor(e()*8)],o=r.center.at(n+4,l*(d+.2));this.discs.some(e=>Math.hypot(e.x-o.x,e.z-o.z)<2)||(this.at(o),this.place(o.x,c3,o.z,o.a+(i===`bench`?l*Math.PI/2:-(l*Math.PI)/2)),a3(t,i),this.discs.push({x:o.x,z:o.z,r:i===`litfass`?.8:.4}))}}}for(let t=0;t<1500;t++){let t=-700+e()*1400,r=-520+e()*1200,i=t>-440&&t<440&&r>-320&&r<290;!i&&e()<.35||i&&e()<.45||this.net.edges.some(e=>e.full.project(t,r).d<e.outer+4)||this.boxes.some(e=>Math.hypot(e.x-t,e.z-r)<Math.hypot(e.hl,e.hw)*.8+2.5)||(n.push({x:t,z:r,k:Math.floor(e()*3),s:.7+e()*.7,y:-.05}),i&&this.discs.push({x:t,z:r,r:.3}))}let r=[[112,142,58],[92,128,56],[138,152,74]],i=new vd({color:6114364,roughness:1});r.forEach((e,t)=>{let r=n.filter(e=>e.k===t),a=function(e,t){let n=o(e);return yv(vv(256,256,e=>{e.clearRect(0,0,256,256);for(let r=0;r<330;r++){let i=n()*6.28,a=Math.sqrt(n())*108,o=128+Math.cos(i)*a,s=128+Math.sin(i)*a,c=7+n()*9,l=.62+n()*.5-(r<130?.22:0);e.save(),e.translate(o,s),e.rotate(n()*6.28),e.fillStyle=`rgb(${t[0]*l},${t[1]*l},${t[2]*l})`,e.beginPath(),e.moveTo(0,-c),e.quadraticCurveTo(c*.8,-c*.2,0,c),e.quadraticCurveTo(-c*.8,-c*.2,0,-c),e.fill(),e.restore()}}),!0,!1)}(t+1,e),s=function(e){let t=o(70+e),n=new av;n.color(`#ffffff`);let r=[3.2,3,2.6][e],i=[2.7,2.4,1.9][e],a=[6.2,5.4,6][e];n.lathe(`t`,[[.24,0],[.17,.5],[.13,r],[.05,r+2.5]],7);for(let e=0;e<5;e++){let i=e*1.26+t();n.tube(`t`,[[0,r-.3,0],[Math.cos(i)*.7,r+.8,Math.sin(i)*.7],[Math.cos(i)*1.6,r+1.9,Math.sin(i)*1.6]],.05,4)}let s=r+a*.42,c=[],l=[],u=[],d=[];for(let e=0;e<46;e++){let n=1-2*(e+.5)/46,r=e*2.39996,o=Math.sqrt(1-n*n),f=.62+t()*.3,p=new K(Math.cos(r)*o*i*f,s+n*a*.5*f,Math.sin(r)*o*i*f),m=1.15+t()*.55,h=new J().makeRotationFromEuler(new yr((t()-.5)*1.6,t()*6.28,(t()-.5)*1.6)),g=new K(1,0,0).applyMatrix4(h).multiplyScalar(m),_=new K(0,1,0).applyMatrix4(h).multiplyScalar(m),v=c.length/3;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=p.clone().addScaledVector(g,e).addScaledVector(_,t);c.push(n.x,n.y,n.z);let r=n.clone().sub(new K(0,s-.6,0)).normalize();l.push(r.x,r.y+.25,r.z),u.push((e+1)/2,(t+1)/2)}d.push(v,v+1,v+2,v,v+2,v+3)}let f=new yo;return f.setAttribute(`position`,new io(c,3)),f.setAttribute(`normal`,new io(l,3)),f.setAttribute(`uv`,new io(u,2)),f.setIndex(d),{trunk:n.geometry(`t`),crown:f}}(t),c=new vd({map:a,alphaTest:.42,side:2,roughness:.95}),l=new Map;for(let e of r){let t=`${Math.floor(e.x/260)},${Math.floor(e.z/260)}`,n=l.get(t);n?n.push(e):l.set(t,[e])}for(let e of l.values())for(let[t,n]of[[s.trunk,i],[s.crown,c]]){let r=new ac(t,n,e.length);e.forEach((e,t)=>r.setMatrixAt(t,new J().makeRotationY(e.x*7+e.z).scale(new K(e.s,e.s,e.s)).setPosition(e.x,e.y,e.z))),r.castShadow=!0,r.receiveShadow=!0,r.computeBoundingSphere(),this.group.add(r)}})}ground(){let e=this.M.set(new J);e.color(`#ffffff`);for(let t=-2e3;t<2e3;t+=200)for(let n=-1800;n<1200;n+=200){if(n>=-1e3&&(t<-1200||t>=1200))continue;e.prefix=`ground|`;let r=t<-480||t>460||n<-400||n>380;e.color(r?[`#f2e2a0`,`#e0eec4`,`#ffffff`,`#d9cf9a`][Math.abs(t/200*3+n/200)%4|0]:`#ffffff`);let i=1/7;e.quad(`grass`,[t,-.07,n+200],[t+200,-.07,n+200],[t+200,-.07,n],[t,-.07,n],[t*i,(n+200)*i,(t+200)*i,n*i])}}finish(){let e=new Set([`mark`,`asphalt`,`slab`,`cobble`,`kerb`,`grass`,`win`,`winLit`,`shop`,`lamp`,`label`,`glass`,`water`]);for(let[t,n]of this.M.geometries()){let r=t.slice(t.indexOf(`|`)+1),i=new xs(n,this.mats[r]);if(!this.mats[r])throw Error(`no material `+r);i.castShadow=!e.has(r),i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.name=r,this.group.add(i)}this.M=new av,this.group.add(this.lenses);let t=new av;t.color(`#ffffff`);for(let e of this.lamps)t.quad(`p`,[e.x-9,.17,e.z+9],[e.x+9,.17,e.z+9],[e.x+9,.17,e.z-9],[e.x-9,.17,e.z-9]);let n=yv(vv(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,214,150,1)`),t.addColorStop(.35,`rgba(255,196,120,.45)`),t.addColorStop(1,`rgba(255,180,90,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}),!0,!1);this.pools=new xs(t.geometry(`p`),new rs({map:n,transparent:!0,blending:2,depthWrite:!1,opacity:.4,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.pools.visible=!1,this.pools.renderOrder=2,this.group.add(this.pools);let r=(e,t,n)=>{for(let r=Math.floor((t.x-n)/16);r<=Math.floor((t.x+n)/16);r++)for(let i=Math.floor((t.z-n)/16);i<=Math.floor((t.z+n)/16);i++){let n=r*4096+i,a=e.get(n);a?a.push(t):e.set(n,[t])}};for(let e of this.boxes)r(this.boxGrid,e,Math.hypot(e.hl,e.hw));for(let e of this.discs)r(this.discGrid,e,e.r)}near(e,t){let n=Math.floor(e/16)*4096+Math.floor(t/16),r=new Set,i=new Set;for(let e of[0,1,-1,4096,-4096,4097,-4097,4095,-4095])this.discGrid.get(n+e)?.forEach(e=>r.add(e)),this.boxGrid.get(n+e)?.forEach(e=>i.add(e));return{boxes:[...i],discs:[...r]}}setLight(e,t){let n=this.mats,r=X((e-.3)/.4,0,1);n.winLit.emissiveIntensity=r*.85,n.shop.emissiveIntensity=r*.9,n.lamp.emissiveIntensity=r*6,n.label.emissiveIntensity=r*.35,n.sign.emissiveIntensity=.05+r*.12,n.signBack.emissiveIntensity=.3-.27*e,this.pools.visible=r>0,this.pools.material.opacity=r*.75;for(let[e,r]of[[`asphalt`,.93],[`cobble`,.9],[`slab`,.9],[`mark`,.7]])n[e].roughness=r-t*(e===`asphalt`?.68:.5),n[e].color.setScalar(1-t*(e===`mark`?.15:.42)),n[e].normalScale?.setScalar(1-t*.6),n[e].envMapIntensity=1+t}};function u3(e,t){let n=e=>{let t=Math.cos(e.a),n=Math.sin(e.a);return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([r,i])=>[e.x+t*e.hl*r-n*e.hw*i,e.z+n*e.hl*r+t*e.hw*i])},r=n(e),i=n(t);for(let n of[e.a,e.a+Math.PI/2,t.a,t.a+Math.PI/2]){let e=Math.cos(n),t=Math.sin(n),a=1/0,o=-1/0,s=1/0,c=-1/0;for(let[n,i]of r){let r=n*e+i*t;a=Math.min(a,r),o=Math.max(o,r)}for(let[n,r]of i){let i=n*e+r*t;s=Math.min(s,i),c=Math.max(c,i)}if(o<s||c<a)return!1}return!0}var d3=2500,f3=(e,t)=>t.clutch>.9,p3=(e,t)=>t.clutch<.6,m3=e=>Math.abs(e.v)*3.6,h3=(e,t)=>{let n=[``,`ersten`,`zweiten`,`dritten`][e],r=e>t;return[{id:`tritt${t}${e}`,key:`Umschalt links`,text:r?`W loslassen, Kupplung treten`:`Kupplung treten`,sub:`Halten! Erst drücken, dann schalten. ${r?`Das Auto rollt solange von allein weiter.`:`Der zweite Gang zieht bei wenig Tempo besser.`}`,say:r&&e===2?`k_hoch`:r?void 0:`k_runter`,done:(t,n)=>n.clutch>.9||t.gear===e},{id:`gang${t}${e}`,key:String(e),text:`Jetzt in den ${n} Gang`,sub:`Umschalt links dabei weiter gedrückt halten.`,done:t=>t.gear===e,back:`tritt${t}${e}`,lost:p3},{id:`los${t}${e}`,key:`Umschalt links`,text:`Kupplung loslassen`,sub:r?`Danach wieder sanft Gas geben (W).`:`Fertig. Jetzt passt der Gang wieder zum Tempo.`,done:(t,n)=>t.gear===e&&n.clutch<.05}]},g3=[{id:`gurt`,key:`U`,text:`Anschnallen`,sub:`Dann schauen wir uns in Ruhe die Kupplung an. Hier gibt es keine Fehlerpunkte.`,say:`k_hallo`,done:()=>!1},{id:`treten`,key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Getreten sind Motor und Räder getrennt. Schau rechts auf die beiden Scheiben.`,say:`k_treten`,done:f3,hold:1.2},{id:`lassen`,key:`Umschalt links`,text:`Wieder loslassen`,sub:`Jetzt liegen die Scheiben aufeinander: Der Motor ist mit dem Getriebe verbunden.`,say:`k_lassen`,done:(e,t)=>t.clutch<.05,hold:.8},{id:`start`,key:`T`,text:`Motor starten`,sub:`Die Kupplung dabei weiter halten.`,done:e=>e.running},{id:`frei`,key:`Umschalt links`,text:`Kupplung wieder loslassen`,sub:`Es ist kein Gang drin (N, Leerlauf). Deshalb darfst du das jetzt.`,done:(e,t)=>t.clutch<.05},{id:`heulen`,key:`W`,text:`Kurz Gas geben`,sub:`Der Motor dreht hoch, aber das Auto steht: Im Leerlauf kommt nichts an den Rädern an.`,say:`k_leerlauf`,done:e=>e.rpm>1900},{id:`kuppeln`,key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Merksatz: erst drücken, dann schalten. Halte sie gedrückt.`,say:`k_erst`,done:f3},{id:`eins`,key:`1`,text:`Jetzt in den ersten Gang`,sub:`Umschalt links dabei weiter gedrückt halten.`,done:e=>e.gear===1,back:`kuppeln`,lost:p3},{id:`hand`,key:`Leertaste`,text:`Handbremse lösen`,sub:`Die Kupplung bleibt getreten.`,done:e=>!e.handbrake},{id:`gas`,key:`W`,text:`Halten: sanft Gas geben`,sub:`Die Kupplung bleibt noch getreten. Der Motor dreht nur etwas höher.`,say:`k_gas`,done:(e,t)=>t.gas>.2&&e.rpm>1250},{id:`kommen`,key:`Umschalt links`,text:`Kupplung loslassen, W weiter halten`,sub:`Im gelben Bereich schleift die Kupplung: Das Auto rollt sanft an.`,say:`k_schleif`,done:(e,t)=>t.clutch<.05&&e.v>1.5&&e.gear===1},{id:`dreh1`,key:`W`,text:`Halten: schneller werden`,sub:`Beobachte den Drehzahlmesser. Ab etwa 2500 Umdrehungen schaltest du hoch.`,say:`k_drehzahl`,done:e=>e.gear>1||e.rpm>d3},...h3(2,1),{id:`dreh2`,key:`W`,text:`Halten: wieder beschleunigen`,sub:`Im zweiten Gang genauso: Bei 2500 Umdrehungen kommt der nächste Gang.`,done:e=>e.gear>2||e.gear===2&&e.rpm>d3},...h3(3,2),{id:`rollen`,key:`W`,text:`Kurz im dritten Gang fahren`,sub:`Hörst du es? Höherer Gang heißt: gleiches Tempo, ruhigerer Motor.`,done:e=>e.gear===3&&e.v>5,hold:2},{id:`bremsen`,key:`S`,text:`Halten: langsamer werden`,sub:`Bremse auf etwa 20 km/h ab. Die Kupplung brauchst du dafür noch nicht.`,say:`k_bremsen`,done:e=>m3(e)<21},...h3(2,3),{id:`halt1`,key:`S`,text:`Halten: bis zum Stand bremsen`,sub:`Gleich, unter 12 km/h, trittst du zusätzlich die Kupplung.`,done:e=>m3(e)<12},{id:`halt2`,key:`Umschalt links`,text:`Dazu Kupplung treten, S weiter halten`,sub:`Sonst zwingen die stehenden Räder auch den Motor zum Stehen: Er geht aus.`,say:`k_halt`,done:(e,t)=>t.clutch>.6&&m3(e)<.5},{id:`leer`,key:`N`,text:`Leerlauf einlegen`,sub:`Danach darfst du die Kupplung loslassen.`,done:e=>e.gear===0},{id:`allein`,key:`W`,text:`Jetzt du: anfahren bis in den dritten Gang`,sub:`Kupplung treten, 1, etwas Gas, Kupplung kommen lassen. Bei 2500 Umdrehungen hochschalten.`,say:`k_allein`,done:(e,t)=>e.gear===3&&t.clutch<.05&&m3(e)>18,hold:.8}],_3=class{belt;say;good;i=0;stalls=0;t=0;said=``;off=0;before=0;note=``;constructor(e,t,n){this.belt=e,this.say=t,this.good=n}get total(){return g3.length}get finished(){return this.i>=g3.length}go(e){this.i=g3.findIndex(t=>t.id===e),this.t=0,this.said=``}step(e,t,n,r,i){let a=g3[this.i];a&&(n.clutch<.3&&(this.before=t.gear),this.off>0?this.off-=e:this.note=``,i&&(this.note=`Es hat gekracht: Die Kupplung war nicht getreten. Erst Umschalt links halten, dann die Zahl.`,this.off=6,this.say(`f_getriebe`)),r?(this.stalls++,this.note=`Abgewürgt, das passiert allen! Die Räder standen noch, der Motor musste mit stehen bleiben.`,this.off=9,this.say(`k_aus`),a.id!==`allein`&&this.go(`kuppeln`)):!t.running&&this.i>3||((a.id===`gurt`?this.belt():a.done(t,n))?(this.t+=e,this.t>=(a.hold??.12)&&(this.i++,this.t=0,this.off=0,this.note=``,this.good(),g3[this.i]?.id===`hand`&&!t.handbrake&&this.i++)):(this.t=0,a.lost?.(t,n)&&a.back&&this.go(a.back))))}hint(e,t){let n=g3[this.i];if(!n)return null;let r=`Schritt ${this.i+1} von ${g3.length}`;if(!e.running&&this.i>3){let n=this.note||`Der Motor ist aus.`;return e.cranking>0?null:t.clutch<.6?{key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`${n} Zum Starten muss die Kupplung getreten sein.`,step:r}:{key:`T`,text:`Motor wieder starten`,sub:n,step:r}}if(this.said!==n.id&&(this.said=n.id,n.say&&this.say(n.say)),n.id===`start`&&t.clutch<.6)return{key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Nur mit getretener Kupplung lässt sich der Motor starten.`,step:r};if(n.id===`allein`){let i=(e,t)=>({key:e,text:t,sub:this.note||n.sub,step:r});if(e.gear===0)return t.clutch>.6?i(`1`,`Ersten Gang einlegen`):i(`Umschalt links`,`Jetzt du: Kupplung treten`);if(e.handbrake)return i(`Leertaste`,`Handbremse lösen`);if(e.gear<3&&e.gear>0&&t.clutch<.1&&e.rpm>d3)return i(`Umschalt links`,`Hochschalten in den ${e.gear+1}. Gang`);if(t.clutch>.6)return e.gear>0&&e.v>3&&e.gear<3&&e.rpm>1e3&&this.before===e.gear?i(String(e.gear+1),`Den ${e.gear+1}. Gang einlegen`):e.v>3?i(`Umschalt links`,`Kupplung loslassen, dann Gas`):i(`W`,`Etwas Gas, dann Kupplung loslassen`)}return{key:n.key,text:n.text,sub:this.note||n.sub,step:r}}},v3=[`rot`,`unfall`,`personenschaden`,`vorfahrt`,`rvl`,`linksabbieger`,`zebra`,`fussgaenger`,`einbahn`,`tram`],y3=class{canvas;net;town;input;sound;ui;renderer;scene=new xi;camera=new np(68,1,.03,900);sky;fleet;rain=new x0;car;hero;pit;carId=`kiebitz`;color=`#b8231f`;traffic=null;examiner=null;navi=null;mission=null;player={player:!0,x:0,z:0,a:0,v:0,length:4,width:1.8,blink:0,wait:0};state={blink:0,hazard:!1,low:!1,high:!1,belt:!1,lookL:99,lookR:99};opt={shoulder:!0,autoClutch:!1,coach:!0,quality:1,mouseSteer:!1,hints:!0,dark:0,wet:0,density:1,naviVoice:!0,rules:1};mode=`menu`;view=`inside`;wiper=0;zoom=1;time=0;dark=0;wet=0;stage=0;fps=60;parkBay=null;tour=-1;tourT=0;clutch=null;parked=[];note=``;lookYaw=0;lookPitch=0;fov=68;bob={x:0,z:0,vx:0,vz:0};clusterC=document.createElement(`canvas`);screenC=document.createElement(`canvas`);clusterT;screenT;rts=[];mcam=new np(20,1,.1,900);mi=0;spot=new ip(0xfff1dc,0,110,.62,.75,1.6);lampsL=[];marker;bayMark;ball;wsMat=new gd({transparent:!0,depthWrite:!1,side:2,uniforms:{time:{value:0},wet:{value:0},wipe:{value:0},since:{value:9},dark:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float time, wet, wipe, since, dark;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5); }
      vec2 drops(vec2 p, float s, float rate, float age){ vec2 g=p*s; vec2 i=floor(g); vec2 f=fract(g)-.5; float r=h(i); vec2 o=vec2(h(i+3.),h(i+7.))-.5; float t=fract(time*rate+r); float born = t*(1./rate);
        float alive = step(r, .75) * step(born, age); float d=length(f-o*.55); float R=.13+.22*h(i+11.); float k=smoothstep(R,R*.55,d)*alive*smoothstep(1.,.75,t); float rim=(f.y-o.y*.55)/R; return vec2(k, k*rim); }
      float sector(vec2 p, vec2 c, float r){ vec2 q=p-c; float a=atan(q.y,-q.x); return step(length(q), r)*step(.07*r, length(q))*step(-.05,a)*step(a, 1.95); }
      void main(){ if (wet < .01) discard; vec2 p=u*vec2(1.35,.75); float clean = max(sector(p, vec2(.555,.015), .58), sector(p, vec2(1.175,.015), .52));
        float age = mix(20., since, clean); vec2 a=drops(p, 26., .22, age)+drops(p+3.7, 48., .3, age)*.8+drops(p*vec2(1.,.6)+9.1, 15., .16, age);
        float film = clean>.5 ? .02+.05*min(1.,since) : .10; float al = clamp(a.x*.42 + film, 0., .6)*wet; vec3 c = mix(vec3(.62,.67,.72)*(1.-.85*dark), vec3(1.)*(1.-.6*dark), clamp(a.y*.5+.5,0.,1.)); gl_FragColor = vec4(c, al);
        #include <colorspace_fragment>
      }`});frame=0;wipePh=0;lastBlinkOn=!1;absT=0;beltT=0;sigT=-1;blinkTurned=0;jolt=0;finishT=0;spec={t:0,step:0,n:0,from:0,react:0,dists:[],kid:null,bx:0,bz:0,ba:0};overlapping=!1;orbit=.6;raf=o(Date.now()&65535);wasSiren=!1;constructor(e,t,n,r,i,a){this.canvas=e,this.net=t,this.town=n,this.input=r,this.sound=i,this.ui=a,this.renderer=new b0({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.sky=new S0(this.renderer,this.scene),this.fleet=new _y,this.scene.add(n.group,this.fleet.group,this.rain.mesh,this.spot,this.spot.target);for(let e=0;e<3;e++){let e=new op(0xffc98a,0,26,1.7);this.lampsL.push(e),this.scene.add(e)}this.camera.layers.enable(1),this.marker=new fi;let o=new xs(new al(3.4,3.4,3.2,40,1,!0),new gd({transparent:!0,depthWrite:!1,side:2,vertexShader:`varying float y; void main(){ y=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float y; void main(){ gl_FragColor=vec4(.12,.45,1.,.55*pow(1.-y,2.)); }`}));o.position.y=1.6;let s=new xs(new ol(.55,1.3,4).rotateX(Math.PI),new rs({color:0xe0392b}));s.position.y=4.6,s.name=`pin`,this.marker.add(o,s),this.marker.visible=!1,this.bayMark=new xs(new od(6.6,2.15).rotateX(-Math.PI/2),new rs({color:3112447,transparent:!0,opacity:.45,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),this.bayMark.visible=!1,this.ball=new xs(new cd(.14,16,12),new vd({color:0xe03a2e,roughness:.4})),this.ball.castShadow=!0,this.ball.visible=!1,this.scene.add(this.marker,this.bayMark,this.ball),this.clusterC.width=768,this.screenC.width=640,this.resetParked(),this.setCar(`kiebitz`,this.color),this.resize(),addEventListener(`resize`,()=>this.resize()),this.applyWeather(0,0)}resize(){let e=this.opt.quality;this.renderer.setPixelRatio(Math.min(devicePixelRatio,[.75,1,1.6][e])),this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix();let t=[1024,2048,3072][e],n=this.sky.sun.shadow;n.mapSize.x!==t&&(n.mapSize.set(t,t),n.map?.dispose(),n.map=null);for(let e of this.rts)e.dispose();let r=[.6,1,1.5][e];this.rts=[[560,154],[300,198],[300,198]].map(([t,n])=>new sr(t*r,n*r,{samples:e?2:0})),this.pit&&this.bindMirrors()}bindMirrors(){if(!this.rts.length)return;let e=this.pit.mirrors;[e.inner,e.left,e.right].forEach((e,t)=>{let n=e.material;n.map=this.rts[t].texture,n.color.set(0xffffff),n.needsUpdate=!0})}setCar(e,t){this.carId=e,this.color=t,this.hero&&(this.scene.remove(this.hero.root),this.hero.dispose()),this.hero=new ny(e,t),this.pit=function(e,t){let n=ov[e],r=new lv(n),i=_v[e],a=new fi,o=new K(-.37,n.H+i.eyeY,.2),s=Math.min(n.cowl+.44,o.z-.66),c=Math.min(n.cowlY+.015,o.y-.175),l=e=>new vd({vertexColors:!0,...e}),u=l({color:t,roughness:i.accentRough,metalness:.1}),d={soft:l({roughness:.82}),cloth:l({roughness:1}),shiny:l({roughness:.22,metalness:.1}),metal:l({roughness:.25,metalness:.9}),accent:i.accent===`paint`?u:l({color:i.accent,roughness:i.accentRough,metalness:i.accentMetal}),glow:l({color:1118481,emissive:new Y(i.glow),emissiveIntensity:.5}),paint:u},f=new av,p=(e,t,n,r,i,a,o,s=.03)=>{f.push().translate(i,a,o).geom(e,new T0(t,n,r,3,Math.min(s,t/2.01,n/2.01,r/2.01))).pop()},m=r.belt(n.cowl+.2)-.02,h=e===`bussard`||e===`albatros`,g=e===`kolibri`||e===`albatros`,_=g?[[n.cowl-.02,c-.02],[Z(n.cowl,s,.5),c],[s-.03,c-.012],[s,c-.035],[s,c-.15],[s-.05,c-.17],[s-.13,c-.3],[s-.2,c-.45]]:[[n.cowl-.02,c-.02],[Z(n.cowl,s,.5),c+.004],[s-.05,c-.005],[s-.01,c-.03],[s-.03,c-.09],[s-.005,c-.13],[s+.03,c-.22],[s+.02,c-.36],[s-.08,c-.46],[s-.2,c-.5]],v=(e,t,n,r,i)=>{let a=t.map(([e,t])=>Array.from({length:17},(a,o)=>{let s=Z(n,r,o/16);return[s,t-.012*(s/m)**2,e+i*(s/m)**2]}));f.grid(e,a,!0)};f.color(i.dash),v(`soft`,_.slice(0,5),-m,m,h?.05:.02),f.color(i.low),v(`soft`,_.slice(4),-m,m,h?.05:.02);let y=c-(g?.105:.15);f.color(`#ffffff`),v(`accent`,[[s+.012,y+.032],[s+.016,y],[s+.012,y-.032]],-m+.02,m-.02,h?.05:.02),(e===`albatros`||e===`bussard`||e===`falke`)&&v(`glow`,[[s+.018,y-.034],[s+.02,y-.037],[s+.018,y-.041]],-m+.02,m-.02,h?.05:.02);for(let t of e===`albatros`?[]:[-m+.11,.37,m-.11]){let n=c-.07;if(f.color(`#0b0c0d`),e===`kiebitz`||e===`falke`){f.push().translate(t,n,s-.02).rotX(Math.PI/2),f.cyl(`shiny`,.047,0,.022,20),f.color(e===`falke`?`#8f1d1a`:`#c9ced1`).lathe(`metal`,[[.05,0],[.05,.026],[.043,.026]],24),f.pop(),f.color(`#2a2d30`);for(let e=-2;e<=2;e++)f.box(`soft`,t-.04,n+e*.015-.002,s+.002,t+.04,n+e*.015+.002,s+.008)}else{p(`shiny`,.17,.05,.03,t,n,s-.008,.01),f.color(`#33373b`);for(let e=-1;e<=1;e++)f.box(`soft`,t-.075,n+e*.014-.002,s+.006,t+.075,n+e*.014+.002,s+.012)}}e===`albatros`&&(f.color(`#0b0c0d`),f.box(`shiny`,-m+.04,c-.05,s+.02,m-.04,c-.038,s+.028)),f.color(`#0b0c0d`).box(`soft`,.3,c-(g?.2:.22),s+(g?-.03:.033),m-.06,c-(g?.197:.217),s+(g?-.02:.036));let b={round:[.27,.125],sport:[.31,.13],classic:[.31,.125],wide:[.33,.125],tablet:[.24,.115],slim:[.34,.095]}[i.cluster],x=s+(i.cluster===`slim`?.075:i.cluster===`tablet`?.06:.035),S=o.y-(i.cluster===`slim`?.2:.245)-b[1]*.35,C=Math.atan2(o.y-S,o.z-x)*.75,w=(e,t,n,r,i,o,s)=>{let c=new xs(new od(e,t),new rs({color:526344}));return c.position.set(n,r,i),c.rotation.set(o,s,0,`YXZ`),a.add(c),c},T=w(b[0],b[1],o.x,S,x+.012,-C,0);if(f.push().translate(o.x,S,x).rotX(-C),i.cluster===`tablet`||i.cluster===`slim`)f.color(`#0a0b0c`),p(`shiny`,b[0]+.02,b[1]+.018,.018,0,0,0,.008);else{f.color(i.dash);let e=b[0]/2+.022,t=b[1]/2+.014,n=[[],[]];for(let r=0;r<=14;r++){let a=r/14*Math.PI,o=-Math.cos(a),s=i.cluster===`round`?.75:.45,c=Math.sign(o)*Math.abs(o)**s*e,l=Math.sin(a)**s*t*2-t;n[0].push([c,l,-.05]),n[1].push([c*.985,l,.075])}f.grid(`soft`,n,!1).color(`#0a0a0b`).grid(`soft`,n.map(e=>e.map(([e,t,n])=>[e*.96,t*.96,n])),!0),f.color(i.dash).box(`soft`,-e,-t-.02,-.05,e,-t,.03),f.color(`#0a0a0b`).box(`soft`,-e,-t,-.02,e,t*.9,0,`yxX`)}f.pop();let E=new fi;E.position.set(o.x,o.y-(e===`albatros`?.41:.375),o.z-.55),E.rotation.x=-.42,a.add(E);let D=new fi;E.add(D);{let t=new av,n=e===`falke`||e===`kolibri`?.178:.188,r=[];for(let e=0;e<44;e++){let t=e/44*Math.PI*2,a=Math.cos(t)*n,o=Math.sin(t)*n;if(i.wheel===`flat`&&(o=Math.max(o,-n*.82)),i.wheel===`square`){let e=Math.cos(t),r=Math.sin(t);a=Math.sign(e)*Math.abs(e)**.72*n,o=Math.sign(r)*Math.abs(r)**.72*n*.87}r.push([a,o,0])}let a=e===`kolibri`?`#e4e1d6`:e===`bussard`?`#3a261a`:`#151618`;t.color(a).tube(`soft`,r,i.wheel===`flat`?.0165:.015,10,!0),e===`falke`&&t.color(`#c22420`).tube(`soft`,[[-.022,n,0],[.022,n,0]],.0172,10);let o=(e,n,r,i,a,o,s,c)=>t.push().translate(a,o,s).geom(e,new T0(n,r,i,3,c)).pop();if(t.color(e===`kolibri`?`#c9d2d0`:`#1c1e20`),i.wheel===`two`||i.wheel===`square`?o(`soft`,n*1.86,.034,.018,0,-.012,-.014,.008):(o(`soft`,n*1.86,.03,.018,0,0,-.014,.008),o(`soft`,.032,n*.86,.018,0,-n*.48,-.014,.008),i.wheel===`round`&&o(`soft`,.02,n*.86,.016,.03,-n*.48,-.014,.008)),o(`soft`,i.wheel===`square`?.13:.105,i.wheel===`square`?.06:.09,.04,0,-.008,-.002,.018),t.color(`#c9ced1`).push().translate(0,-.006,.019).rotX(Math.PI/2).cyl(`metal`,.014,0,.003,18).pop(),e!==`kiebitz`){t.color(i.accentMetal>.5?`#b9bec2`:`#0d0e0f`);for(let e of[-1,1])o(`shiny`,.034,.022,.012,e*.085,0,0,.004)}for(let[e,n]of t.geometries()){let t=new xs(n,d[e]);D.add(t)}}f.push().translate(o.x,o.y-.4,o.z-.62).rotX(-.42),f.color(`#141517`),p(`soft`,.085,.085,.2,0,0,-.06,.02),f.pop();let O=new fi;O.position.set(o.x,o.y-.385,o.z-.6),a.add(O);{let e=new av;e.color(`#1a1c1e`).tube(`soft`,[[-.04,0,0],[-.12,.012,.012],[-.165,.02,.02]],.008,6),O.add(new xs(e.geometry(`soft`),d.soft));let t=new av;t.color(`#1a1c1e`).tube(`soft`,[[.04,0,0],[.12,.012,.012],[.165,.02,.02]],.008,6);let n=new xs(t.geometry(`soft`),d.soft);n.position.copy(O.position),a.add(n)}let k=e===`albatros`?[.36,.215]:e===`kolibri`?[.27,.17]:e===`bussard`?[.33,.165]:e===`kiebitz`?[.235,.15]:[.27,.165],A=e===`kiebitz`?c-.05:c-.015,j=s+.05,M=w(k[0],k[1],.03,A,j+.013,-.18,-.16);f.push().translate(.03,A,j).rotY(-.16).rotX(-.18),f.color(`#0a0b0c`),p(`shiny`,k[0]+.022,k[1]+.022,.02,0,0,0,.009),f.pop();let N=c-(g?.2:.265);if(f.color(`#141618`),!g){p(`shiny`,.26,.07,.03,0,N,s+.025,.012);for(let e of[-.08,0,.08])f.push().translate(e,N,s+.04).rotX(Math.PI/2),f.color(`#2b2e31`).cyl(`soft`,.022,0,.018,18),f.color(i.glow).box(`glow`,-.0015,.018,-.02,.0015,.02,-.008),f.pop()}let P=Math.min(c-.38,.62);f.color(i.low),e===`kolibri`?p(`soft`,.2,.2,.42,0,.36,.38,.04):p(`soft`,.21,P-.2,.62-s+.1,0,(P+.2)/2,(s+.62)/2-.05,.03),f.color(`#ffffff`),e!==`kolibri`&&p(`accent`,.16,.012,.34,0,P+.003,s+.26,.005),f.color(`#0c0d0e`);for(let e of[.12,.21])f.push().translate(-.035+(e>.2?.07:0),P+.006,e).cyl(`shiny`,.036,0,.004,18).pop();f.color(i.seat),p(`cloth`,.17,.09,.3,0,P+.06,.45,.03);let F=new fi;a.add(F);let ee=e===`kiebitz`||e===`falke`;F.position.set(-.02,e===`kolibri`?c-.2:P,e===`kolibri`?s+.02:s+.25);{let t=new av;ee?t.color(`#1b1c1e`).lathe(`soft`,[[.055,0],[.035,.05],[.012,.09]],14).color(`#b9bec2`).cyl(`metal`,.007,.05,.15,8).color(e===`falke`?`#c9ced1`:`#17181a`).lathe(e===`falke`?`metal`:`soft`,[[.012,.145],[.026,.165],[.027,.185],[.015,.202],[.001,.205]],16):e===`kolibri`?t.color(`#24282a`).push().rotX(Math.PI/2).cyl(`soft`,.035,0,.03,20).pop():t.color(`#141618`).push().translate(0,.04,0).geom(`shiny`,new T0(.045,.085,.06,3,.014)).pop();for(let[e,n]of t.geometries())F.add(new xs(n,d[e]))}let I=null;if(ee){(I=new fi).position.set(.06,P,.33);let e=new av;e.color(`#1b1c1e`).tube(`soft`,[[0,0,0],[0,.045,-.1],[0,.055,-.24]],.014,8).color(`#c9ced1`).tube(`metal`,[[0,.055,-.24],[0,.0555,-.252]],.008,8);for(let[t,n]of e.geometries())I.add(new xs(n,d[t]));a.add(I)}else f.color(`#101214`),p(`shiny`,.03,.012,.03,.06,P+.008,.05,.004);let te=(e,t,n)=>{let r=new fi;r.position.set(e,.52,s-.12);let i=new av;return i.color(`#222426`).tube(`m`,[[0,0,0],[0,-.14,.02],[0,-.2,.05]],.008,5).color(`#8d9296`).push().translate(0,-.22,.06).rotX(-.5).box(`m`,-t/2,-n/2,-.008,t/2,n/2,.008).pop(),r.add(new xs(i.geometry(`m`),d.metal)),a.add(r),r},ne={clutch:ee?te(o.x-.14,.055,.055):null,brake:te(o.x-(ee?.01:.04),ee?.055:.11,.055),gas:te(o.x+.12,.045,.12)};f.color(`#17181a`).box(`cloth`,-m-.05,.2,n.cowl-.05,m+.05,.25,n.deck,`y`),f.color(`#101112`).box(`cloth`,-m,.2,n.cowl-.08,m,c-.05,n.cowl-.04);let re=Math.min(n.deck-.35,1.62);for(let t of[-1,1]){let a=(e,n,i)=>[t*(r.belt(e)-i),n,e],o=Array.from({length:13},(e,t)=>Z(n.cowl,n.deck-.02,t/12)),s=(e,t,n,r,i,s,c=0,l=13)=>{let u=o.slice(c,l);f.grid(e,[u.map(e=>a(e,t(e),n)),u.map(e=>a(e,r(e),i))],s)},c=e=>r.top(e)-.005;f.color(i.dash),s(`soft`,e=>c(e)-.02,.075,c,.055,t<0),s(`soft`,c,.055,e=>c(e)-.002,0,t<0),f.color(i.low),s(`soft`,e=>c(e)-.2,.06,e=>c(e)-.02,.075,t<0),f.color(`#ffffff`),s(`accent`,e=>c(e)-.13,.075,e=>c(e)-.09,.08,t<0,2,11),f.color(e===`kolibri`||e===`albatros`||e===`bussard`?i.seat:i.low),s(`cloth`,()=>.24,.05,e=>c(e)-.2,.06,t<0),f.color(i.dash);for(let e of[-.12,.85])e<re&&(p(`soft`,.075,.045,.42,t*(r.belt(e)-.1),c(e)-.27,e,.018),f.color(`#b9bec2`),p(`metal`,.014,.018,.09,t*(r.belt(e)-.09),c(e)-.075,e-.2,.006),f.color(i.dash));(e===`albatros`||e===`falke`)&&(f.color(i.glow),s(`glow`,e=>c(e)-.137,.078,e=>c(e)-.132,.079,t<0,2,11));let{fb:l,ft:u,rt:d,rb:m}=r.house(),h=(e,n=.02)=>[t*(e[0]-n),e[1],e[2]];f.color(i.lining===`#1e1f22`?`#232427`:e===`albatros`?`#303337`:`#8f8d87`);let g=(e,t,n,r)=>{let i=new K(...e),a=new K(...t),o=i.distanceTo(a);f.push().mul(new J().compose(i.clone().add(a).multiplyScalar(.5),new hn().setFromUnitVectors(new K(0,1,0),a.clone().sub(i).normalize()),new K(1,1,1))),f.geom(`soft`,new T0(n,o+.04,r,2,.012)),f.pop()};g(h(l),h(u),.042,.055);let _=n.doors===4?.47:.57,v=(e,t,n)=>[Z(e[0],t[0],n),Z(e[1],t[1],n),Z(e[2],t[2],n)];g(h(v(l,m,_)),h(v(u,d,_)),.045,.1),n.doors===4&&g(h(v(l,m,.775)),h(v(u,d,.775)),.045,.07),g(h(m),h(d),.06,.12),g(h(u,.01),h(d,.01),.05,.05),f.color(`#1b1c1f`);let y=h(v(v(l,m,_),v(u,d,_),.8),.06);if(f.tube(`cloth`,[y,[y[0]-t*.02,.5,y[2]+.02]],.016,4),t>0){f.color(`#77756f`);let e=v(u,d,.18);f.tube(`soft`,[[e[0]-.05,e[1]-.01,e[2]],[e[0]-.07,e[1]-.05,e[2]+.04],[e[0]-.07,e[1]-.05,e[2]+.16],[e[0]-.05,e[1]-.01,e[2]+.2]],.009,6)}}let{fb:ie,ft:L,rt:ae,rb:oe}=r.house(),se=(e,t,n=0)=>[e[0]*t,e[1]+n,e[2]];f.color(i.lining),fv(f,`cloth`,dv(se(L,-1,-.01),se(L,1,-.01),se(ae,1,-.01),se(ae,-1,-.01),[0,1,0],.03),0,1,0,1,8,8,0,!1),p(`cloth`,L[0]*2,.03,.06,0,+L[1],L[2]+.01,.012);for(let e of[-1,1])p(`cloth`,.36,.014,.14,e*.3,L[1]-.01,L[2]+.09,.006);f.color(`#d8d5cc`),p(`soft`,.12,.02,.09,0,L[1]+0,L[2]+.12,.008),f.color(i.dash),p(`soft`,oe[0]*1.9,.04,.3,0,oe[1]-.03,oe[2]-.16,.015);let ce=(e,t,r,a)=>{f.color(i.seat),p(`cloth`,r,.15,.5,e,.42,t,.06),p(`cloth`,r*.2,.18,.46,e-r*.42,.44,t,.05),p(`cloth`,r*.2,.18,.46,e+r*.42,.44,t,.05),f.push().translate(e,.46,t+.25).rotX(.26),p(`cloth`,r*.92,n.H*.4,.12,0,n.H*.2,0,.055);for(let e of[-1,1])p(`cloth`,r*.18,n.H*.33,.16,e*r*.41,n.H*.18,-.03,.05);if(f.color(i.seat2),p(`cloth`,r*.5,n.H*.34,.02,0,n.H*.2,-.063,.008),a){f.color(i.seat),p(`cloth`,.25,.15,.09,0,n.H*.4+.1,-.02,.04),f.color(`#9aa0a4`);for(let e of[-1,1])f.push().translate(e*.06,0,-.02).cyl(`metal`,.006,n.H*.38,n.H*.4+.05,6).pop()}f.pop()};ce(-.37,.26,.5,!0),ce(.37,.26,.5,!0),ce(0,re-.35,1.2,!1);for(let e of[-.36,.36])f.color(i.seat),p(`cloth`,.24,.13,.08,e,.46+n.H*.4+.05,re+.02,.035);e===`kolibri`&&(f.color(`#e8b13a`),f.push().translate(.5,c+.02,Z(n.cowl,s,.55)),f.cyl(`soft`,.03,0,.05,12,.036).color(`#4d7a35`).lathe(`soft`,[[.03,.05],[.036,.075],[.02,.11],[.001,.12]],8),f.pop()),e===`kiebitz`&&(f.color(`#f4efe3`),f.push().translate(.62,c+.03,Z(n.cowl,s,.6)),p(`soft`,.05,.035,.08,0,0,0,.016),f.color(`#e8862a`),p(`soft`,.012,.01,.02,0,.022,.055,.004),f.color(`#f4efe3`),p(`soft`,.012,.045,.014,0,.02,.03,.005),f.pop());let le=(e,t,n,r,i)=>{let o=new nu,s=e/2,c=t/2;o.moveTo(-s+i,-c),o.lineTo(s-i,-c),o.quadraticCurveTo(s,-c,s,-c+i),o.lineTo(s,c-i),o.quadraticCurveTo(s,c,s-i,c),o.lineTo(-s+i,c),o.quadraticCurveTo(-s,c,-s,c-i),o.lineTo(-s,-c+i),o.quadraticCurveTo(-s,-c,-s+i,-c);let l=new sd(o,6),u=l.attributes.uv,d=l.attributes.position;for(let n=0;n<d.count;n++)u.setXY(n,1-(d.getX(n)/e+.5),d.getY(n)/t+.5);let f=new xs(l,new rs({color:0xe6ebee}));return f.position.set(...n),f.lookAt(new K(...r)),a.add(f),f},ue=[.02,L[1]-.085,L[2]-.13],de=(e,t)=>[Z(e[0],o.x,t),Z(e[1],o.y,t),e[2]+(o.z-e[2])*t+(1-t)*.6],fe=le(.27,.074,ue,de(ue,.55),.02);f.push().mul(fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale)),f.color(`#141517`),p(`soft`,.29,.09,.03,0,0,-.018,.013),f.pop(),f.tube(`soft`,[[ue[0],ue[1]+.02,ue[2]-.03],[ue[0],L[1]+.005,L[2]-.06]],.011,6);let pe=Z(n.cowl,L[2],.28),me=Z(ie[0],L[0],.2)+.16,he=[-1,1].map(e=>{let t=[e*me,n.cowlY+.1,pe+.05],r=le(.205,.135,t,de(t,.35),.03);return f.push().mul(new J().compose(r.position,r.quaternion,new K(1,1,1))),f.color(`#ffffff`),p(`paint`,.235,.16,.09,0,0,-.05,.04),f.color(`#0b0c0d`),p(`soft`,.222,.15,.02,0,0,-.011,.009),f.pop(),f.color(`#111213`).tube(`soft`,[[e*(ie[0]-.03),n.cowlY+.02,pe+.02],[e*(me-.05),n.cowlY+.05,pe+.02]],.022,6),r}),ge=dv(se(ie,-1),se(ie,1),se(L,1),se(L,-1),[0,.5,-.86],.05),_e=new av;_e.color(`#ffffff`);{let e=[];for(let t=0;t<=8;t++)e.push(Array.from({length:13},(e,n)=>ge(n/12,t/8,.002)));_e.grid(`g`,e,!1,(e,t)=>[t/12,e/8])}let ve=new xs(_e.geometry(`g`),new rs({transparent:!0,opacity:0,depthWrite:!1}));ve.renderOrder=5,a.add(ve);let ye=[],be=new K(0,L[1]-ie[1],L[2]-ie[2]).normalize(),xe=new K(1,0,0),Se=xe.clone().cross(be);for(let[e,t]of[[-.12,.56],[.5,.5]]){let n=ge(.5+e/(2*ie[0]),.02,.022),r=new fi;r.position.set(...n),r.quaternion.setFromRotationMatrix(new J().makeBasis(xe,be,Se));let i=new fi;r.add(i);let o=new av;o.color(`#0c0d0e`).box(`m`,-t,-.006,-.004,0,.006,.004).box(`m`,-t-.02,-.01,-.016,-t*.25,-.004,-.004),i.add(new xs(o.geometry(`m`),d.soft)),a.add(r),ye.push(i)}for(let[e,t]of f.geometries()){let n=new xs(t,d[e]);n.name=e,a.add(n)}return{root:a,eye:o,wheel:D,cluster:T,clusterSize:b,screen:M,screenSize:k,mirrors:{inner:fe,left:he[0],right:he[1]},lever:F,pedals:ne,handbrake:I,wipers:ye,windscreen:ve,stalk:O,theme:i,setNight(e){d.glow.emissiveIntensity=.35+e*1.1},setColor(e){u.color.set(e)}}}(e,t),this.hero.root.add(this.pit.root),this.hero.root.traverse(e=>e.layers.set(1)),this.scene.add(this.hero.root),this.car=new xy(wy(e)),this.car.autoClutch=this.opt.autoClutch;let[n,r]=this.pit.clusterSize;this.clusterC.height=Math.round(768*r/n);let[i,a]=this.pit.screenSize;this.screenC.height=Math.round(640*a/i),this.clusterT?.dispose(),this.screenT?.dispose(),this.clusterT=new Ec(this.clusterC),this.screenT=new Ec(this.screenC);for(let[e,t]of[[this.clusterT,this.pit.cluster],[this.screenT,this.pit.screen]])e.colorSpace=yt,e.anisotropy=4,t.material=new rs({map:e,toneMapped:!1});this.pit.windscreen.material=this.wsMat,this.bindMirrors(),this.sound.setCar(this.car.spec),this.mode===`menu`&&this.showroom(),this.pit.setNight(this.dark)}setColor(e){this.color=e,this.hero.setColor(e),this.pit.setColor(e)}showroom(){this.mode=`menu`,this.traffic=null,this.examiner=null,this.mission=null,this.marker.visible=this.bayMark.visible=this.ball.visible=!1,this.resetParked();let e=this.net.edges.find(e=>e.def.a===`C3`&&e.def.b===`C4`),t=e.center.at(e.center.length*.42,9.5+e.outer-4);this.car.x=t.x-14,this.car.z=t.z,this.car.a=t.a+2.5,this.car.v=0,this.car.steer=.25,this.applyWeather(0,0);let n={cars:26,bikes:3,people:60,trams:2,seed:5};Object.assign(this.player,{x:this.car.x,z:this.car.z,length:.1,width:.1,v:0,a:0}),this.traffic=new x2(this.net,n,this.player)}resetParked(){let e=[0xf2f2f0,1711136,9278104,5593439,2575238,0xa3231f,3104070,0xb9b3a4],t=Cy.map(e=>e.id);this.parked=this.net.bays.filter(e=>e.taken).map(n=>({x:n.x,z:n.z,a:n.a,kind:t[n.seed%6],color:e[(n.seed>>4)%8]}))}applyWeather(e,t){this.dark=e,this.wet=t,this.sky.set({dark:e,wet:t,sunAz:2.2}),this.town.setLight(e,t),this.pit?.setNight(e),this.rain.mesh.visible=t>.05}begin(e){this.mission=e,this.stage=0,this.tour=e.id===`start`&&this.opt.hints?0:-1,this.tourT=0,this.note=``,this.finishT=0,this.wasSiren=!1;let t=e.special===`free`,n=t?this.opt.dark:e.dark,r=t?this.opt.wet:e.wet,i=t?this.opt.density:1;this.car=new xy(wy(this.carId)),this.car.autoClutch=this.opt.autoClutch,this.car.wet=r,Object.assign(this.state,{blink:0,hazard:!1,low:!1,high:!1,belt:!1,lookL:99,lookR:99}),this.wiper=0,this.lookYaw=this.lookPitch=0,this.view=`inside`,this.overlapping=!1,this.resetParked(),this.parkBay=null,this.bayMark.visible=!1,this.ball.visible=!1;let a=m2(p2(this.net,e.from));this.car.x=a.x,this.car.z=a.z,this.car.a=a.a,e.to.includes(`BAY`)&&this.chooseBay(e),this.applyWeather(n,r),this.input.reset(),this.input.foot=this.car.spec.ps<90?.45:.34,this.input.mouseSteer=this.opt.mouseSteer,Object.assign(this.player,{x:a.x,z:a.z,a:a.a,v:0,length:this.car.spec.length,width:this.car.spec.width,blink:0}),this.traffic=new x2(this.net,{cars:Math.round(e.cars*i),bikes:Math.round(e.bikes*i),people:Math.round(e.people*Math.min(1,i+.2)),trams:e.trams,seed:Math.floor(Math.random()*1e6)},this.player),this.examiner=new d2(this.net,this.traffic,this.car,this.state,{shoulder:this.opt.shoulder,dark:n,wet:r}),this.clutch=e.special===`clutch`?new _3(()=>this.state.belt,e=>{this.opt.coach&&this.sound.say(e,!0)},()=>this.sound.goodTone()):null,this.examiner.muted=!!this.clutch||t&&!this.opt.rules,this.clutch&&(this.car.autoClutch=!1),this.examiner.onFault=n=>{this.ui.fault(n);let r=n.points>=8;this.sound.faultTone(r),this.opt.coach&&!t&&(e.special!==`exam`||r)&&this.sound.say(`f_`+n.id,r)},this.examiner.onUpdate=e=>this.ui.updateFault(e),this.examiner.onGood=e=>{t||(this.ui.toast(`good`,e),this.sound.goodTone())},this.navi=new h2(this.net),this.navi.onSay=e=>{(!t||this.opt.naviVoice&&e!==`neu`)&&this.sound.say(`n_`+e)},this.spec={t:0,step:0,n:0,from:0,react:0,dists:[],kid:null,bx:0,bz:0,ba:0},this.mode=`drive`,this.input.enabled=!0,this.opt.coach&&!this.clutch&&!t&&this.sound.say(e.special===`exam`?`c_pruefung`:e.special===`brake`?`c_beschleunigen`:`c_hallo`),this.nextTarget()}chooseBay(e){let t=p2(this.net,[...e.to].reverse().find(e=>e!==`BAY`)??e.from),n=t.dir,r=this.net.bays.filter(e=>e.edge===t.edge&&e.side===n).sort((e,n)=>(e.s-n.s)*t.dir),i=r.filter((e,n)=>n>1&&n<r.length-1&&Math.abs(r[n-1].s-e.s)<7&&Math.abs(r[n+1].s-e.s)<7&&(t.dir===1?e.s:t.edge.center.length-e.s)>t.s+32),a=i[Math.floor(this.raf()*Math.min(i.length,6))];this.parkBay=a;let o=r.indexOf(a),s=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z)<1;this.parked=this.parked.filter(e=>!s(e,a));for(let e of[r[o-1],r[o+1]]){let t=this.parked.find(t=>s(t,e));t?t.kind=`kiebitz`:this.parked.push({x:e.x,z:e.z,a:e.a,kind:`kiebitz`,color:2575238})}}target(){return this.navi?.target??null}nextTarget(){let e=this.mission,t=e.to[this.stage]??null,n=this.navi,r=this.examiner.edge?{edge:this.examiner.edge,dir:this.examiner.dir,along:this.examiner.along}:(()=>{let t=p2(this.net,e.from);return{edge:t.edge,dir:t.dir,along:t.s}})();if(this.marker.visible=!1,!t)n.clear();else if(t===`BAY`){let e=this.parkBay,t=e.edge.center.length;this.bayMark.visible=!0,this.bayMark.position.set(e.x,.03,e.z),this.bayMark.rotation.y=-e.a,n.setTarget({edge:e.edge,dir:e.side,s:e.side===1?e.s:t-e.s},r),this.opt.coach&&this.sound.say(`c_parken`)}else this.route(p2(this.net,t),r),this.stage===0&&this.sound.say(`n_start`)}route(e,t){this.navi.setTarget(e,t);let n=m2(e);this.marker.position.set(n.x,0,n.z),this.marker.visible=!0}setDestination(e){let t=this.navi,n=this.examiner;if(this.finishT=0,!e)return t.clear(),this.marker.visible=!1,!0;let r=this.net.locate(this.car.x,this.car.z,60);if(!r)return!1;let i=n.edge??r.edge,a=n.edge?{edge:i,dir:n.dir,along:n.along}:{edge:i,dir:Math.cos(i.center.at(r.s).a-this.car.a)>=0||i.prof.oneway?1:-1,along:1};return this.route(e,a),t.reachable?(this.sound.say(`n_start`),!0):(t.clear(),this.marker.visible=!1,!1)}key(e){if(this.mode!==`drive`)return;let{car:t,state:n,sound:r}=this,i=/^(?:Digit|Numpad)(\d)$/.exec(e);if(i&&t.spec.drive===`manual`)this.shift(Number(i[1]));else switch(e){case`Escape`:this.ui.escape();break;case`Enter`:this.tour=-1;break;case`KeyT`:{let e=t.running;t.spec.drive===`manual`&&!e&&t.clutchPedal<.5&&!t.autoClutch&&this.ui.toast(`info`,`Kupplung treten zum Starten`,`Umschalt links halten, dann T.`),t.toggleEngine(),!e&&t.cranking>0&&r.starter(!0);break}case`KeyU`:n.belt=!n.belt,r.belt(n.belt);break;case`Space`:t.toggleHandbrake();break;case`KeyQ`:this.blink(-1);break;case`KeyE`:this.blink(1);break;case`KeyX`:n.hazard=!n.hazard,r.switch();break;case`KeyB`:n.low=!n.low,n.low||(n.high=!1),r.switch();break;case`KeyG`:n.low?(n.high=!n.high,r.switch()):this.ui.toast(`info`,`Erst Abblendlicht einschalten (B)`);break;case`KeyO`:this.wiper=(this.wiper+1)%3,r.switch();break;case`KeyC`:this.view=this.view===`inside`?`outside`:`inside`;break;case`KeyM`:this.ui.map();break;case`Comma`:this.zoom=this.zoom===1?.55:this.zoom<1?1.8:1;break;case`KeyR`:t.spec.drive===`manual`?this.shift(-1):this.select(`R`);break;case`KeyN`:t.spec.drive===`manual`?this.shift(0):this.select(`N`);break;case`KeyF`:t.spec.drive!==`manual`&&this.select(`D`);break;case`KeyP`:t.spec.drive!==`manual`&&this.select(`P`);break;case`PageUp`:t.spec.drive===`manual`?this.shift(Math.min(t.gear+1,t.spec.ratios.length)):this.select([`P`,`R`,`N`,`D`,`D`][`PRND`.indexOf(t.selector)+1]);break;case`PageDown`:t.spec.drive===`manual`?this.shift(Math.max(t.gear-1,-1)):this.select([`P`,`P`,`R`,`N`][`PRND`.indexOf(t.selector)]);break;case`KeyH`:this.examiner?.horn();break;case`Backspace`:this.recover()}}blink(e){let t=this.state;t.blink=t.blink===e?0:e,this.blinkTurned=0,this.sound.switch()}shift(e){let{car:t}=this;e>t.spec.ratios.length||t.setGear(e)}select(e){let t=this.car;t.setSelector(e)||(t.selector===`P`?t.brake<.15&&this.ui.toast(`info`,`Bremse treten zum Einlegen`,`Halte S gedrückt und wähle dann die Fahrstufe.`):this.ui.toast(`info`,`Erst ganz anhalten`,`Mit S bremsen, dann ${e===`D`?`F für vorwärts`:e===`R`?`R für rückwärts`:`P für Parken`} drücken.`))}recover(){let e=this.examiner,t=e?.edge?{edge:e.edge,dir:e.dir,s:X(e.along,5,e.edge.center.length-12)}:p2(this.net,this.mission.from);if(t.edge.prof.oneway&&(t.dir=1),!t.edge.lanes.some(e=>!e.tram))return;let n=m2(t);this.car.x=n.x,this.car.z=n.z,this.car.a=n.a,this.car.v=0,this.car.steer=0,this.overlapping=!1}tourSteps(){let{car:e,state:t,input:n}=this,r=e.spec.drive===`manual`;return[{key:`U`,text:`Anschnallen`,sub:`Drücke die Taste, die hier steht.`,done:t.belt},{key:`J`,text:`Halten: nach links schauen`,sub:`So machst du den Schulterblick, bevor du links abbiegst.`,done:t.lookL<.2},{key:`L`,text:`Halten: nach rechts schauen`,sub:`Dasselbe vor dem Rechtsabbiegen. Mit gezogener Maus schaust du frei umher.`,done:t.lookR<.2},{key:`I`,text:`Halten: in den Innenspiegel schauen`,sub:`Mit K drehst du dich ganz nach hinten um.`,done:n.has(`KeyI`)&&this.fov<48},{key:`Q`,text:`Links blinken`,sub:`Vor jedem Abbiegen und Spurwechsel.`,done:t.blink===-1},{key:`E`,text:`Rechts blinken`,sub:`Dieselbe Taste noch einmal schaltet den Blinker aus.`,done:t.blink===1},{key:`E`,text:`Blinker wieder aus`,sub:`Nach dem Abbiegen geht er meist von allein aus.`,done:t.blink===0},{key:`A  D`,text:`Lenken`,sub:`Probier das Lenkrad aus. Die Pfeiltasten gehen auch.`,done:Math.abs(e.steer)>.12},{key:`S`,text:`Halten: bremsen`,sub:`Je länger du hältst, desto stärker bremst du.`,done:e.brake>.6},...r&&!e.autoClutch?[{key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Zum Schalten und Anhalten immer die Kupplung treten.`,done:n.clutch>.9}]:[]]}roadHint(){let{car:e,state:t}=this,n=this.examiner,r=this.navi,i=r.guide,a=n.edge,o=Math.abs(e.v),s=e.spec.length/2,c=n.junction,l=(e,n,r)=>t.blink===e?this.opt.shoulder&&(e<0?t.lookL:t.lookR)>6?{key:e<0?`J`:`L`,text:`Halten: Schulterblick nach ${e<0?`links`:`rechts`}`,sub:n}:r?{key:e<0?`A`:`D`,text:`Nach ${e<0?`links`:`rechts`} lenken`,sub:n}:null:{key:e<0?`Q`:`E`,text:`${e<0?`Links`:`Rechts`} blinken`,sub:n};if(c){let t=r.current;if(!t||t.node!==c.node)return null;if(c.node.def.kind===`roundabout`){let n=t.armOut.edge.center,r=n.at(t.armOut.end===0?0:n.length);return Math.hypot(r.x-e.x,r.z-e.z)<19?l(1,`Hier aus dem Kreisverkehr heraus (${t.exit}. Ausfahrt)`,!0):{key:`A`,text:`Dem Kreis folgen`,sub:`Du nimmst die ${t.exit}. Ausfahrt.`}}return t.turn===`straight`?null:{key:t.turn===`left`?`A`:`D`,text:`Nach ${t.turn===`left`?`links`:`rechts`} abbiegen`,sub:`Lenkung loslassen, sobald du gerade in der Straße stehst.`}}if(!a)return null;let u=a.center.length,d=n.dir===1?a.armB:a.armA,f=a.lanes.find(e=>e.dir===n.dir&&!e.tram),p=(f?f.stop:u)-n.along-s,m=9+o*o/5;for(let e of a.crossings){let t=(n.dir===1?e.s:u-e.s)-e.width/2-n.along-s;if(e.kind===`zebra`&&t>0&&t<m+4&&[...e.users].some(e=>e.state===`cross`||e.wait>.3))return{key:`S`,text:o>.5?`Halten: bremsen`:`Weiter halten`,sub:`Fußgänger am Zebrastreifen haben Vorrang.`}}if(p>-.5&&p<m){if(d.ctrl===`signal`&&this.traffic.signals.state(d)!==`green`)return o>.5?{key:`S`,text:`Halten: bremsen`,sub:`Die Ampel ist nicht grün. Vor der Haltelinie stehen bleiben.`}:{key:`S`,text:`Warten, bis es grün wird`,sub:`Bremse gedrückt halten.`};if(d.ctrl===`stop`&&!this.stoppedAt(d,o,p))return{key:`S`,text:`Halten: ganz anhalten`,sub:`Stoppschild: an der Haltelinie auf 0 km/h, dann schauen.`}}let h=n.dir===1?this.traffic.gateFor(a):void 0;if(h){let e=h.s0-n.along-s;if(e>-1&&e<32)return this.traffic.vehicles.some(e=>e.lane?.edge===a&&e.lane.dir===1&&e.s>n.along&&e.s<h.s0+4)?{key:`S`,text:`Hinter der Schlange warten`,sub:`Baustelle: Es passt nur eine Seite durch. Gleich seid ihr dran.`}:h.oncoming?{key:`S`,text:o>.5?`Halten: vor der Baustelle anhalten`:`Warten`,sub:`Der Gegenverkehr hat hier Vorrang.`}:{key:`A`,text:`Frei: links am Bagger vorbei`,sub:`Langsam über die linke Seite fahren, danach mit D zurück nach rechts.`};if(n.along+s>h.s0&&n.along<h.s1)return{key:`W`,text:`Links an der Baustelle vorbei`,sub:`Danach mit D wieder auf die rechte Seite.`}}if(o*3.6>n.limit+4)return{key:`S`,text:`Bremsen`,sub:`Hier sind ${n.limit} km/h erlaubt.`};let g=r.laneHint(a,n.dir,n.lane);if(g&&p>25)return l(g.startsWith(`links`)?-1:1,`Auf die andere Spur wechseln`,!0);if(i&&i.dist<75){if(i.turn===`left`||i.turn===`right`){let e=i.turn===`left`?-1:1,t=l(e,`Gleich ${e<0?`links`:`rechts`} abbiegen: ${i.street}`,!1);if(t&&(t.key===`Q`||t.key===`E`||i.dist<32))return t;if(o*3.6>28&&i.dist<30)return{key:`S`,text:`Abbremsen vor dem Abbiegen`,sub:`Mit 15 bis 20 km/h kommst du gut um die Kurve.`}}if(i.turn===`exit`&&i.dist<45){if(t.blink)return{key:t.blink<0?`Q`:`E`,text:`Blinker aus`,sub:`Beim Einfahren in den Kreisverkehr wird nicht geblinkt.`};if(o*3.6>28)return{key:`S`,text:`Abbremsen`,sub:`Wer im Kreisverkehr ist, hat Vorfahrt.`}}if(i.turn===`arrive`&&i.dist<12+o*o/4&&this.mission.to[this.stage]!==`BAY`)return{key:`S`,text:`Halten: am Ziel anhalten`,sub:`Im blauen Kreis stehen bleiben.`}}return t.blink&&!g&&!(i&&i.dist<90&&i.turn!==`arrive`)?{key:t.blink<0?`Q`:`E`,text:`Blinker ausschalten`}:null}stopArm=null;stoppedAt(e,t,n){return t<.15&&n<3&&(this.stopArm=e),this.stopArm===e}bayPose(){let e=this.parkBay,{car:t}=this,n=t.x-e.x,r=t.z-e.z,a=n*Math.cos(e.a)+r*Math.sin(e.a),o=-n*Math.sin(e.a)+r*Math.cos(e.a),s=i(t.a-e.a),c=t.handbrake||(t.spec.drive===`manual`?!t.running&&t.gear!==0:t.selector===`P`);return{u:a,w:o,ang:s,good:Math.abs(a)<1.1&&Math.abs(o)<.5&&Math.abs(s)<.13,secured:c}}parkHint(){if(!this.parkBay||this.mission.to[this.stage]!==`BAY`)return null;let{car:e,state:t,input:n}=this,{u:r,w:i,ang:a,good:o,secured:s}=this.bayPose(),c=e.spec.drive===`manual`,l=Math.abs(e.v),u=c?e.gear<0:e.selector===`R`;if(o)return l>.05?{key:`S`,text:`Halten: anhalten`,sub:`Du stehst richtig in der Lücke.`}:s?null:c?{key:`Leertaste`,text:`Steht gut! Handbremse anziehen`,sub:`Damit ist das Einparken geschafft.`}:{key:`P`,text:`Steht gut! P einlegen`,sub:`Die Bremse (S) dabei halten. Damit ist das Einparken geschafft.`};if(!e.running||Math.abs(i)>7||r<-28||r>16||Math.abs(a)>1.3)return null;let d=l>.3?{key:`S`,text:`Halten: anhalten`,sub:`Von hier aus geht es rückwärts in die Lücke.`}:c?n.clutch<.6&&!e.autoClutch?{key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Danach mit R den Rückwärtsgang einlegen.`}:{key:`R`,text:`Rückwärtsgang einlegen`,sub:`Gleich geht es langsam rückwärts in die blaue Lücke.`}:e.brake<.15?{key:`S`,text:`Bremse treten und halten`,sub:`Danach mit R den Rückwärtsgang einlegen.`}:{key:`R`,text:`Rückwärtsgang einlegen`,sub:`Gleich geht es langsam rückwärts in die blaue Lücke.`},f=i>-.8;if(e.handbrake)return{key:`Leertaste`,text:`Handbremse lösen`};if(!u)return f&&Math.abs(r)<4?r>.9?d:{key:a<-.06?`D`:a>.06?`A`:`W`,text:`Langsam ein Stück vor`,sub:`Stell das Auto gerade und mittig in die blaue Fläche.`}:r<4.6?t.blink!==1&&r>-22?{key:`E`,text:`Rechts blinken`,sub:`Du willst rechts in die blaue Lücke.`}:{key:`W`,text:`Langsam an der Lücke vorbeifahren`,sub:`Halte neben dem Auto, das vor der Lücke steht.`}:c&&e.gear===0&&l<.3&&n.clutch>.6?{key:`R`,text:`Rückwärtsgang einlegen`,sub:`Die Kupplung weiter halten.`}:d;if(r<-1.2)return l>.3?{key:`S`,text:`Halten: anhalten`,sub:`Weit genug zurück.`}:c?{key:`1`,text:`Vorwärtsgang einlegen`,sub:`Umschalt links halten, dann 1. Ein Stück vor und gerade stellen.`}:{key:`F`,text:`Vorwärtsgang D einlegen`,sub:`Die Bremse (S) dabei halten. Ein Stück vor und gerade stellen.`};if(r>5.6)return{key:`W`,text:`Langsam rückwärts`,sub:`W ist Gas, auch rückwärts. Mit K schaust du nach hinten.`};let p=e.spec,m=i+(p.wheelbase/Math.tan(p.maxSteer)*(1-Math.cos(a))+p.wheelbase/2*Math.sin(Math.abs(a)))*1.05;return m<(e.steer<-.05?-.5:-.08)&&i<-.7&&a>-.8?{key:`D`,text:`Rückwärts und nach rechts lenken`,sub:`Ganz langsam: Das Heck schwenkt in die Lücke.`}:m<-.5&&i<-.7?{key:`W`,text:`Lenkung gerade, langsam zurück`,sub:`Noch nicht gegenlenken.`}:a<-.08?{key:`A`,text:`Gegenlenken: nach links`,sub:`Weiter langsam rückwärts, bis das Auto gerade steht.`}:{key:`S`,text:`Langsam zurück, dann anhalten`,sub:`Die Fläche wird grün, wenn du richtig stehst.`}}hint(){let{car:e,state:t,input:n}=this,r=e.spec.drive===`manual`;if(this.clutch)return this.clutch.hint(e,n);if(this.mission?.special===`exam`||!this.opt.hints)return null;let i=Math.abs(e.v);if(this.tour>=0){let e=this.tourSteps(),t=e[this.tour];if(t&&i<1)return t.done&&this.time-this.tourT>.5&&(this.tour++,this.tourT=this.time,this.sound.goodTone()),{...t,step:`${this.tour+ +!t.done} von ${e.length}`};this.tour=-1,this.ui.toast(`info`,`Alle Tasten stehen links`,`Mit Tab blendest du die Übersicht aus und ein.`)}if(!t.belt)return{key:`U`,text:`Anschnallen`};{let e=this.parkHint();if(e)return e;if(this.parkBay&&this.mission.to[this.stage]===`BAY`&&this.bayPose().good)return null}if(!e.running)return e.cranking>0?null:r&&!e.autoClutch?n.clutch<.6?{key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Nur mit getretener Kupplung lässt sich der Motor starten.`}:{key:`T`,text:`Motor starten`,sub:`Die Kupplung weiter halten.`}:!r&&e.spec.drive===`auto`&&e.selector!==`P`&&e.selector!==`N`?e.brake<.15?{key:`S`,text:`Bremse treten und halten`,sub:`Danach mit P die Parkstufe einlegen, dann starten.`}:{key:`P`,text:`Parkstufe einlegen`,sub:`Die Bremse (S) weiter halten.`}:{key:`T`,text:e.spec.drive===`ev`?`Fahrbereitschaft einschalten`:`Motor starten`};if((this.dark>.33||this.wet>.5)&&!t.low)return{key:`B`,text:`Abblendlicht einschalten`};if(this.wet>.4&&this.wiper===0)return{key:`O`,text:`Scheibenwischer einschalten`};if(!r&&e.selector===`R`)return i>.5?{key:`S`,text:`Halten: bremsen`,sub:`Du fährst rückwärts. Für vorwärts erst anhalten, dann F drücken.`}:{key:`F`,text:`Wieder vorwärts fahren`,sub:`Rückwärtsgang ist drin. W fährt jetzt rückwärts.`};if(r&&e.gear<0)return i>.5?{key:`S`,text:`Halten: bremsen`,sub:`Du fährst rückwärts. Für vorwärts anhalten, Umschalt links halten, dann 1.`}:{key:`1`,text:`Wieder vorwärts fahren`,sub:`Umschalt links halten, 1 drücken. W fährt jetzt rückwärts.`};if(i>2)return e.handbrake?{key:`Leertaste`,text:`Handbremse lösen`}:r&&!e.autoClutch&&e.gear>0&&n.clutch<.5&&(e.rpm<1e3||e.brake>.1&&e.rpm<1300)?{key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Sonst geht der Motor aus.`}:this.roadHint()||(r&&!e.autoClutch&&e.gear>0&&e.gear<e.spec.ratios.length&&e.rpm>e.spec.redline*.62?{key:String(e.gear+1),text:`In den ${e.gear+1}. Gang schalten`,sub:`Vom Gas, Umschalt links halten, Zahl drücken, Umschalt loslassen.`}:r&&e.gear>1&&e.rpm<1150&&n.clutch<.1?{key:String(e.gear-1),text:`Zurück in den ${e.gear-1}. Gang`,sub:`Umschalt links halten, Zahl drücken, Umschalt loslassen.`}:null);{let t=this.roadHint();if(t&&t.key!==`A`&&t.key!==`D`&&this.examiner.time>5&&(!r||e.gear!==0||t.text.startsWith(`W`)))return t}return r?e.gear===0?n.clutch<.6&&!e.autoClutch?{key:`Umschalt links`,text:`Halten: Kupplung treten`,sub:`Danach mit 1 den ersten Gang einlegen.`}:{key:`1`,text:`Ersten Gang einlegen`,sub:`Umschalt links dabei weiter halten.`}:e.handbrake?{key:`Leertaste`,text:`Handbremse lösen`}:n.clutch>.6?{key:`W`,text:`Halten: etwas Gas`,sub:`Dann Umschalt links loslassen, das Auto rollt an.`}:this.examiner&&this.examiner.time<60?{key:`W`,text:`Gas geben`}:null:e.selector===`P`||e.selector===`N`?e.brake<.15?{key:`S`,text:`Bremse treten und halten`,sub:`Erst mit getretener Bremse lässt sich ein Gang einlegen.`}:{key:`F`,text:`Vorwärtsgang D einlegen`,sub:`Die Bremse (S) dabei weiter halten.`}:e.handbrake?{key:`Leertaste`,text:`Parkbremse lösen`}:this.examiner&&this.examiner.time<40?{key:`W`,text:`Losfahren`}:null}update(e){this.frame++,this.time+=e,this.fps+=(1/Math.max(e,.001)-this.fps)*.03,this.mode===`drive`||this.mode===`done`?this.drive(e):this.mode===`menu`&&(this.traffic?.step(Math.min(e,.05)),this.orbit+=e*.09),this.picture(e)}drive(e){let{car:t,input:n,state:r,sound:i}=this,a=this.traffic,o=this.examiner;n.step(e,Math.abs(t.gear)===1&&Math.abs(t.v)<2.5);let s=t.x,c=t.z,l=t.a,u=t.clutchPedal,d=this.mode===`done`;t.autoClutch=this.opt.autoClutch&&!this.clutch,t.step(e,{gas:d?0:n.gas,brake:d?.6:n.brake,clutch:d?1:n.clutch,steer:d||this.clutch?0:n.steer,analogSteer:n.analog}),t.spec.drive===`manual`&&(u<.5&&t.clutchPedal>=.5&&i.clutch(!0),u>.15&&t.clutchPedal<=.15&&i.clutch(!1)),this.collide(s,c,l,e),Object.assign(this.player,{x:t.x,z:t.z,a:t.a,v:t.v,blink:r.hazard?0:r.blink}),a.step(Math.min(e,.05)),d||(o.step(e),this.navi.step(e,(o.edge&&o.junction,o.edge),o.dir,o.along,!!o.junction||!this.net.locate(t.x,t.z,8)),this.clutch&&this.practise(e,t.events.includes(`stall`),t.events.includes(`grind`)),this.progress(e));for(let e of t.events)switch(e){case`stall`:i.stall(),this.jolt=1;break;case`grind`:i.grind();break;case`shift`:i.gear(t.spec.id===`falke`);break;case`clunk`:i.selector();break;case`autoshift`:i.autoshift();break;case`start`:t.spec.drive===`ev`&&i.evStart();break;case`stop`:t.spec.drive===`ev`?i.evStop():i.engineOff();break;case`startfail`:this.ui.toast(`info`,`Motor startet nur in P oder N`);break;case`handbrake`:i.handbrake(t.handbrake,t.spec.drive!==`manual`)}t.events.length=0,r.blink&&(t.steer*r.blink>.12&&Math.abs(t.v)>.5?this.blinkTurned=1:this.blinkTurned&&Math.abs(t.steer)<.03&&(r.blink=0,this.blinkTurned=0,i.switch()));let f=this.flash()&&(r.blink!==0||r.hazard);f!==this.lastBlinkOn&&(i.tick(f),this.lastBlinkOn=f),t.abs&&(this.absT-=e,this.absT<0&&(i.abs(),this.absT=.07)),!r.belt&&t.running&&Math.abs(t.v)>2&&(this.beltT-=e,this.beltT<0&&(i.beltWarn(),this.beltT=.9));for(let t of a.vehicles)t.kind===`tram`&&t.dwell>0&&t.dwell<2.05&&t.dwell+e>=2.05&&t.served&&i.tramDoors(t.x,t.z);let p=o.edge,m=p?p.center.project(t.x,t.z):null;i.outside=this.view===`outside`,i.update({rpm:t.rpm,load:t.load,on:t.running,v:t.v,slip:t.slip,spin:t.wheelspin*.7,brake:t.brake,wet:this.wet,x:t.x,z:t.z,a:t.a,lookA:t.a-this.lookYaw,traffic:a,horn:n.has(`KeyH`)&&!d,rough:m&&p&&Math.abs(m.lat)>p.hw+.4?.7:0,cobble:!!p&&(p.def.cls===`tramstr`||p.def.cls===`einbahn`)})}flash(){return this.time%.74<.38}box(){let e=this.car;return{x:e.x,z:e.z,a:e.a,hl:e.spec.length/2-.05,hw:e.spec.width/2-.03}}collide(e,t,n,r){let{car:i}=this,a=this.box(),o=Math.cos(a.a),s=Math.sin(a.a),c=(e,t,n)=>{let r=e-a.x,i=t-a.z,c=Math.abs(r*o+i*s)-a.hl,l=Math.abs(-r*s+i*o)-a.hw;return Math.hypot(Math.max(c,0),Math.max(l,0))<n&&!(c>n||l>n)},l=null,u=this.town.near(i.x,i.z);(u.discs.some(e=>c(e.x,e.z,e.r))||u.boxes.some(e=>u3(a,e)))&&(l=`thing`);let d=(e,t,n,r,i)=>Math.hypot(e-a.x,t-a.z)<r/2+a.hl+.5&&u3(a,{x:e,z:t,a:n,hl:r/2-.08,hw:i/2-.06});if(!l){for(let e of this.parked)if(d(e.x,e.z,e.a,v2[e.kind][0],v2[e.kind][1])){l=`car`;break}}let f=0;if(!l)for(let e of this.traffic.vehicles){if(e.kind===`tram`)for(let t of[-10,0,10]){let n=this.traffic.ahead(e,t,0,{x:0,z:0,a:0});d(n.x,n.z,n.a,10,2.4)&&(l=`car`,f=e.v)}else d(e.x,e.z,e.a,e.length,e.width)&&(l=(e.kind===`bike`&&Math.abs(i.v),`car`),f=e.v,e.kind===`bike`&&Math.abs(i.v)>2.5&&this.hitPerson());if(l)break}for(let r of this.traffic.people)c(r.x,r.z,.22)&&(Math.abs(i.v)>1.4?(this.hitPerson(),r.v=0):Math.abs(i.v)>.1&&(i.x=e,i.z=t,i.a=n,i.v=0));if(l&&!this.overlapping){let r=Math.abs(i.v);if(i.x=e,i.z=t,i.a=n,i.v*=-.18,i.yawRate=0,this.jolt=X(r/5,.2,1.6),r>.35&&(r>2.2||f>2?this.sound.crash(X((r+f)/9,.25,1.2)):this.sound.bump(.9),this.mode===`drive`)){let e=l===`car`&&(r>1.2||f>1)?`unfall`:`rempler`;this.examiner.fault(e,`mit ${Math.round(r*3.6)} km/h`),r>8&&this.mission.special!==`free`&&this.end(!1,`Schwerer Unfall`)}}if(l){this.box(),this.overlapping=!1;let e=this.box();if(u.boxes.some(t=>u3(e,t)))this.overlapping=!0;else for(let t of this.traffic.vehicles)t.kind!==`tram`&&Math.hypot(t.x-e.x,t.z-e.z)<9&&u3(e,{x:t.x,z:t.z,a:t.a,hl:t.length/2-.08,hw:t.width/2-.06})&&(this.overlapping=!0)}else this.overlapping=!1}hitPerson(){this.mode===`drive`&&(this.sound.bump(1),this.examiner.fault(`personenschaden`),this.end(!1,`Du hast eine Person angefahren`))}progress(e){let{car:t,mission:n,spec:r}=this,i=n,a=this.navi,o=this.examiner;if(i.special===`exam`){if(o.entries.some(e=>v3.includes(e.id)))return this.end(!1,`Schwerer Fahrfehler`);if(o.points>i.max)return this.end(!1,`Zu viele Fehlerpunkte`)}let s=i.to[this.stage];if(this.parkBay&&s===`BAY`){let{w:n,good:r,secured:i}=this.bayPose();this.bayMark.material.color.set(r?3523684:3112447),r&&Math.abs(t.v)<.05?(this.finishT+=e,this.finishT>.6&&!i&&this.finishT%6<.6+e&&this.finishT%6>=.6&&this.ui.toast(`info`,`Steht gut! Jetzt sichern.`,t.spec.drive===`manual`?`Handbremse anziehen (Leertaste)`:`P einlegen`),i&&this.finishT>.5&&(this.note=`Abstand zur Mitte der Lücke: ${Math.round(Math.abs(n)*100)} cm`,this.end(!0,`Eingeparkt`))):this.finishT=0}else a.target&&this.marker.visible&&(Math.hypot(t.x-this.marker.position.x,t.z-this.marker.position.z)<9&&Math.abs(t.v)<.15?(this.finishT+=e,this.finishT>.6&&(this.finishT=0,this.stage++,this.sound.say(`n_ziel`),i.special===`free`?(this.ui.toast(`good`,`Ziel erreicht`,`Mit M suchst du dir ein neues aus.`),this.sound.goodTone(),this.setDestination(null)):this.stage>=i.to.length?this.end(!0,`Ziel erreicht`):(this.ui.toast(`good`,`Ziel ${this.stage} von ${i.to.length} erreicht`,`Weiter geht es zum nächsten Ziel.`),this.sound.goodTone(),this.nextTarget()))):this.finishT=0);if(r.t+=e,i.special===`brake`&&this.brakeDrill(e),i.special===`ball`&&this.ballEvent(e),i.special===`ambulance`){let e=this.traffic.vehicles.find(e=>e.siren);!this.wasSiren&&o.time>9&&Math.abs(t.v)>5&&!o.junction&&this.traffic.callAmbulance()&&(this.wasSiren=!0,this.opt.coach&&this.sound.say(`c_rettung`,!0),this.ui.toast(`info`,`Rettungswagen von hinten`,`Rechts heranfahren, langsam werden, vorbeilassen.`)),e&&this.spec.step===0&&(e.x-t.x)*Math.cos(t.a)+(e.z-t.z)*Math.sin(t.a)>14&&(this.spec.step=1,this.ui.toast(`good`,`Gut Platz gemacht`),this.opt.coach&&this.sound.say(`c_rettunggut`))}}practise(e,t,n){let{car:r,clutch:a}=this,o=p2(this.net,this.mission.from),s=o.edge.center,c=s.project(r.x,r.z),l=o.dir===1?c.s:s.length-c.s,u=m2(o);if(l>s.length-30||Math.abs(c.lat)>o.edge.hw+.5||Math.cos(u.a-r.a)<.5){let e=l>s.length-30;r.x=u.x,r.z=u.z,r.a=u.a,r.steer=0,e||(r.v=0),this.examiner.edge=null,this.examiner.junction=null}let d=m2({...o,s:X(o.dir===1?s.project(r.x,r.z).s:s.length-s.project(r.x,r.z).s,1,s.length-1)}),f=Math.min(1,e*3)*Math.min(1,Math.abs(r.v));r.a+=i(d.a-r.a)*f,r.x+=(d.x-r.x)*f,r.z+=(d.z-r.z)*f,a.step(e,r,this.input,t,n),a.finished&&(this.note=a.stalls?`Abgewürgt: ${a.stalls}-mal. Mit jeder Übung wird es weniger.`:`Kein einziges Mal abgewürgt. Stark!`,this.end(!0,`Du kannst jetzt schalten`))}brakeDrill(e){let t=this.spec,{car:n}=this,r=n.v*3.6;if(t.step===0)r>45&&(t.step=1,t.t=-.8-this.raf()*1.6);else if(t.step===1)r<40?t.step=0:t.t>0&&(t.step=2,t.t=0,t.from=n.v,t.react=0,t.bx=n.odometer,this.ui.big(`BREMSEN!`,1100),this.sound.say(`c_bremsen`,!0),this.sound.chime());else if(t.step===2){if(!t.react&&n.brake>.2&&(t.react=t.t),n.v<.1){let e=n.odometer-t.bx,r=t.react>0&&t.react<1.1&&e<(t.from*3.6)**2/100+t.from*1.1,i=`Reaktion ${t.react.toFixed(2).replace(`.`,`,`)} s · Anhalteweg ${e.toFixed(1).replace(`.`,`,`)} m aus ${Math.round(t.from*3.6)} km/h`;this.ui.toast(r?`good`:`info`,r?`Gute Bremsung (${t.n+1} von 3)`:`Das geht schneller`,i),r&&(t.n++,t.dists.push(e),this.opt.coach&&this.sound.say(`c_bremsgut`)),t.step=t.n>=3?9:0,t.n>=3&&(this.note=`Kürzester Anhalteweg: ${Math.min(...t.dists).toFixed(1).replace(`.`,`,`)} m`,this.end(!0,`Drei gute Bremsungen`))}else t.t>5&&(t.step=0,this.ui.toast(`info`,`Nicht gebremst`,`Auf Kommando voll auf die Bremse (S halten).`))}}ballEvent(e){let t=this.spec,{car:n}=this,r=this.examiner,i=r.edge;if(t.step===0&&i?.def.school&&!r.junction&&r.along>34&&r.along<i.center.length-60&&n.v>4){let e=r.along+n.spec.length/2+X(n.v*2.1,14,24),a=r.dir===1?e:i.center.length-e,o=r.dir,s=i.outer-1,c=i.center.at(a,o*s),l=i.center.at(a,-o*s);t.step=1,t.t=0,t.bx=c.x,t.bz=c.z,t.ba=Math.atan2(l.z-c.z,l.x-c.x),this.ball.visible=!0,t.kid=null,t.from=a,t.n=o}else if(t.step===1){let n=Math.max(1.2,5-t.t*.7);if(t.bx+=Math.cos(t.ba)*n*e,t.bz+=Math.sin(t.ba)*n*e,this.ball.position.set(t.bx,.14+Math.abs(Math.sin(t.t*5))*.35*Math.exp(-t.t),t.bz),this.ball.rotation.x+=e*9,t.t>1&&!t.kid){let e=i?i.outer-1:6,n=this.net.edges.find(e=>e.def.school);t.kid=this.traffic.addRunner(new s([n.center.at(t.from,t.n*e),n.center.at(t.from,-t.n*e)])),this.opt.coach&&this.sound.say(`c_kind`,!0)}t.t>5.5&&(t.step=2,this.ball.visible=!1,this.ui.toast(`good`,`Gut reagiert`,`Rollt ein Ball auf die Straße, kommt meist ein Kind hinterher.`),this.opt.coach&&this.sound.say(`c_kindgut`))}}end(e,t){if(this.mode!==`drive`)return;let n=this.mission,r=this.examiner,i=e&&r.points<=n.max;this.mode=`done`,this.input.enabled=!1,this.ui.finish({mission:n,passed:i,points:r.points,entries:r.entries,good:r.good,km:this.car.odometer/1e3,seconds:r.time,reason:e&&!i?`Zu viele Fehlerpunkte`:t,note:this.note}),i?this.sound.success():this.sound.fail(),this.opt.coach&&n.special!==`free`&&this.sound.say(i?n.special===`exam`?`c_bestanden`:`c_gut`:`c_durchgefallen`)}picture(e){let{car:t,hero:n,pit:r,camera:i,state:a,input:o}=this,s=this.mode!==`menu`&&this.view===`inside`,c=this.bob;this.jolt=Math.max(0,this.jolt-e*3),c.vz+=(X(t.accel,-9,6)*.0045*70-c.z*70-c.vz*9)*e,c.z+=c.vz*e,c.vx+=(X(t.lateral,-8,8)*.0042*70-c.x*70-c.vx*9)*e,c.x+=c.vx*e;let l=this.jolt*Math.sin(this.time*60)*.012+(t.running&&t.spec.drive!==`ev`?Math.sin(this.time*t.rpm*.05)*6e-4*X(1.4-t.rpm/1500,0,1):0);n.root.position.set(t.x,this.mode===`menu`?.12:Math.abs(t.v)>3&&this.examiner?.edge?.def.cls===`tramstr`?Math.sin(this.time*47)*.0022:0,t.z),n.root.rotation.set(c.z+l,Ev(t.a),c.x*.9,`YXZ`),n.steer.forEach(e=>e.rotation.y=-t.steer),n.wheels.forEach(n=>n.rotation.x-=t.v/t.spec.wheelR*e),n.upper.visible=!s,r.root.visible=s;let u=this.flash();if(n.setLights({low:a.low,high:a.high,brake:t.brake>.05,reverse:t.reversing&&t.running,left:u&&(a.blink===-1||a.hazard),right:u&&(a.blink===1||a.hazard)}),s){if(r.wheel.rotation.z=-t.steer*t.spec.steerRatio*.62,r.stalk.rotation.z=Z(r.stalk.rotation.z,a.blink*-.16,Math.min(1,e*14)),t.spec.drive===`manual`){let n=t.gear,i=n<=0?n<0?-1.6:0:Math.floor((n-1)/2)-1,a=n===0?0:n<0||n%2?-1:1;r.lever.rotation.z=Z(r.lever.rotation.z,-i*.17,Math.min(1,e*12)),r.lever.rotation.x=Z(r.lever.rotation.x,a*.2,Math.min(1,e*12))}else r.lever.rotation.x=Z(r.lever.rotation.x,(`PRND`.indexOf(t.selector)-1.5)*.12,Math.min(1,e*10));r.pedals.clutch&&(r.pedals.clutch.rotation.x=t.clutchPedal*.4),r.pedals.brake.rotation.x=t.brake*.3,r.pedals.gas.rotation.x=t.gas*.3,r.handbrake&&(r.handbrake.rotation.x=Z(r.handbrake.rotation.x,t.handbrake?.42:0,Math.min(1,e*14)));let n=[0,.42,.85][this.wiper];if(this.wiper||this.wipePh>0){let t=this.wipePh;this.wipePh+=e*(n||.6)*(this.wiper===1&&this.wipePh>=1?0:1.4),t===0&&this.sound.wiper(),this.wipePh>=1&&(this.wipePh=this.wiper===1?this.wipePh:0,this.wiper===1&&(this.wipePh+=e*.45,this.wipePh>1.5&&(this.wipePh=0)))}let i=this.wipePh>0&&this.wipePh<1?Math.sin(this.wipePh*Math.PI):0;r.wipers.forEach(e=>e.rotation.z=-i*1.85);let o=this.wsMat.uniforms;if(o.time.value=this.time,o.wet.value=this.wet,o.dark.value=this.dark,i>.5?o.since.value=0:o.since.value+=e,this.frame%2==0){let e=this.clusterC;(function(e,t,n,r,i){let{car:a,state:o}=i,s=r.dials,c=Math.abs(a.v)*3.6,l=a.spec.drive===`ev`,u=a.running||a.cranking>0;e.fillStyle=s.bg,e.fillRect(0,0,t,n);let d=(t,n=600)=>{e.font=`${n} ${t}px ${s.font}`};e.textBaseline=`middle`;let f=(t,n,r,i,a=s.ink,o=`center`,c=600)=>{e.fillStyle=a,e.textAlign=o,d(i,c),e.fillText(t,n,r)},p=r4(a),m=e=>{f(p,e,n*.42,n*.3,r.glow),f(`${i.temp}°C`,e,n*.64,n*.085,s.ink,`center`,500),f(i.clock,e,n*.74,n*.085,s.ink,`center`,500),f(`${(a.odometer/1e3).toFixed(1).replace(`.`,`,`)} km`,e,n*.84,n*.075,s.ink,`center`,400)};if(r.cluster===`round`)t4(e,r,t*.62,n*.53,n*.45,c,200,20,2,`km/h`),t4(e,r,t*.2,n*.55,n*.34,a.rpm,7e3,1e3,2,`×1000/min`,a.spec.redline,1e3),f(p,t*.62,n*.86,n*.13,r.glow),f(i.clock,t*.2,n*.87,n*.075);else if(r.cluster===`sport`){t4(e,r,t*.5,n*.53,n*.47,a.rpm,8e3,1e3,5,``,a.spec.redline,1e3),f(String(Math.round(c)),t*.5,n*.72,n*.21),f(`km/h`,t*.5,n*.88,n*.07,`#aaa`),f(p,t*.86,n*.42,n*.38,a.rpm>a.spec.redline*.93?T2:s.ink),f(`GANG`,t*.86,n*.66,n*.07,`#888`),f(i.clock,t*.14,n*.38,n*.1),f(`${i.temp}°C`,t*.14,n*.52,n*.09,`#aaa`),f(`${(a.odometer/1e3).toFixed(1).replace(`.`,`,`)} km`,t*.14,n*.65,n*.08,`#aaa`);let o=X((a.rpm-4200)/(a.spec.redline-4200),0,1)*10;for(let r=0;r<10;r++)e.fillStyle=r<o?r>7?T2:r>4?e4:w2:`#222`,e.fillRect(t*.5+(r-5)*t*.028,n*.012,t*.024,n*.035)}else if(r.cluster===`classic`||r.cluster===`wide`){let i=r.cluster===`wide`,o=a.spec.fuel===`Diesel`?5e3:7e3;if(i){let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`#2a1708`),r.addColorStop(.5,`#0b0a0a`),r.addColorStop(1,`#2a1708`),e.fillStyle=r,e.fillRect(0,0,t,n)}t4(e,r,t*.21,n*.54,n*.43,a.rpm,o,1e3,i?4:2,`×1000/min`,a.spec.redline,1e3),t4(e,r,t*.79,n*.54,n*.43,c,i?260:240,i?40:20,2,`km/h`),m(t*.5),f(`${Math.round(c)}`,t*.79,n*.86,n*.12)}else if(r.cluster===`tablet`){f(String(Math.round(c)),t*.36,n*.5,n*.5,s.ink,`center`,700),f(`km/h`,t*.36,n*.82,n*.1,`#7fa39d`);let o=X(a.power/(a.spec.ps*.735),-.6,1);e.lineWidth=n*.05,e.lineCap=`round`,e.strokeStyle=`#1e3331`,e.beginPath(),e.arc(t*.36,n*.52,n*.44,2.6,6.8),e.stroke(),e.strokeStyle=o<0?w2:r.glow,e.beginPath(),o<0?e.arc(t*.36,n*.52,n*.44,3.6+o*1.6,3.6):e.arc(t*.36,n*.52,n*.44,3.6,3.6+o*3.2+.01),e.stroke(),f(p,t*.82,n*.34,n*.3,r.glow,`center`,700),i4(e,t*.72,n*.56,t*.2,n*.13,a.soc),f(`${Math.round(a.soc*100)} %`,t*.82,n*.78,n*.1),f(i.clock,t*.82,n*.91,n*.08,`#7fa39d`)}else{f(String(Math.round(c)),t*.24,n*.5,n*.6,s.ink,`center`,600),f(`km/h`,t*.24,n*.86,n*.11,`#8ea2bf`);let o=t*.4,l=t*.34,u=n*.44,d=o+l*.25;e.fillStyle=`#131a26`,e.fillRect(o,u,l,n*.1);let m=X(a.power/(a.spec.ps*.735),-.33,1);e.fillStyle=m<0?w2:r.glow,e.fillRect(m<0?d+m*l*.75:d,u,Math.abs(m)*l*.75,n*.1),e.fillStyle=`#fff`,e.fillRect(d-1,u-n*.04,2,n*.18),f(`${Math.round(a.power)} kW`,o+l/2,n*.7,n*.13,`#b9c8de`),i4(e,t*.8,n*.66,t*.15,n*.14,a.soc),f(`${Math.round(a.soc*100)} %`,t*.875,n*.91,n*.1,`#b9c8de`),f(p,t*.875,n*.38,n*.36,s.ink),f(i.clock,o+l/2,n*.9,n*.1,`#8ea2bf`)}let h=n*.1,g=r.cluster===`sport`?n*.12:n*.09,_=(o.blink===-1||o.hazard)&&i.flash,v=(o.blink===1||o.hazard)&&i.flash,y=r.cluster===`round`?.4:.5;n4(e,t*.05,g,h*1.35,`left`,_,w2),n4(e,t*.95,g,h*1.35,`right`,v,w2);let b=r.cluster===`sport`?[.12,.17,.22,.27,.73,.78,.83,.88]:r.cluster===`round`?[.31,.355,.4,.445,.85,.9,.85,.9]:[y-.16,y-.11,y-.06,y-.01,y+.04,y+.09,y+.14,y+.19];[[`low`,o.low,w2],[`high`,o.high,E2],[`belt`,!o.belt,T2],[`park`,a.handbrake||a.selector===`P`&&a.spec.drive!==`manual`,T2],[`abs`,a.abs,e4],[l?`ready`:`batt`,l?a.running:!a.running&&u!==a.running,l?w2:T2],[l?`batt`:`oil`,!a.running,T2]].forEach(([i,a,o],s)=>n4(e,t*b[s],r.cluster===`round`?s>5?n*.92:s>3?n*.8:g:g,h,i,a,o)),i.limit&&c>i.limit+3&&(e.strokeStyle=T2,e.lineWidth=n*.02,e.globalAlpha=i.flash?1:.4,e.strokeRect(1,1,t-2,n-2),e.globalAlpha=1)})(e.getContext(`2d`),e.width,e.height,r.theme,{car:t,state:a,flash:u,limit:this.examiner?.limit??0,dist:0,clock:this.clock(),temp:this.wet?9:this.dark>.5?12:21}),this.clusterT.needsUpdate=!0}if(this.frame%5==0&&this.navi){let e=this.screenC;(function(e,t,n,r,i,a,o,s,c,l){let u=s?`#10161f`:`#e9ebe4`,d=s?`#18212d`:`#d3dfc3`,f=s?`#3b4a5e`:`#ffffff`,p=s?`#0a0e14`:`#c2c4bd`,m=s?`#c8d4e4`:`#3b434c`;e.fillStyle=u,e.fillRect(0,0,t,n);let h=t*.5,g=n*.72,_=n/100*c;e.save(),e.translate(h,g),e.rotate(-a.a-Math.PI/2),e.scale(_,_),e.translate(-a.x,-a.z),e.fillStyle=d;for(let t of r.edges)if(t.def.use===`feld`||t.def.use===`villen`){let n=t.center.at(t.center.length/2);Math.hypot(n.x-a.x,n.z-a.z)<300&&(e.beginPath(),e.arc(n.x,n.z,45,0,7),e.fill())}let v=t=>{e.beginPath();for(let n=0;n<t.xs.length;n++)n?e.lineTo(t.xs[n],t.zs[n]):e.moveTo(t.xs[n],t.zs[n])},y=r.edges.filter(e=>e.center.project(a.x,a.z).d<210/c);e.lineCap=`round`,e.lineJoin=`round`;for(let t of[0,1])for(let n of y)v(n.full),e.strokeStyle=t?n.def.cls===`gleis`?`#8a6f8f`:f:p,e.lineWidth=n.def.cls===`gleis`?2:Math.max(5,n.hw*1.25)+(t?0:2),e.stroke();for(let t of y)t.prof.tram&&(v(t.full),e.strokeStyle=`#b06ab0`,e.lineWidth=.8,e.stroke());i.line.length&&(e.beginPath(),i.line.forEach((t,n)=>n?e.lineTo(t.x,t.z):e.moveTo(t.x,t.z)),e.strokeStyle=s?`#1c4fa8`:`#1f5fd0`,e.lineWidth=6.4,e.stroke(),e.strokeStyle=l,e.lineWidth=4.4,e.stroke()),e.fillStyle=m,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 6px "Inter Variable",Arial`;for(let t of y){if(t.def.cls===`gleis`||t.center.length<45)continue;let n=t.center.at(t.center.length/2),r=n.a;Math.cos(r-a.a-Math.PI/2)<0&&(r+=Math.PI),e.save(),e.translate(n.x,n.z),e.rotate(r),e.lineWidth=1.6,e.strokeStyle=f,e.strokeText(t.def.name,0,0),e.fillText(t.def.name,0,0),e.restore()}if(i.target){let t=i.target.edge.lanes.filter(e=>e.dir===i.target.dir&&!e.tram).pop().path.at(i.target.s);e.fillStyle=`#e0392b`,e.beginPath(),e.arc(t.x,t.z,4,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(t.x,t.z,1.6,0,7),e.fill()}e.restore(),e.save(),e.translate(h,g),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(0,-n*.065),e.lineTo(n*.05,n*.05),e.lineTo(0,n*.025),e.lineTo(-n*.05,n*.05),e.closePath(),e.fill(),e.fillStyle=`#e0392b`,e.scale(.72,.72),e.fill(),e.restore();let b=i.guide;if(b){let r=n*.24;e.fillStyle=s?`#0d2a55`:`#174a94`,e.fillRect(0,0,t,r),document.createElement(`canvas`),a4(e,r*.62,r*.52,r*.95,b.turn,b.exit),e.fillStyle=`#fff`,e.textAlign=`left`,e.textBaseline=`middle`,e.font=`700 ${r*.42}px "Inter Variable",Arial`,e.fillText(o4(b.dist),r*1.25,r*.33),e.font=`500 ${r*.26}px "Inter Variable",Arial`,e.fillText(b.turn===`arrive`?`Ziel: `+b.street:b.street,r*1.25,r*.74,t-r*1.4)}if(i.target&&(e.fillStyle=s?`rgba(10,16,24,.85)`:`rgba(255,255,255,.88)`,e.fillRect(0,n*.89,t*.36,n*.11),e.fillStyle=m,e.textAlign=`left`,e.textBaseline=`middle`,e.font=`600 ${n*.062}px "Inter Variable",Arial`,e.fillText(`noch ${o4(i.remaining)}`,t*.025,n*.947)),o){let r=t*.91,i=n*.86,a=n*.095;e.fillStyle=`#fff`,e.beginPath(),e.arc(r,i,a,0,7),e.fill(),e.strokeStyle=`#c1121c`,e.lineWidth=a*.24,e.beginPath(),e.arc(r,i,a*.86,0,7),e.stroke(),e.fillStyle=`#111`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${a*(o>99?.72:.95)}px "Inter Variable",Arial`,e.fillText(String(o),r,i+a*.05)}})(e.getContext(`2d`),e.width,e.height,this.net,this.navi,t,this.examiner.limit,this.dark>.4,this.zoom,this.dark>.4?`#5a9bff`:`#4b8ff5`),this.screenT.needsUpdate=!0}}if(n.root.updateMatrixWorld(!0),this.mode===`menu`){let e=innerWidth>900,n=t.spec.length*2.1;i.fov=38;let r=t.x,a=t.z;i.position.set(r+Math.cos(this.orbit)*n,2,a+Math.sin(this.orbit)*n),i.up.set(0,1,0),i.lookAt(r,.72,a),e&&i.setViewOffset(innerWidth,innerHeight,0,innerHeight*.04,innerWidth,innerHeight),i.near=.2,i.updateProjectionMatrix()}else if(s){i.view?.enabled&&i.clearViewOffset();let s=0,u=-.075,d=68;o.has(`KeyJ`)?(s=1.12,u=-.1):o.has(`KeyL`)?(s=-1.2,u=-.1):o.has(`KeyK`)?(s=(t.reversing,-2.62),u=-.08):o.has(`KeyI`)&&(s=-.5,u=.13,d=38);let f=Math.min(1,e*9);this.lookYaw+=(s+o.mouseYaw-this.lookYaw)*(o.dragging?1:f),this.lookPitch+=(u+o.mousePitch-this.lookPitch)*(o.dragging?1:f),this.fov+=(d-this.fov)*f,this.lookYaw>.75&&(a.lookL=0),this.lookYaw<-.8&&(a.lookR=0);let p=Math.max(0,Math.abs(this.lookYaw)-1.6)*.14,m=r.eye,h=new K(m.x+p*1.2-c.x*.35,m.y+l*.4-c.z*.1,m.z-c.z*.55);i.position.copy(h.applyMatrix4(n.root.matrixWorld)),i.quaternion.copy(n.root.quaternion).multiply(new hn().setFromEuler(new yr(this.lookPitch-c.z*.4,this.lookYaw,0,`YXZ`))),i.fov=innerWidth<innerHeight?this.fov*1.25:this.fov,i.near=.03,i.updateProjectionMatrix()}else{i.view?.enabled&&i.clearViewOffset();let e=t.a+Math.PI-o.mouseYaw+(o.has(`KeyJ`)?1.4:o.has(`KeyL`)?-1.4:o.has(`KeyK`)?Math.PI:0),n=t.spec.length*1.5;i.position.set(t.x+Math.cos(e)*n,2.5+t.spec.height*.3,t.z+Math.sin(e)*n),i.lookAt(t.x,1.1,t.z),i.fov=55,i.near=.1,i.updateProjectionMatrix()}if(this.sky.follow(n.root.position),this.sky.dome.material.uniforms.time.value=this.time,this.fleet.update(this.traffic,this.parked,i.position,this.time,this.dark,this.wet),this.traffic){let e=Math.floor(this.traffic.signals.time*4);e!==this.sigT&&(this.sigT=e,this.town.updateSignals(this.traffic.signals))}if(this.marker.visible){let e=this.marker.getObjectByName(`pin`);e.position.y=4.6+Math.sin(this.time*3)*.25,e.rotation.y=this.time*1.4}this.rain.mesh.position.set(i.position.x,0,i.position.z);let d=this.rain.mesh.material;d.uniforms.time.value=this.time,d.uniforms.op.value=.34*this.wet*(1-this.dark*.6),d.uniforms.vel.value.set(Math.cos(t.a)*t.v,0,Math.sin(t.a)*t.v);let f=a.low&&this.mode!==`menu`;this.spot.intensity=f?(a.high?1500:560)*X(this.dark*1.3,.05,1):0,this.spot.angle=a.high?.5:.62;let p=Math.cos(t.a),m=Math.sin(t.a);if(this.spot.position.set(t.x+p*1.9,.75,t.z+m*1.9),this.spot.target.position.set(t.x+p*20-m*.8,a.high?.7:-.6,t.z+m*20+p*.8),this.frame%10==0){let e=this.dark>.4?[...this.town.lamps].sort((e,n)=>(e.x-t.x-p*8)**2+(e.z-t.z-m*8)**2-(n.x-t.x-p*8)**2-(n.z-t.z-m*8)**2):[];this.lampsL.forEach((t,n)=>{e[n]?(t.position.copy(e[n]),t.position.y-=.4,t.intensity=90*this.dark):t.intensity=0})}s&&this.mirrors();let h=this.opt.quality===2?null:this.cull(this.opt.quality?480:260);this.renderer.shadowMap.autoUpdate=!0,this.renderer.render(this.scene,i),h?.()}cull(e){let t=new K,n=[];return this.town.group.traverse(r=>{let i=r.geometry;i&&r.visible&&r.name!==`grass`&&!r.isInstancedMesh&&(i.boundingSphere||i.computeBoundingSphere(),t.copy(i.boundingSphere.center).applyMatrix4(r.matrixWorld),Math.hypot(t.x-this.car.x,t.z-this.car.z)-i.boundingSphere.radius>e&&(r.visible=!1,n.push(r)))}),()=>{for(let e of n)e.visible=!0}}mirrors(){let{pit:e,hero:t,renderer:n}=this,r=[e.mirrors.inner,e.mirrors.left,e.mirrors.right],i=r.map((e,t)=>{let n=e.getWorldPosition(new K).project(this.camera);return n.z<1&&Math.abs(n.x)<1.15&&Math.abs(n.y)<1.15?t:-1}).filter(e=>e>=0);if(!i.length||this.opt.quality===0&&this.frame%2)return;let a=i[this.mi++%i.length],o=r[a],s=this.mcam,c=a===0?0:a===1?-1:1;o.getWorldPosition(s.position),a===0&&(s.position.y+=0),s.quaternion.copy(t.root.quaternion).multiply(new hn().setFromEuler(new yr(a===0?-.035:-.075,Math.PI+c*.2+0,0,`YXZ`)));let l=this.rts[a];s.aspect=l.width/l.height,s.fov=a===0?13.5:25,s.updateProjectionMatrix(),s.layers.set(0);let u=this.cull(this.opt.quality===2?320:170);n.shadowMap.autoUpdate=!1,n.setRenderTarget(l),n.render(this.scene,s),n.setRenderTarget(null),u()}clock(){let e=(this.dark>.7?22:this.dark>.2?19:10)*60+12+Math.floor((this.examiner?.time??0)/60);return`${String(Math.floor(e/60)%24).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}},b3=class{down=new Set;onKey=()=>{};gas=0;brake=0;clutch=0;steer=0;analog=!1;mouseYaw=0;mousePitch=0;dragging=!1;mouseX=0;mouseSteer=!1;enabled=!1;foot=.34;padPrev=[];constructor(e){addEventListener(`keydown`,e=>{e.target.closest?.(`input,select`)||(this.enabled&&[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`PageUp`,`PageDown`,`Tab`].includes(e.code)&&e.preventDefault(),e.ctrlKey||e.metaKey||e.altKey||!e.repeat&&e.code!==`Escape`&&(this.down.add(e.code),this.onKey(e.code)))}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>this.down.clear()),e.addEventListener(`pointerdown`,t=>{this.dragging=!0,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointerup`,()=>{this.dragging=!1}),e.addEventListener(`pointermove`,e=>{this.mouseX=e.clientX/innerWidth*2-1,this.dragging&&(this.mouseYaw=X(this.mouseYaw-e.movementX*.0045,-2.6,2.6),this.mousePitch=X(this.mousePitch-e.movementY*.003,-.9,.6))})}has(...e){return e.some(e=>this.down.has(e))}step(e,t){this.dragging||(this.mouseYaw=a(this.mouseYaw,0,e*4),this.mousePitch=a(this.mousePitch,0,e*3));let n=this.has(`KeyW`,`ArrowUp`),r=this.has(`KeyS`,`ArrowDown`),i=this.has(`ShiftLeft`,`KeyZ`,`IntlBackslash`),o=this.has(`KeyV`),s=o?1:n?this.foot:0;if(this.gas=this.gas<s?Math.min(s,this.gas+e*(o?1.6:.55)):Math.max(s,this.gas-e*(s?1.5:5)),this.brake=r?Math.min(1,Math.max(this.brake,.12)+e*(this.brake<.35?1:1.7)):Math.max(0,this.brake-e*5),i)this.clutch=Math.min(1,this.clutch+e*9);else{let n=this.clutch,r=n>.72?5:n>.22?t?.42:2.2:4;this.clutch=Math.max(0,n-r*e)}let c=+!!this.has(`KeyD`,`ArrowRight`)-!!this.has(`KeyA`,`ArrowLeft`);if(this.steer=c,this.analog=!1,this.mouseSteer&&!c&&!this.dragging){let e=this.mouseX;this.steer=Math.sign(e)*Math.max(0,Math.abs(e)-.03)**1.4,this.analog=!0}let l=navigator.getGamepads?.().find(e=>e?.connected);if(l){let e=l.axes[0]??0;Math.abs(e)>.06&&!c&&(this.steer=Math.sign(e)*Math.abs(e)**1.5,this.analog=!0);let t=e=>l.buttons[e]?.value??0;t(7)>.03&&(this.gas=t(7)),t(6)>.03&&(this.brake=t(6)),t(4)>.03&&(this.clutch=Math.max(this.clutch,t(4)));let n={5:`PageUp`,2:`PageDown`,0:`Space`,14:`KeyQ`,15:`KeyE`,3:`KeyT`,1:`KeyH`,8:`KeyC`,9:`Escape`,12:`KeyB`,13:`KeyU`};l.buttons.forEach((e,t)=>{e.pressed&&!this.padPrev[t]&&n[t]&&this.onKey(n[t]),this.padPrev[t]=e.pressed}),Math.abs(l.axes[2]??0)>.15&&(this.mouseYaw=-l.axes[2]*1.8)}}reset(){this.gas=this.brake=this.clutch=this.steer=0,this.down.clear()}},x3=`fahrpraxis`,S3=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},C3=e=>`${e} €`,w3=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,T3=e=>`${e} ${e===1?`Punkt`:`Punkte`}`,E3=`<h2>Steuerung</h2><div class="keys"><div><h3>Fahren</h3>
<p>Gas (sanft) <kbd>W</kbd></p><p>Vollgas <kbd>V</kbd></p><p>Bremse <kbd>S</kbd></p><p>Lenken <span><kbd>A</kbd> <kbd>D</kbd></span></p><p>Motor an/aus <kbd>T</kbd></p><p>Gurt <kbd>U</kbd></p><p>Handbremse <kbd>Leertaste</kbd></p><p>Hupe <kbd>H</kbd></p>
<h3>Schaltwagen</h3><p>Kupplung treten <kbd>Umschalt links</kbd></p><p>Gang wählen <span><kbd>1</kbd> bis <kbd>6</kbd></span></p><p>Leerlauf <kbd>N</kbd></p><p>Rückwärtsgang <kbd>R</kbd></p><p>Hoch / runter <span><kbd>Bild↑</kbd> <kbd>Bild↓</kbd></span></p>
<h3>Automatik und Elektro</h3><p>Vorwärts (D) <kbd>F</kbd></p><p>Rückwärts <kbd>R</kbd></p><p>Neutral <kbd>N</kbd></p><p>Parken <kbd>P</kbd></p></div><div>
<h3>Umsehen</h3><p>Links / rechts (Schulterblick) <span><kbd>J</kbd> <kbd>L</kbd></span></p><p>Innenspiegel <kbd>I</kbd></p><p>Nach hinten <kbd>K</kbd></p><p>Frei umsehen <kbd>Maus ziehen</kbd></p><p>Außenkamera <kbd>C</kbd></p>
<h3>Licht und Sicht</h3><p>Blinker links / rechts <span><kbd>Q</kbd> <kbd>E</kbd></span></p><p>Warnblinker <kbd>X</kbd></p><p>Abblendlicht <kbd>B</kbd></p><p>Fernlicht <kbd>G</kbd></p><p>Scheibenwischer <kbd>O</kbd></p>
<h3>Sonstiges</h3><p>Karte <kbd>M</kbd></p><p>Navi-Zoom <kbd>,</kbd></p><p>Zurück auf die Straße <kbd>Rücktaste</kbd></p><p>Tastenübersicht <kbd>Tab</kbd></p><p>Pause <kbd>Esc</kbd></p></div></div>
<h3 style="margin-top:1rem">Anfahren mit Kupplung</h3><p style="line-height:1.4">Umschalt halten, <kbd>1</kbd> drücken, Handbremse lösen, etwas Gas geben und Umschalt loslassen. Der Fuß geht am Schleifpunkt von allein langsamer hoch. Zum Schalten: Gas weg, Umschalt halten, nächster Gang, loslassen. Ein Gamepad funktioniert auch. Meldet sich Windows mit der Einrastfunktion, nimm statt Umschalt die Taste <kbd>&lt;</kbd>.</p>`,e6=class{set;sound;game;menu;hud;toasts;faultEls=new Map;signs=new Map;lastGuide=``;lastHint=``;lastLimit=-1;hintAt=0;discs={a:0,b:0};discT=0;dlg;detail;garage;list;constructor(e,t,n){this.set=t,this.sound=n,this.menu=S3(`<main class="menu" hidden></main>`),this.hud=S3(`<div class="hud" hidden></div>`),this.dlg=S3(`<dialog></dialog>`),e.append(this.menu,this.hud,this.dlg),this.dlg.addEventListener(`keydown`,e=>{e.code===`KeyM`&&!e.repeat&&this.dlg.classList.contains(`map`)&&(e.stopPropagation(),this.back())}),this.dlg.addEventListener(`cancel`,e=>{e.preventDefault(),this.back()}),e.addEventListener(`click`,e=>{e.target.closest(`button`)&&this.sound.click()})}back=()=>this.dlg.close();escape(){this.dlg.open?this.back():this.pause()}save(){try{localStorage.setItem(x3,JSON.stringify(this.set))}catch{}}sign(e){let t=this.signs.get(e);return t||(t=C4(e,128),this.signs.set(e,t)),t}apply(){let{set:e,game:t}=this;Object.assign(t.opt,{shoulder:e.shoulder,autoClutch:e.autoClutch,coach:e.coach,mouseSteer:e.mouseSteer,hints:e.hints,dark:e.dark,wet:e.wet,density:e.density,naviVoice:e.naviVoice,rules:e.rules}),t.input.mouseSteer=e.mouseSteer,t.opt.quality!==e.quality&&(t.opt.quality=e.quality,t.resize()),this.sound.setMix({master:e.volume,voice:e.voice,engine:e.engine,world:e.engine}),this.save()}build(){this.menu.append(S3(`<header><h1 class="ort"><b>Fahrpraxis</b><span>Stadt Gänsefurt</span></h1><div><button class="btn" data-a="help">Steuerung</button><button class="btn" data-a="set">Einstellungen</button></div></header>`)),this.list=S3(`<nav class="lessons panel" aria-label="Lektionen"></nav>`),this.garage=S3(`<section class="garage panel" aria-label="Auto wählen"></section>`),this.detail=S3(`<section class="detail panel"></section>`),this.menu.append(this.list,this.garage,this.detail),this.menu.querySelector(`[data-a=help]`).addEventListener(`click`,()=>this.open(E3)),this.menu.querySelector(`[data-a=set]`).addEventListener(`click`,()=>this.settings()),this.hud.innerHTML=`<div class="where"><img alt="" hidden><div><b></b><span></span></div></div><div class="guide" hidden><canvas width="104" height="104"></canvas><div><b></b><span></span></div></div><div class="hint" hidden><kbd></kbd><div><b></b><span></span></div><em></em></div><canvas class="clutch" width="600" height="452" hidden></canvas><aside class="keymap" aria-label="Tasten"></aside><div class="big" hidden></div><div class="toasts" role="status"></div><div class="feet"></div><div class="speed" hidden><span></span><small>km/h</small></div><div class="tools"><button class="btn" data-a="keys">Tasten (Tab)</button><button class="btn" data-a="pause">Pause (Esc)</button></div>`,this.toasts=this.hud.querySelector(`.toasts`),this.hud.querySelector(`[data-a=keys]`).addEventListener(`click`,e=>{e.currentTarget.blur(),this.toggleKeys()}),this.hud.querySelector(`[data-a=pause]`).addEventListener(`click`,()=>this.pause())}showMenu(){this.hud.hidden=!0,this.menu.hidden=!1,this.dlg.open&&this.dlg.close(),this.renderList(),this.renderGarage(),this.renderDetail()}renderList(){let e=wy(this.set.car).drive===`manual`;!e&&f2.find(e=>e.id===this.set.lesson)?.manual&&(this.set.lesson=`start`),this.list.replaceChildren(...f2.filter(t=>e||!t.manual).map(e=>{let t=this.set.best[e.id],n=S3(`<button aria-pressed="${e.id===this.set.lesson}"><img alt="" src="${this.sign(e.signs[0])}"><span>${e.title}</span><small>${t===void 0?``:t===0?`<span class="ok">fehlerfrei</span>`:`<span class="ok">geschafft</span><br>${T3(t)}`}</small></button>`);return n.addEventListener(`click`,()=>{this.set.lesson=e.id,this.save();for(let e of this.list.children)e.setAttribute(`aria-pressed`,String(e===n));this.renderDetail()}),n}))}renderDetail(){let e=f2.find(e=>e.id===this.set.lesson),t=matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches;this.detail.innerHTML=`<div class="signs">${e.signs.map(e=>`<img alt="" src="${this.sign(e)}">`).join(``)}</div><h2>${e.title}</h2><p>${e.brief}</p>${e.special===`free`?`<div class="free"></div>`:`<ul>${e.learn.map(e=>`<li>${e}</li>`).join(``)}</ul>`}${t?`<p><b>Zum Fahren brauchst du eine Tastatur oder ein Gamepad.</b></p>`:``}<button class="go">Einsteigen</button>`;let n=this.detail.querySelector(`.free`);n&&n.append(this.choice(`Tageszeit`,[[`Tag`,0],[`Abend`,.45],[`Nacht`,1]],`dark`),this.choice(`Wetter`,[[`Trocken`,0],[`Leichter Regen`,.5],[`Regen`,1]],`wet`),this.choice(`Verkehr`,[[`Wenig`,.4],[`Normal`,1],[`Viel`,1.5]],`density`),this.choice(`Verstöße`,[[`Still anzeigen`,1],[`Nicht zählen`,0]],`rules`)),this.detail.querySelector(`.go`).addEventListener(`click`,()=>this.start())}choice(e,t,n){let r=S3(`<label class="row"><span>${e}</span><select>${t.map(([e,t])=>`<option value="${t}" ${this.set[n]===t?`selected`:``}>${e}</option>`).join(``)}</select></label>`);return r.querySelector(`select`).addEventListener(`change`,e=>{this.set[n]=Number(e.target.value),this.apply()}),r}renderGarage(){let{set:e}=this,t=wy(e.car),n=e.colors[t.id]??t.colors[0].hex,r=[[`manual`,`Schaltgetriebe`],[`auto`,`Automatik`],[`ev`,`Elektro`]],i=t.colors.find(e=>e.hex===n);this.garage.innerHTML=`<div class="tabs">${r.map(([e,n])=>`<div><span>${n}</span>${Cy.filter(t=>t.drive===e).map(e=>`<button data-c="${e.id}" aria-pressed="${e.id===t.id}">${e.name.split(` `)[0]}</button>`).join(``)}</div>`).join(``)}</div><div class="about"><p>${t.claim}</p><b>${t.name}<br>${t.ps} PS, ${t.fuel}</b></div><div class="paint">${t.colors.map(e=>`<button data-h="${e.hex}" style="background:${e.hex}" title="${e.name}" aria-label="${e.name}" aria-pressed="${e.hex===n}"></button>`).join(``)}<label title="Eigene Farbe" aria-pressed="${!i}"><input type="color" aria-label="Eigene Farbe" value="${n}"></label><span>${i?.name??`Eigene Farbe`}</span></div>`,this.garage.querySelectorAll(`[data-c]`).forEach(t=>t.addEventListener(`click`,()=>{e.car=t.dataset.c,this.save(),this.game.setCar(e.car,e.colors[e.car]??wy(e.car).colors[0].hex),this.renderGarage(),this.renderList(),this.renderDetail()}));let a=n=>{e.colors[t.id]=n,this.save(),this.game.setColor(n)};this.garage.querySelectorAll(`[data-h]`).forEach(e=>e.addEventListener(`click`,()=>{a(e.dataset.h),this.renderGarage()}));let o=this.garage.querySelector(`input`);o.addEventListener(`input`,()=>a(o.value)),o.addEventListener(`change`,()=>this.renderGarage())}start(){this.sound.start().catch(()=>{}),this.apply(),this.sound.hush(),document.activeElement?.blur(),this.menu.hidden=!0,this.dlg.open&&this.dlg.close(),this.hud.hidden=!1,this.toasts.replaceChildren(),this.faultEls.clear(),this.lastGuide=this.lastHint=``,this.lastLimit=-1;let e=f2.find(e=>e.id===this.set.lesson),t=this.game.car.spec.drive===`manual`,n=this.game.car.spec.drive===`auto`;this.hud.querySelector(`.feet`).innerHTML=`<div class="g"><span></span>${t?`<small>Gang</small>`:`<small><kbd>F</kbd> vor<br><kbd>R</kbd> zurück</small>`}</div>${t?`<div class="c"><i><em></em></i>Kuppl.<br><kbd>Umschalt</kbd></div>`:``}<div class="b"><i><em></em></i>Bremse<br><kbd>S</kbd></div><div class="a"><i><em></em></i>${n||t?`Gas`:`Strom`}<br><kbd>W</kbd></div>`,this.buildKeys(),this.game.begin(e),this.hud.querySelector(`.clutch`).hidden=!this.game.clutch,this.hud.classList.toggle(`lesson`,!!this.game.clutch)}caps=[];buildKeys(){let e=[`Fahren`,[`Gas`,[[`W`,`KeyW`,`ArrowUp`]]],[`Vollgas`,[[`V`,`KeyV`]]],[`Bremse`,[[`S`,`KeyS`,`ArrowDown`]]],[`Lenken`,[[`A`,`KeyA`,`ArrowLeft`],[`D`,`KeyD`,`ArrowRight`]]],...this.game.car.spec.drive===`manual`?[[`Kupplung`,[[`Umschalt`,`ShiftLeft`]]],[`Gänge`,[[`1`,`Digit1`],[`bis`,``],[String(this.game.car.spec.ratios.length),`Digit5`,`Digit6`]]],[`Leerlauf, rückwärts`,[[`N`,`KeyN`],[`R`,`KeyR`]]]]:[[`Vorwärts (D)`,[[`F`,`KeyF`]]],[`Rückwärts (R)`,[[`R`,`KeyR`]]],[`Parken, neutral`,[[`P`,`KeyP`],[`N`,`KeyN`]]]],[`Handbremse`,[[`Leer`,`Space`]]],[`Motor, Gurt`,[[`T`,`KeyT`],[`U`,`KeyU`]]],[`Karte`,[[`M`,`KeyM`]]],`Schauen (halten)`,[`Links, rechts`,[[`J`,`KeyJ`],[`L`,`KeyL`]]],[`Innenspiegel`,[[`I`,`KeyI`]]],[`Nach hinten`,[[`K`,`KeyK`]]],`Signale`,[`Blinker links, rechts`,[[`Q`,`KeyQ`],[`E`,`KeyE`]]],[`Licht, Fernlicht`,[[`B`,`KeyB`],[`G`,`KeyG`]]],[`Wischer, Hupe`,[[`O`,`KeyO`],[`H`,`KeyH`]]]],t=this.hud.querySelector(`.keymap`);t.replaceChildren(),this.caps=[];for(let n of e){if(typeof n==`string`){t.append(S3(`<h3>${n}</h3>`));continue}let e=S3(`<p><span>${n[0]}</span><i></i></p>`);for(let[t,...r]of n[1]){let n=S3(r[0]?`<kbd>${t}</kbd>`:`<small>${t}</small>`);e.lastElementChild.append(n),this.caps.push([n,r])}t.append(e)}t.hidden=!this.set.keys}toggleKeys(){this.set.keys=!this.set.keys,this.hud.querySelector(`.keymap`).hidden=!this.set.keys,this.save()}open(e,t){this.dlg.innerHTML=e+`<div class="foot"><button class="btn" data-a="close">Schließen</button></div>`,this.back=t??(()=>this.dlg.close()),this.dlg.querySelector(`[data-a=close]`).addEventListener(`click`,()=>this.back()),this.dlg.open||this.dlg.showModal(),this.dlg.scrollTop=0}settings(e){this.open(`<h2>Einstellungen</h2><div class="list"></div>`,e);let t=this.dlg.querySelector(`.list`),{set:n}=this,r=(e,t)=>{let r=S3(`<label class="row"><span>${e}</span><input type="range" min="0" max="1" step="0.05" value="${n[t]}"></label>`);return r.querySelector(`input`).addEventListener(`input`,e=>{n[t]=Number(e.target.value),this.apply()}),r},i=(e,t,r)=>{let i=S3(`<label class="row"><span>${e}<small>${t}</small></span><input type="checkbox" ${n[r]?`checked`:``}></label>`);return i.querySelector(`input`).addEventListener(`change`,e=>{n[r]=e.target.checked,this.apply()}),i};t.append(r(`Gesamtlautstärke`,`volume`),r(`Motor und Umgebung`,`engine`),r(`Navi und Fahrlehrer`,`voice`),this.choice(`Grafik`,[[`Schnell`,0],[`Normal`,1],[`Schön`,2]],`quality`),i(`Tasten-Hinweise`,`Zeigt rechtzeitig, welche Taste du brauchst, und die Einführung in der ersten Lektion`,`hints`),i(`Fahrlehrer spricht`,`Erklärt Fehler und gibt Tipps`,`coach`),i(`Schulterblick prüfen`,`Vor Abbiegen und Spurwechsel mit J oder L zur Seite schauen`,`shoulder`),i(`Kupplungshilfe`,`Schaltwagen: Gänge selbst wählen, die Kupplung tritt sich von allein`,`autoClutch`),i(`Lenken mit der Maus`,`Mausposition links oder rechts der Mitte lenkt`,`mouseSteer`))}pause(){let e=this.game;if(e.mode!==`drive`)return;e.mode=`pause`,e.input.enabled=!1,e.input.reset(),this.sound.ctx?.suspend();let t=()=>{this.dlg.close(),e.mode=`drive`,e.input.enabled=!0,this.sound.ctx?.resume()},n=()=>{this.dlg.innerHTML=`<h2>Pause</h2><div class="foot"><button class="go" data-a="go">Weiterfahren</button><button class="btn" data-a="re">Neu starten</button><button class="btn" data-a="set">Einstellungen</button><button class="btn" data-a="help">Steuerung</button><button class="btn" data-a="end">Fahrt beenden</button></div>`,this.back=t;let r=(e,t)=>this.dlg.querySelector(`[data-a=${e}]`).addEventListener(`click`,t);r(`go`,t),r(`re`,()=>{this.sound.ctx?.resume(),this.start()}),r(`set`,()=>this.settings(n)),r(`help`,()=>this.open(E3,n)),r(`end`,()=>{this.sound.ctx?.resume(),e.mission?.special===`free`?(e.mode=`drive`,e.end(!0,`Fahrt beendet`)):this.leave()}),this.dlg.open||this.dlg.showModal()};n()}map(){let e=this.game;if(e.mode!==`drive`||e.clutch)return;e.mode=`pause`,e.input.enabled=!1,e.input.reset(),this.sound.ctx?.suspend();let t=e.mission.special===`free`,n=e.navi;this.dlg.classList.add(`map`),this.dlg.innerHTML=`<canvas></canvas><div class="foot"><p></p>${t?`<label><input type="checkbox" ${this.set.naviVoice?`checked`:``}> Navi spricht</label><button class="go" data-a="go" disabled>Hierhin fahren</button><button class="btn" data-a="off" ${n.target?``:`hidden`}>Ziel löschen</button>`:``}<button class="btn" data-a="close">Schließen</button></div>`;let r=e=>this.dlg.querySelector(e),i=r(`canvas`),a=i.getContext(`2d`),o=r(`p`),s=null,c=null,l={x:0,z:80,k:1},u={k:1},d=e=>{o.textContent=e};d(t?`Klick auf eine Straße, um ein Ziel zu wählen.`:n.target?`Ziel: ${n.target.edge.def.name}`:``);let f=()=>{let t=devicePixelRatio;a.setTransform(t,0,0,t,0,0),function(e,t,n,r,i,a,o,s){e.fillStyle=`#e3e9d8`,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2),e.scale(o.k,o.k),e.translate(-o.x,-o.z),e.lineCap=`round`,e.lineJoin=`round`;let c=r.edges.filter(e=>!e.def.practice),l=t=>{e.beginPath();for(let n=0;n<t.xs.length;n++)n?e.lineTo(t.xs[n],t.zs[n]):e.moveTo(t.xs[n],t.zs[n])};for(let t of c)t.def.use&&t.def.use!==`feld`&&(l(t.full),e.strokeStyle=t.def.use===`markt`?`#f3dcb6`:`#dcdad3`,e.lineWidth=74,e.stroke());for(let t of[0,1])for(let n of c){let r=n.def.cls===`ring`||n.def.cls===`allee`||n.def.cls===`land`;l(n.full),e.strokeStyle=n.def.cls===`gleis`?`#a58fa8`:t?r?`#ffe39a`:`#ffffff`:r?`#c9a23c`:`#a9aca6`,e.lineWidth=n.def.cls===`gleis`?2:Math.max(8,n.hw*1.7)+(t?0:3),e.stroke()}i.line.length&&(e.beginPath(),i.line.forEach((t,n)=>n?e.lineTo(t.x,t.z):e.moveTo(t.x,t.z)),e.strokeStyle=`#1f5fd0`,e.lineWidth=Math.max(6,5/o.k),e.stroke());let u=Math.max(9,12/o.k);e.font=`600 ${u}px "Inter Variable",Arial`,e.textAlign=`center`,e.textBaseline=`middle`;let d=[];for(let t of[...c].sort((e,t)=>t.center.length-e.center.length)){let n=t.center.length;if(t.def.cls===`gleis`||e.measureText(t.def.name).width>n*1.1)continue;let r=t.center.at(n/2);if(d.some(e=>e[0]===t.def.name&&Math.hypot(e[1]-r.x,e[2]-r.z)<260))continue;d.push([t.def.name,r.x,r.z]);let i=r.a;Math.cos(i)<-.01&&(i+=Math.PI),e.save(),e.translate(r.x,r.z),e.rotate(i),e.strokeStyle=`#ffffffd0`,e.lineWidth=u*.3,e.strokeText(t.def.name,0,0),e.fillStyle=`#2b3138`,e.fillText(t.def.name,0,0),e.restore()}let f=(t,n,r)=>{let i=11/o.k;e.fillStyle=r,e.strokeStyle=`#fff`,e.lineWidth=2.5/o.k,e.beginPath(),e.arc(t,n-i*2,i,Math.PI*.85,Math.PI*2.15),e.lineTo(t,n),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#fff`,e.beginPath(),e.arc(t,n-i*2,i*.38,0,7),e.fill()};if(i.target){let e=i.target.edge.lanes.filter(e=>e.dir===i.target.dir&&!e.tram).pop().path.at(i.target.s);f(e.x,e.z,`#1f5fd0`)}s&&f(s.x,s.z,`#e0392b`),e.translate(a.x,a.z),e.rotate(a.a+Math.PI/2),e.scale(1/o.k,1/o.k),e.fillStyle=`#e0392b`,e.strokeStyle=`#fff`,e.lineWidth=3,e.beginPath(),e.moveTo(0,-15),e.lineTo(11,11),e.lineTo(0,5),e.lineTo(-11,11),e.closePath(),e.stroke(),e.fill(),e.restore()}(a,i.clientWidth,i.clientHeight,e.net,n,e.car,l,c)},p=()=>{i.width=i.clientWidth*devicePixelRatio,i.height=i.clientHeight*devicePixelRatio;let t=e.net.edges.filter(e=>!e.def.practice).reduce((e,t)=>[Math.min(e[0],t.a.x,t.b.x),Math.min(e[1],t.a.z,t.b.z),Math.max(e[2],t.a.x,t.b.x),Math.max(e[3],t.a.z,t.b.z)],[1e9,1e9,-1e9,-1e9]);u.k=Math.min(i.clientWidth/(t[2]-t[0]+90),i.clientHeight/(t[3]-t[1]+340)),l.k=u.k,l.x=(t[0]+t[2])/2,l.z=(t[1]+t[3])/2+90,f()},m=e=>{let t=i.getBoundingClientRect();return{x:l.x+(e.clientX-t.left-t.width/2)/l.k,z:l.z+(e.clientY-t.top-t.height/2)/l.k}},h=()=>{removeEventListener(`resize`,p),this.dlg.classList.remove(`map`),this.dlg.close(),e.mode=`drive`,e.input.enabled=!0,this.sound.ctx?.resume()},g=()=>{if(!s)return;let t=s;e.setDestination(t)?h():d(`Dorthin führt von hier kein Weg.`)},_=null;i.addEventListener(`pointerdown`,e=>{_={x:e.clientX,y:e.clientY,moved:!1},i.setPointerCapture(e.pointerId)}),i.addEventListener(`pointermove`,e=>{_&&(!_.moved&&Math.hypot(e.clientX-_.x,e.clientY-_.y)<5||(_.moved=!0,l.x-=(e.clientX-_.x)/l.k,l.z-=(e.clientY-_.y)/l.k,_.x=e.clientX,_.y=e.clientY,f()))}),i.addEventListener(`pointerup`,n=>{let i=_;if(_=null,i?.moved||!t)return;let a=m(n),o=e.net.pickSpot(a.x,a.z,Math.max(25,30/l.k));o?(s=o,c=m2(o),r(`[data-a=go]`).disabled=!1,d(`Ziel: ${o.edge.def.name}`),f()):d(`Dort ist keine Straße. Klick näher an eine Straße.`)}),i.addEventListener(`dblclick`,g),i.addEventListener(`wheel`,e=>{e.preventDefault();let t=m(e),n=Math.min(4,Math.max(u.k*.8,l.k*Math.exp(-e.deltaY*.0015)));l.x=t.x-(t.x-l.x)*l.k/n,l.z=t.z-(t.z-l.z)*l.k/n,l.k=n,f()},{passive:!1}),this.dlg.querySelector(`[data-a=go]`)?.addEventListener(`click`,g),this.dlg.querySelector(`[data-a=off]`)?.addEventListener(`click`,()=>{e.setDestination(null),h()}),this.dlg.querySelector(`input`)?.addEventListener(`change`,e=>{this.set.naviVoice=e.target.checked,this.apply()}),r(`[data-a=close]`).addEventListener(`click`,h),this.back=h,addEventListener(`resize`,p),this.dlg.showModal(),p()}leave(){this.sound.hush(),this.sound.silence(),this.game.showroom(),this.showMenu()}finish(e){let t=e.mission.special===`free`;if(e.passed&&!t){let t=this.set.best[e.mission.id];(t===void 0||e.points<t)&&(this.set.best[e.mission.id]=e.points),this.save()}let n=f2[f2.indexOf(e.mission)+1],r=e.entries.reduce((e,t)=>e+t.fine,0),i=e.entries.reduce((e,t)=>e+t.flens,0);setTimeout(()=>{this.game.mode===`done`&&(this.dlg.innerHTML=`${t?``:`<span class="stamp ${e.passed?``:`no`}">${e.passed?`Bestanden`:`Nicht bestanden`}</span>`}<h2>${e.mission.title}: ${e.reason}</h2>${e.mission.special===`clutch`?``:`<div class="score"><div><b>${e.points}${t?``:` von ${e.mission.max}`}</b><span>Fehlerpunkte</span></div><div><b>${C3(r)}</b><span>Bußgeld wäre fällig</span></div><div><b>${i}</b><span>${i===1?`Punkt`:`Punkte`} in Flensburg</span></div><div><b>${e.km.toFixed(1).replace(`.`,`,`)} km</b><span>in ${w3(e.seconds)} min</span></div><div><b>${e.good}</b><span>gut gelöst</span></div></div>`}${e.note?`<p>${e.note}</p>`:``}${e.entries.length?`<ul class="faults">${[...e.entries].sort((e,t)=>t.points-e.points).map(e=>{let t=l2[e.id];return`<li><time>${w3(e.t)}</time><b>${t.title}${e.detail?` <small>(${e.detail})</small>`:``}</b><em>${e.points}</em><p>${t.why}${t.law?` <small>${t.law}</small>`:``}</p></li>`}).join(``)}</ul>`:e.mission.special===`clutch`?`<p style="margin-top:.5rem;line-height:1.4">Merksatz: Kupplung drücken, Gang wählen, Kupplung kommen lassen, Gas geben. Vor dem Anhalten Kupplung treten.</p>`:`<p>Keine Fehler. Sehr sauber gefahren.</p>`}<div class="foot">${e.passed&&n&&!t?`<button class="go" data-a="next">Nächste Lektion</button>`:``}<button class="${e.passed&&n&&!t?`btn`:`go`}" data-a="re">Noch einmal</button><button class="btn" data-a="menu">Zum Menü</button></div>`,this.back=()=>this.leave(),this.dlg.querySelector(`[data-a=re]`).addEventListener(`click`,()=>this.start()),this.dlg.querySelector(`[data-a=menu]`).addEventListener(`click`,()=>this.leave()),this.dlg.querySelector(`[data-a=next]`)?.addEventListener(`click`,()=>{this.set.lesson=n.id,this.save(),this.leave()}),this.dlg.showModal(),this.dlg.scrollTop=0)},e.passed?1300:2200)}push(e,t){for(this.toasts.prepend(e);this.toasts.children.length>4;)this.toasts.lastElementChild.remove();setTimeout(()=>{e.classList.add(`out`),setTimeout(()=>e.remove(),450)},t)}toast(e,t,n=``,r=``){this.push(S3(`<div class="toast ${e}"><b>${t}</b>${n?`<p>${n}</p>`:``}${r?`<small>${r}</small>`:``}</div>`),e===`good`?3200:6e3)}faultHtml(e){let t=l2[e.id],n=[T3(e.points).replace(`Punkt`,`Fehlerpunkt`),e.fine?C3(e.fine):``,e.flens?`${T3(e.flens)} in Flensburg`:``,t.law].filter(Boolean).join(` · `);return`<b>${t.title}</b><p>${e.detail?`${e.detail[0].toUpperCase()}${e.detail.slice(1)}. `:``}${t.why}</p><small>${n}</small>`}fault(e){let t=S3(`<div class="toast fault">${this.faultHtml(e)}</div>`);this.faultEls.set(e,t),this.push(t,8500)}updateFault(e){let t=this.faultEls.get(e);t&&(t.innerHTML=this.faultHtml(e))}big(e,t){let n=this.hud.querySelector(`.big`);n.textContent=e,n.hidden=!1,setTimeout(()=>{n.hidden=!0},t)}frame(){let e=this.game;if(this.hud.hidden||!e.examiner)return;let t=e=>this.hud.querySelector(e),n=e.mission,r=(e,t)=>{let n=this.hud.querySelector(`.feet .${e} em`);n&&(n.style.height=`${Math.round(t*100)}%`)};r(`c`,e.car.clutchPedal),r(`b`,e.car.brake),r(`a`,e.car.gas);let i=r4(e.car),a=t(`.feet .g span`);a.textContent!==i&&(a.textContent=i);let o=e.view===`outside`;if(t(`.speed`).hidden=!o,o&&(t(`.speed span`).textContent=String(Math.round(Math.abs(e.car.v)*3.6))),e.examiner.limit!==this.lastLimit){this.lastLimit=e.examiner.limit;let n=t(`.where img`);n.src=this.sign(`t${this.lastLimit}`),n.hidden=!!e.clutch}let s=e.parkBay&&n.to[e.stage]===`BAY`?`Parklücke`:e.navi?.target?.edge.def.name??``,c=n.title,l=e.clutch?`Schritt ${Math.min(e.clutch.i+1,e.clutch.total)} von ${e.clutch.total}`:n.special===`free`?`${T3(e.examiner.points).replace(`Punkt`,`Fehlerpunkt`)}`:`${n.to.length>1&&s?`Ziel ${Math.min(e.stage+1,n.to.length)} von ${n.to.length} · `:``}${e.examiner.points} von ${n.max} Fehlerpunkten`;t(`.where b`).textContent!==c&&(t(`.where b`).textContent=c),t(`.where span`).textContent!==l&&(t(`.where span`).textContent=l);let u=e.navi?.guide??null;if(t(`.guide`).hidden=!u,u){let n=e.navi.laneHint(e.examiner.junction?null:e.examiner.edge,e.examiner.dir,e.examiner.lane),r=o4(u.dist),i=n?n[0].toUpperCase()+n.slice(1):u.turn===`arrive`?`Ziel: ${s}`:u.turn===`exit`?`${u.exit}. Ausfahrt, ${u.street}`:u.street,a=u.turn+u.exit+r+i;if(a!==this.lastGuide){this.lastGuide=a,t(`.guide b`).textContent=r,t(`.guide span`).textContent=i;let e=t(`.guide canvas`).getContext(`2d`);e.clearRect(0,0,104,104),a4(e,52,52,100,u.turn,u.exit)}}if(e.clutch){let n=t(`.clutch`).getContext(`2d`),r=performance.now();n.setTransform(2,0,0,2,0,0),function(e,t,n,r,i,a,o){let s=`"Barlow Semi Condensed",Arial`,c=1-i,l=Math.min(1,Math.max(0,(c-.3)/.45)),u=r.gear?(r.gear<0?r.spec.reverse:r.spec.ratios[r.gear-1])*r.spec.final:0,d=u?Math.abs(r.v)/r.spec.wheelR*u*9.55:l>0?r.rpm*l:0;a.a+=r.rpm*o*.012,a.b+=d*o*.012,e.clearRect(0,0,t,n),e.textAlign=`center`,e.textBaseline=`middle`;let f=5+(1-l)*34,p=l>.02&&l<.98,m=l<=.02?`getrennt`:p?`schleift`:`verbunden`,h=l<=.02?`#aeb8c2`:p?`#f7c600`:`#4fd07f`,g=(t,n,r)=>{e.fillStyle=r,e.beginPath(),e.ellipse(t,88,15,46,0,0,7),e.fill(),e.save(),e.beginPath(),e.ellipse(t,88,15,46,0,0,7),e.clip(),e.strokeStyle=`#0007`,e.lineWidth=4;for(let r=0;r<6;r++){let i=n+r*Math.PI/3;e.beginPath(),e.moveTo(t,88),e.lineTo(t+Math.cos(i)*15,88+Math.sin(i)*46),e.stroke()}e.restore()};if(e.fillStyle=`#59626d`,e.fillRect(18,81,132-f/2,14),e.fillRect(150+f/2,81,150-f/2-18,14),g(150-f/2-12,a.a,`#e2574c`),g(150+f/2+12,a.b,`#5a9bff`),p){e.strokeStyle=`#f7c600`,e.lineWidth=3;for(let t of[-1,1])e.beginPath(),e.moveTo(145,88+t*54),e.lineTo(150,88+t*62),e.lineTo(155,88+t*54),e.stroke()}e.fillStyle=`#fff`,e.font=`600 17px ${s}`,e.fillText(`Motor`,48,60),e.fillText(`Räder`,252,60),e.font=`500 14px ${s}`,e.fillStyle=`#c4ccd4`,e.fillText(`${Math.round(r.rpm/50)*50}/min`,48,114),e.fillText(`${Math.round(Math.abs(r.v)*3.6)} km/h`,252,114),e.fillStyle=h,e.font=`700 20px ${s}`,e.fillText(`Kupplung ${m}`,150,18);let _=r.spec.redline;e.fillStyle=`#fff2`,e.fillRect(18,190,170,13),e.fillStyle=`#4fd07f66`,e.fillRect(18+255e3/_,190,221e3/_,13),e.fillStyle=`#e2574c88`,e.fillRect(18+765e3/_,190,170-765e3/_,13),e.fillStyle=`#fff`,e.fillRect(18+170*Math.min(1,r.rpm/_)-2,185,4,23),e.textAlign=`left`,e.font=`600 15px ${s}`,e.fillText(`Drehzahl`,18,176),e.font=`500 13px ${s}`,e.fillStyle=`#c4ccd4`,e.fillText(`nach Grün hochschalten`,18,217);let v=r.spec.ratios.length,y=Math.ceil((v+1)/2),b=60/(y-1);e.strokeStyle=`#aeb8c2`,e.lineWidth=3,e.beginPath(),e.moveTo(218,192),e.lineTo(278,192);for(let t=0;t<y;t++)e.moveTo(218+t*b,170),e.lineTo(218+t*b,214);e.stroke(),e.textAlign=`center`,e.font=`700 15px ${s}`;let x=e=>e===0?[218+b,192]:e<0?[218+(y-1)*b,214]:[218+Math.floor((e-1)/2)*b,192+(e%2?-22:22)];for(let t of[-1,...Array.from({length:v},(e,t)=>t+1)]){if(t<0&&v%2==0)continue;let[n,i]=x(t),a=r.gear===t;e.fillStyle=a?`#f7c600`:`#2a3037`,e.beginPath(),e.arc(n,i,11,0,7),e.fill(),e.fillStyle=a?`#111`:`#fff`,e.fillText(t<0?`R`:String(t),n,i+1)}r.gear===0&&(e.fillStyle=`#f7c600`,e.beginPath(),e.arc(...x(0),10,0,7),e.fill(),e.fillStyle=`#111`,e.fillText(`N`,x(0)[0],x(0)[1]+1))}(n,300,226,e.car,e.car.clutchPedal,this.discs,Math.min(.1,(r-this.discT)/1e3)),this.discT=r}for(let[t,n]of this.caps)t.classList.toggle(`on`,n.some(t=>e.input.down.has(t)));let d=e.mode===`drive`?e.hint():null,f=d?[d.key,d.text,d.sub,d.step].join(`|`):``,p=performance.now();f!==this.lastHint&&(p-this.hintAt>120||!this.lastHint)&&(this.lastHint=f,this.hintAt=p,t(`.hint`).hidden=!d,d&&(t(`.hint kbd`).textContent=d.key,t(`.hint b`).textContent=d.text,t(`.hint span`).textContent=d.sub??``,t(`.hint em`).textContent=d.step?d.step+(e.clutch?``:` · Enter überspringt`):``))}},t6=e=>document.querySelector(e);(async function(){await Promise.all([document.fonts.load(`600 20px "Barlow Semi Condensed"`),document.fonts.load(`600 20px "Inter Variable"`)]).catch(()=>void 0);let e=new o2,t=new l3(e);await t.build(async e=>{t6(`#loadbar`).style.width=`${Math.round(e*90)}%`,await new Promise(e=>setTimeout(e))});let n=function(){let e={car:`kiebitz`,colors:{},lesson:`schalten`,best:{},volume:.9,voice:1,engine:.8,quality:1,autoClutch:!1,shoulder:!0,coach:!0,mouseSteer:!1,hints:!0,keys:!0,dark:0,wet:0,density:1,naviVoice:!0,rules:1};try{Object.assign(e,JSON.parse(localStorage.getItem(x3)??`{}`))}catch{}return Cy.some(t=>t.id===e.car)||(e.car=`kiebitz`),f2.some(t=>t.id===e.lesson)||(e.lesson=`start`),e}(),r=new d,i=new e6(t6(`#ui`),n,r),a=t6(`#view`),o=new b3(a),s=new y3(a,e,t,o,r,i);i.game=s,i.build(),i.apply(),s.setCar(n.car,n.colors[n.car]??wy(n.car).colors[0].hex),i.showMenu(),o.onKey=e=>{e===`Tab`&&s.mode===`drive`?i.toggleKeys():s.key(e)},addEventListener(`keydown`,e=>{e.code===`Escape`&&(e.preventDefault(),e.repeat||i.escape())},!0),document.addEventListener(`visibilitychange`,()=>{document.hidden&&i.pause()}),location.search.includes(`debug`)&&Object.assign(window,{game:s,ui:i});let c=performance.now(),l=e=>{requestAnimationFrame(l);let t=Math.min(.05,Math.max(.001,(e-c)/1e3));c=e,s.mode!==`pause`&&(s.update(t),i.frame())};s.update(.016),t6(`#loadbar`).style.width=`100%`,t6(`#load`).classList.add(`gone`),requestAnimationFrame(l)})().catch(e=>{console.error(e),t6(`#loadtext`).textContent=`Das Spiel konnte nicht starten. Es braucht einen Browser mit WebGL 2 und aktiver Grafikbeschleunigung.`});