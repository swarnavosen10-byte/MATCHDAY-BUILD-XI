const THREE = window.THREE;

const host = document.querySelector('#project-pitch');
const scout = document.querySelector('#scout-card');
if (!host || !scout) throw new Error('Project pitch container not found');
const projects = [
  {name:'HACKHERITAGE \u00b7 ORCA-X', role:'THE EXPLORER', color:0x34d6c3, team:'home', number:4, desc:'Marine intelligence for coastal safety, fishing and navigation. Combines live marine data, risk modeling, GIS and evidence retrieval.', url:'https://github.com/swarnavosen10-byte/HackHeritage', pos:[-6.1,0,-2.4]},
  {name:'MEDISYNC', role:'THE MEDIC', color:0x4fe08a, team:'away', number:9, desc:'Healthcare platform for hospital resources, doctors, appointments, records and ambulance support.', url:'https://github.com/swarnavosen10-byte/HOSPITALMANAGEMENT', pos:[5.9,0,2.3]},
  {name:'ECO-CONNECT', role:'THE GUARDIAN', color:0x82d957, team:'home', number:7, desc:'A sustainability-focused project connecting people with environmental action.', url:'https://github.com/swarnavosen10-byte/eco-connect', pos:[-3.6,0,2.1]},
  {name:'KYC + BLOCKCHAIN', role:'THE SENTINEL', color:0x8f74ff, team:'away', number:6, desc:'Identity verification API with OCR, face matching, deepfake checks and blockchain-backed verification.', url:'https://github.com/swarnavosen10-byte/kyc-blockchain-api', pos:[2.9,0,-2.3]},
  {name:'HACKNEX \u00b7 ESP32', role:'THE SCOUT', color:0xffbd58, team:'home', number:10, desc:'Beginner-friendly ESP32 and PIR motion-sensor build guide.', url:'https://github.com/swarnavosen10-byte/HACKNEXSEASON2', pos:[-.8,0,-2.2]},
  {name:'3D PORTFOLIO', role:'THE PLAYMAKER', color:0x51b8ff, team:'away', number:11, desc:'Personal portfolio built with Three.js, interactive project dioramas and GLB models.', url:'https://github.com/swarnavosen10-byte/PORTFOLIO-WEBSITE', pos:[1.2,0,2.2]},
  {name:'PROFILE \u00b7 BUILD XI', role:'THE MANAGER', color:0xf6d56e, team:'away', number:1, desc:'This profile: football-inspired visual identity, contribution automation and project showcase.', url:'https://github.com/swarnavosen10-byte/swarnavosen10-byte', pos:[7.2,0,0]}
];
const scene = new THREE.Scene(); scene.background = new THREE.Color('#0a100d'); scene.fog = new THREE.Fog('#0a100d', 25, 48);
const camera = new THREE.PerspectiveCamera(42, 1, .1, 100); camera.position.set(10.8,12,16.2);
const renderer = new THREE.WebGLRenderer({antialias:true,alpha:false}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.35)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputEncoding=THREE.sRGBEncoding; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=.52; host.appendChild(renderer.domElement);
const controls=new THREE.OrbitControls(camera,renderer.domElement);controls.target.set(0,0,0);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=13;controls.maxDistance=34;controls.maxPolarAngle=Math.PI*.46;controls.autoRotate=false;controls.autoRotateSpeed=.22;
scene.add(new THREE.HemisphereLight(0xc8e6cf,0x101b14,.42));const key=new THREE.DirectionalLight(0xffe2a2,.72);key.position.set(-7,15,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-12;key.shadow.camera.right=12;key.shadow.camera.top=12;key.shadow.camera.bottom=-12;key.shadow.bias=-.0007;scene.add(key);const rim=new THREE.PointLight(0x42e996,6,24);rim.position.set(7,7,-7);scene.add(rim);
const mat=(color,roughness=.48,metalness=.05)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const grassCanvas=document.createElement('canvas');grassCanvas.width=grassCanvas.height=192;const grassCtx=grassCanvas.getContext('2d');grassCtx.fillStyle='#dedede';grassCtx.fillRect(0,0,192,192);for(let i=0;i<2100;i++){const x=Math.random()*192,y=Math.random()*192;grassCtx.strokeStyle=i%3?'rgba(45,75,52,.2)':'rgba(255,255,255,.15)';grassCtx.lineWidth=.6;grassCtx.beginPath();grassCtx.moveTo(x,y);grassCtx.lineTo(x+Math.random()*2-1,y-2-Math.random()*4);grassCtx.stroke()}const grassTexture=new THREE.CanvasTexture(grassCanvas);grassTexture.wrapS=grassTexture.wrapT=THREE.RepeatWrapping;grassTexture.repeat.set(12,8);grassTexture.minFilter=THREE.LinearMipmapLinearFilter;grassTexture.magFilter=THREE.LinearFilter;
const turf=new THREE.MeshStandardMaterial({color:'#15351d',map:grassTexture,roughness:.98}), stripeA=new THREE.MeshStandardMaterial({color:'#194123',map:grassTexture,roughness:.98}), stripeB=new THREE.MeshStandardMaterial({color:'#15391f',map:grassTexture,roughness:.98}), lineMat=new THREE.MeshBasicMaterial({color:'#f5f7eb',toneMapped:false}), dark=mat('#101a14',.62), gold=mat('#f6d56e',.32,.55);
const ground=new THREE.Mesh(new THREE.BoxGeometry(24.4,.42,16.2),mat('#101713',.84,.04));ground.position.y=-.34;ground.receiveShadow=true;scene.add(ground);
// Natural grass stays matte under the stadium lights.
const pitch=new THREE.Mesh(new THREE.BoxGeometry(18,.12,11),turf);pitch.position.y=-.08;pitch.receiveShadow=true;scene.add(pitch);
for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(2,.015,10.8),i%2?stripeA:stripeB);m.position.set(-8+i*2,-.01,0);scene.add(m)}
function box(w,h,d,x,y,z,material){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
// Low, stepped touchline stands and instanced seats give the field a stadium setting without adding hundreds of draw calls.
const standMat=mat('#18221d',.82,.06);
for(const side of [-1,1])for(let row=0;row<3;row++)box(19.4,.28,.56,0,row*.29,side*(6.12+row*.58),standMat);
for(const side of [-1,1])for(let row=0;row<3;row++)box(.56,.28,14.8,side*(10.65+row*.58),row*.29,0,standMat);
const crowdCount=2*3*56+2*3*44,crowdDummy=new THREE.Object3D(),crowdPalette=['#7c2930','#a74b3e','#a98744','#d1bc84','#526c5c','#34493e','#777d70'],crowdBody=new THREE.InstancedMesh(new THREE.SphereGeometry(.085,8,6),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.92}),crowdCount),crowdHeads=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,8,6),new THREE.MeshStandardMaterial({color:'#d5a17b',roughness:.9}),crowdCount);let crowdIndex=0;
function addSpectator(x,y,z,seed){const scale=.82+((seed*7)%5)*.045;crowdDummy.position.set(x,y+.1,z);crowdDummy.rotation.y=(seed%3-1)*.04;crowdDummy.scale.set(.9*scale,1.45*scale,.72*scale);crowdDummy.updateMatrix();crowdBody.setMatrixAt(crowdIndex,crowdDummy.matrix);crowdBody.setColorAt(crowdIndex,new THREE.Color(crowdPalette[(seed*5+Math.floor(y*10))%crowdPalette.length]));crowdDummy.position.y+=.13*scale;crowdDummy.scale.setScalar(.58*scale);crowdDummy.updateMatrix();crowdHeads.setMatrixAt(crowdIndex,crowdDummy.matrix);crowdHeads.setColorAt(crowdIndex,new THREE.Color(['#d5a17b','#bd8462','#e2b99a','#9e684d'][seed%4]));crowdIndex++}
for(const side of [-1,1])for(let row=0;row<3;row++)for(let seat=0;seat<56;seat++)addSpectator(-8.65+seat*.315,.14+row*.29,side*(6.12+row*.58),seat+row*3+(side>0?2:0));
for(const side of [-1,1])for(let row=0;row<3;row++)for(let seat=0;seat<44;seat++)addSpectator(side*(10.65+row*.58),.14+row*.29,-7.05+seat*.325,seat+row*3+(side>0?4:0));
for(const group of [crowdBody,crowdHeads]){group.instanceMatrix.needsUpdate=true;if(group.instanceColor)group.instanceColor.needsUpdate=true;group.castShadow=false;group.receiveShadow=false;scene.add(group)}
function line(x,z,w,d){box(w,.035,d,x,.012,z,lineMat)}
line(0,-5.35,18,.055);line(0,5.35,18,.055);line(-8.95,0,.055,10.7);line(8.95,0,.055,10.7);line(0,0,.045,10.7);
const circle=new THREE.Mesh(new THREE.TorusGeometry(1.55,.022,8,72),lineMat);circle.rotation.x=Math.PI/2;circle.position.y=.014;scene.add(circle);const spot=new THREE.Mesh(new THREE.CircleGeometry(.055,24),lineMat);spot.rotation.x=-Math.PI/2;spot.position.y=.018;scene.add(spot);
for(const s of [-1,1]){line(s*7.55,0,2.9,.045);line(s*6.1,0,.045,6.3);line(s*7.55,-3.15,2.9,.045);line(s*7.55,3.15,2.9,.045);for(const z of [-.6,.6])box(.07,.9,.07,s*9,.45,z,lineMat);box(.07,.07,1.2,s*9,.9,0,lineMat);const netMat=new THREE.MeshBasicMaterial({color:"#edf4e8",transparent:true,opacity:.26,toneMapped:false});for(let z=-.6;z<=.61;z+=.2)box(.014,.84,.014,s*10,.45,z,netMat);for(let y=.18;y<=.82;y+=.16)box(.014,.012,1.18,s*10,y,0,netMat);for(const z of [-.6,.6])box(.95,.014,.014,s*9.5,.04,z,netMat);box(.95,.014,.014,s*9.5,.86,0,netMat);}
// Simple pitch-side boards frame the playing surface.
for(const sx of [-1,1])for(const sz of [-1,1]){const points=[];for(let n=0;n<=12;n++){const angle=n/12*Math.PI/2;points.push(new THREE.Vector3(sx*(9-.18*Math.cos(angle)),.016,sz*(5.5-.18*Math.sin(angle))))}scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),lineMat))}
// Regulation penalty arcs and spots at both ends.
for(const s of [-1,1]){const points=[];for(let n=0;n<=32;n++){const angle=(-Math.PI/3)+(n/32)*(Math.PI*2/3);points.push(new THREE.Vector3(s*7.15-s*1.32*Math.cos(angle),.016,1.32*Math.sin(angle)))}const arc=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),lineMat);scene.add(arc);const mark=new THREE.Mesh(new THREE.CircleGeometry(.055,18),lineMat);mark.rotation.x=-Math.PI/2;mark.position.set(s*7.15,.018,0);scene.add(mark)}
// Red corner pennants make each touchline corner easy to read.
for(const x of [-8.82,8.82])for(const z of [-5.28,5.28]){const pole=mat('#e5e2d5',.48,.3);box(.025,1,.025,x,.5,z,pole);const flagGeo=new THREE.BufferGeometry(),dir=x<0?1:-1;flagGeo.setAttribute('position',new THREE.Float32BufferAttribute([x,.94,z,x+dir*.34,.83,z,x,.7,z],3));flagGeo.setIndex([0,1,2]);flagGeo.computeVertexNormals();scene.add(new THREE.Mesh(flagGeo,new THREE.MeshStandardMaterial({color:'#b8323b',side:THREE.DoubleSide,roughness:.8})));}
for(const s of [-1,1])box(18,.28,.22,0,.16,s*5.68,mat('#1b2a22',.72,.08));
// Four corner masts with broad, bright LED heads that remain readable in the orbit view.
for(const x of [-8.55,8.55])for(const z of [-5.85,5.85]){const mast=mat('#40564a',.62,.22),frame=mat('#26372e',.55,.3),lamp=new THREE.MeshBasicMaterial({color:'#fff2c9',toneMapped:false});box(.09,2.65,.09,x,1.325,z,mast);box(.78,.13,.2,x,2.65,z,frame);for(let j=-2;j<=2;j++)box(.115,.095,.045,x+j*.135,2.65,z+Math.sign(z)*.115,lamp)}
for(const x of [-8.55,8.55])for(const z of [-5.85,5.85]){const wash=new THREE.SpotLight(0xfff3dc,.4,18,Math.PI/5,.55,1.4);wash.position.set(x,2.55,z);wash.target.position.set(x*.28,0,z*.2);scene.add(wash,wash.target)}
// Project title sprites are laid flat-facing toward the camera and have a soft lit backing.
function labelTexture(project){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const c=canvas.getContext('2d');c.clearRect(0,0,512,128);c.fillStyle='#09120de8';c.strokeStyle='#'+project.color.toString(16).padStart(6,'0');c.lineWidth=5;roundRect(c,7,12,498,104,16);c.fill();c.stroke();c.textAlign='center';c.fillStyle='#f5f0d8';c.font='bold 27px Arial';c.fillText(project.name,256,58);c.fillStyle='#'+project.color.toString(16).padStart(6,'0');c.font='bold 17px Arial';c.fillText(project.role,256,88);const tex=new THREE.CanvasTexture(canvas);tex.encoding=THREE.sRGBEncoding;return tex}
function roundRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
const pickables=[];const movers=[];
function makePerson(project,index){
 const root=new THREE.Group();root.position.set(project.pos[0],0,project.pos[2]);scene.add(root);
 const home=project.team==='home';
 const kit=mat(home?'#b8323b':'#e7c66e',.5,.02), trim=mat(home?'#f5ead7':'#fff4d1',.58,.02), skin=mat(['#d5a17b','#bd8462','#e2b99a','#9e684d'][index%4],.82), shorts=mat(home?'#20242b':'#27382f',.64), socks=mat(home?'#eee7da':'#293b31',.64), boot=mat('#111416',.48,.04);
 const body=new THREE.Group();body.position.y=1.04;root.add(body);
 const sphere=(r,seg=18)=>new THREE.Mesh(new THREE.SphereGeometry(r,seg,14),skin);
 const torso=new THREE.Mesh(new THREE.CylinderGeometry(.235,.29,.55,20,1),kit);torso.position.y=.04;torso.castShadow=true;body.add(torso);
 for(const side of [-1,1]){const shoulder=new THREE.Mesh(new THREE.SphereGeometry(.145,14,10),kit);shoulder.scale.set(1,.82,1);shoulder.position.set(side*.205,.22,0);shoulder.castShadow=true;body.add(shoulder)}
 const crest=new THREE.Mesh(new THREE.CircleGeometry(.045,14),trim);crest.position.set(.13,.1,.25);body.add(crest);
 const stripe=new THREE.Mesh(new THREE.BoxGeometry(.035,.4,.014),trim);stripe.position.set(.238,.02,.02);stripe.castShadow=true;body.add(stripe);const stripeFar=stripe.clone();stripeFar.position.x=-.238;body.add(stripeFar);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.075,.09,.14,12),skin);neck.position.y=.37;body.add(neck);
 const head=sphere(.145,20);head.position.y=.55;head.castShadow=true;body.add(head);
 const eyeMat=mat('#25211d',.45);for(const side of [-1,1]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.012,8,8),eyeMat);eye.position.set(side*.043,.565,.137);body.add(eye);const ear=sphere(.027,10);ear.position.set(side*.142,.54,0);body.add(ear)}
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.15,18,10,0,Math.PI*2,0,Math.PI*.56),dark);hair.position.y=.585;body.add(hair);
 const hips=new THREE.Mesh(new THREE.BoxGeometry(.46,.25,.29),shorts);hips.position.y=-.31;hips.castShadow=true;body.add(hips);
 // Subtle collar and sleeve trim make each figure read as a football kit.
 const collar=new THREE.Mesh(new THREE.TorusGeometry(.09,.018,6,20),trim);collar.position.y=.325;collar.rotation.x=Math.PI/2;body.add(collar);
 const armPivots=[],legPivots=[];
 for(const side of [-1,1]){
   const arm=new THREE.Group();arm.position.set(side*.29,.23,0);body.add(arm);
   const sleeve=new THREE.Mesh(new THREE.CylinderGeometry(.085,.09,.19,12),kit);sleeve.position.set(0,-.04,0);sleeve.rotation.z=side*.16;arm.add(sleeve);
   const forearm=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,.25,10),skin);forearm.position.set(0,-.235,.012);forearm.rotation.z=-side*.05;arm.add(forearm);
   const hand=sphere(.055,12);hand.position.set(0,-.37,.02);arm.add(hand);armPivots.push(arm);
   const leg=new THREE.Group();leg.position.set(side*.14,-.34,0);body.add(leg);
   const thigh=new THREE.Mesh(new THREE.CylinderGeometry(.105,.09,.34,12),shorts);thigh.position.y=-.16;thigh.castShadow=true;leg.add(thigh);
   const shin=new THREE.Mesh(new THREE.CylinderGeometry(.068,.075,.34,16),socks);shin.position.y=-.48;shin.castShadow=true;leg.add(shin);
   const knee=new THREE.Mesh(new THREE.SphereGeometry(.074,12,10),socks);knee.position.set(0,-.33,.006);knee.castShadow=true;leg.add(knee);
   const sockBand=new THREE.Mesh(new THREE.CylinderGeometry(.071,.073,.035,14),trim);sockBand.position.y=-.36;leg.add(sockBand);
   const shoe=new THREE.Mesh(new THREE.BoxGeometry(.13,.085,.24),boot);shoe.position.set(0,-.675,.07);shoe.castShadow=true;leg.add(shoe);const sole=new THREE.Mesh(new THREE.BoxGeometry(.135,.022,.245),mat('#34332e',.72));sole.position.set(0,-.72,.07);leg.add(sole);
   const laceMat=mat('#c9c5b7',.85);for(let lace=0;lace<3;lace++){const laceBar=new THREE.Mesh(new THREE.BoxGeometry(.075,.009,.012),laceMat);laceBar.position.set(0,-.627,.015+lace*.04);leg.add(laceBar)}
   for(let stud=0;stud<3;stud++){const cleat=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.018,6),boot);cleat.position.set((stud-1)*.04,-.733,.145);leg.add(cleat)}legPivots.push(leg);
 }
 const numCanvas=document.createElement('canvas');numCanvas.width=64;numCanvas.height=64;const nc=numCanvas.getContext('2d');nc.clearRect(0,0,64,64);nc.fillStyle=home?'#fff3dc':'#29372f';nc.font='bold 44px Arial';nc.textAlign='center';nc.textBaseline='middle';nc.fillText(String(project.number),32,33);
 const numTex=new THREE.CanvasTexture(numCanvas);numTex.encoding=THREE.sRGBEncoding;
 const number=new THREE.Mesh(new THREE.PlaneGeometry(.22,.23),new THREE.MeshBasicMaterial({map:numTex,transparent:true,depthWrite:false}));number.position.set(0,.02,.292);body.add(number);
 const ringColor=home?0xe95855:0xf1cf77;const ring=new THREE.Mesh(new THREE.TorusGeometry(.35,.018,8,32),new THREE.MeshBasicMaterial({color:ringColor,transparent:true,opacity:.7}));ring.rotation.x=Math.PI/2;ring.position.y=.018;root.add(ring);
 const tag=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTexture(project),transparent:true,depthWrite:false}));tag.scale.set(2.45,.61,1);tag.position.set(0,2.05,0);tag.visible=false;root.add(tag);
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.userData.project=project;pickables.push(o)}});
 const direction=home?1:-1;root.rotation.y=direction*Math.PI/2;
 movers.push({root,body,arms:armPivots,legs:legPivots,tag,phase:index*.91,project,home,direction,formation:new THREE.Vector3(project.pos[0],0,project.pos[2]),lastPosition:root.position.clone(),heading:direction*Math.PI/2});return root
}

projects.forEach(makePerson);
// Replace the procedural fallback figures with one shared, real-scale, rigged footballer asset.
const playerLoader=new THREE.GLTFLoader();
playerLoader.load('assets/footballer.glb',gltf=>{
 movers.forEach(m=>{
  for(let i=pickables.length-1;i>=0;i--)if(pickables[i].userData.project===m.project)pickables.splice(i,1);
  const model=THREE.SkeletonUtils.clone(gltf.scene),materials=new Map();
  model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;o.userData.project=m.project;const recolour=material=>{if(!materials.has(material)){const local=material.clone();if(local.name==='Kit_Red'||local.name==='Sock_Red')local.color.set(m.home?'#b8323b':'#e7c66e');if(local.name==='Kit_White'&&!m.home)local.color.set('#313c35');materials.set(material,local)}return materials.get(material)};o.material=Array.isArray(o.material)?o.material.map(recolour):recolour(o.material);pickables.push(o)});
  m.body.visible=false;m.root.add(model);m.model=model;m.mixer=new THREE.AnimationMixer(model);m.actions={};
  for(const clip of gltf.animations){const action=m.mixer.clipAction(clip);action.setLoop(THREE.LoopRepeat,Infinity);m.actions[clip.name.toLowerCase()]=action}
  m.currentAction=m.actions.idle||Object.values(m.actions)[0];m.currentAction?.play();
 });
},undefined,error=>console.warn('Footballer model unavailable; keeping the built-in player figures.',error));
// A real 3D ball rolls along the center spot, in leather white with smooth dark seams.
const ball=new THREE.Group();scene.add(ball);
const ballRadius=.21,ballSkin=mat('#f0eee5',.72,.015),panelSkin=mat('#101216',.64,.015);
const ballCore=new THREE.Mesh(new THREE.SphereGeometry(ballRadius,32,24),ballSkin);ballCore.castShadow=true;ballCore.receiveShadow=true;ball.add(ballCore);
// Twelve inset-style pentagons create a proper three-dimensional match ball.
const phi=(1+Math.sqrt(5))/2,panelDirections=[];
for(const a of [-1,1])for(const b of [-1,1])panelDirections.push(new THREE.Vector3(0,a,b*phi),new THREE.Vector3(a,b*phi,0),new THREE.Vector3(b*phi,0,a));
for(const direction of panelDirections){const normal=direction.normalize(),axis=Math.abs(normal.y)<.9?new THREE.Vector3(0,1,0):new THREE.Vector3(1,0,0),u=new THREE.Vector3().crossVectors(normal,axis).normalize(),v=new THREE.Vector3().crossVectors(normal,u).normalize(),edge=[];for(let k=0;k<5;k++){const angle=k*Math.PI*2/5;edge.push(normal.clone().multiplyScalar(Math.cos(.39)).addScaledVector(u,Math.sin(.39)*Math.cos(angle)).addScaledVector(v,Math.sin(.39)*Math.sin(angle)).multiplyScalar(ballRadius+.002))}const panelCenter=normal.clone().multiplyScalar(ballRadius+.003),verts=[];for(let k=0;k<5;k++)verts.push(...panelCenter.toArray(),...edge[k].toArray(),...edge[(k+1)%5].toArray());const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.computeVertexNormals();const patch=new THREE.Mesh(geo,panelSkin);patch.castShadow=true;patch.receiveShadow=true;ball.add(patch)}
ball.position.set(0,.22,.1);const ballShadow=new THREE.Mesh(new THREE.CircleGeometry(.13,20),new THREE.MeshBasicMaterial({color:'#07140c',transparent:true,opacity:.24,depthWrite:false,toneMapped:false}));ballShadow.rotation.x=-Math.PI/2;scene.add(ballShadow);// Curved pass lanes pulse beneath the moving project players.
// No decorative passing lines; only regulation pitch markings.
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let selected=null;
function show(project){selected=project;scout.innerHTML=`<b>${project.name} \u00b7 ${project.role}</b><span>${project.desc} <a href="${project.url}" target="_blank" rel="noreferrer" style="color:#f6d56e">Open project ↗</a></span>`}
function pointerMove(e){const r=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width)*2-1;pointer.y=-((e.clientY-r.top)/r.height)*2+1;ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(pickables,false)[0];const project=hit?.object.userData.project||null;renderer.domElement.style.cursor=hit?'pointer':'grab';movers.forEach(m=>{m.tag.visible=m.project===project});if(project)show(project)}
renderer.domElement.addEventListener('pointermove',pointerMove);renderer.domElement.addEventListener('pointerleave',()=>{movers.forEach(m=>{m.tag.visible=false});renderer.domElement.style.cursor='grab'});renderer.domElement.addEventListener('click',()=>{ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(pickables,false)[0];const project=hit?.object.userData.project;if(project){show(project);movers.forEach(m=>{m.tag.visible=m.project===project})}});
const squads={home:[0,2,4],away:[1,3,5,6]};
function seeded(round,step){const x=Math.sin((round+1)*91.7+(step+3)*27.3)*43758.5453;return x-Math.floor(x)}
function choosePass(roster,from,direction,round,step,avoid=-1){const options=roster.filter(i=>i!==from&&i!==avoid);const weighted=options.map(i=>{const p=movers[i].formation,origin=movers[from].formation;const forward=(p.x-origin.x)*direction;const width=Math.abs(p.z-origin.z);return {i,w:Math.max(.12,1.05+forward*.12+Math.min(width,4)*.06+seeded(round,step+i)*.72)}});let pick=seeded(round,step+41)*weighted.reduce((a,b)=>a+b.w,0);for(const item of weighted){pick-=item.w;if(pick<=0)return item.i}return weighted[weighted.length-1].i}
function chooseTurnover(from,opponents,round,step){const origin=movers[from].formation;const ranked=opponents.map(i=>({i,d:origin.distanceTo(movers[i].formation)})).sort((a,b)=>a.d-b.d);return ranked[Math.min(ranked.length-1,seeded(round,step+73)<.7?0:1)].i}
function buildPlaySequence(round){const events=[];let carrier=squads.home[round%squads.home.length];let previous=-1;for(let phase=0;phase<2;phase++){const team=phase===0?'home':'away',roster=squads[team],opponents=squads[team==='home'?'away':'home'],direction=team==='home'?1:-1,passes=3+((round+phase)%2),visited=new Set([carrier]);for(let step=0;step<passes;step++){let candidates=roster.filter(i=>i!==carrier&&!visited.has(i));if(!candidates.length)candidates=roster;const target=choosePass(candidates,carrier,direction,round,step+phase*11,previous);const distance=movers[carrier].formation.distanceTo(movers[target].formation);events.push({from:carrier,to:target,loft:distance>7?.12:(seeded(round,step+phase*13)>.77?.06:.025)});previous=carrier;carrier=target;visited.add(carrier)}const intercepted=phase===0?chooseTurnover(carrier,opponents,round,phase+31):squads.home[(round+1)%squads.home.length];events.push({from:carrier,to:intercepted,loft:.06});previous=carrier;carrier=intercepted}return events}
let round=0,playSequence=buildPlaySequence(round),passDurations=[],cycleDuration=0;

const kickoff=movers[playSequence[0].from];ball.position.set(kickoff.root.position.x+kickoff.direction*.32,.22,kickoff.root.position.z);
function timeSequence(){passDurations=playSequence.map(e=>Math.max(1.8,movers[e.from].formation.distanceTo(movers[e.to].formation)/2));cycleDuration=passDurations.reduce((a,b)=>a+b,0)}timeSequence();
const clock=new THREE.Clock();let elapsed=0,playTime=0;
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(host);resize();
function animate(){
 requestAnimationFrame(animate);const delta=Math.min(clock.getDelta(),.05);elapsed+=delta;const t=elapsed;
 playTime+=delta;while(playTime>=cycleDuration){playTime-=cycleDuration;round++;playSequence=buildPlaySequence(round);timeSequence()}let sequenceTime=playTime,eventIndex=0;while(sequenceTime>=passDurations[eventIndex]){sequenceTime-=passDurations[eventIndex];eventIndex++}
 const event=playSequence[eventIndex],progress=THREE.MathUtils.clamp(sequenceTime/passDurations[eventIndex],0,1),passProgress=progress*progress*(3-2*progress);
 const passer=movers[event.from],receiver=movers[event.to];
 const start=new THREE.Vector3(passer.root.position.x+passer.direction*.32,.22,passer.root.position.z);
 const finish=new THREE.Vector3(receiver.root.position.x+receiver.direction*.32,.22,receiver.root.position.z);
 const ballPos=new THREE.Vector3().lerpVectors(start,finish,passProgress);ballPos.z+=Math.sin(progress*Math.PI)*.12;ballPos.y+=Math.sin(progress*Math.PI)*event.loft;
 const possessionHome=passer.home,attackDir=possessionHome?1:-1;
 // Defenders shift toward the ball as a unit; the nearest one closes it down.
 let presser=-1,presserDistance=Infinity;
 movers.forEach((m,i)=>{if(m.home===possessionHome)return;const d=Math.hypot(m.formation.x-ballPos.x,m.formation.z-ballPos.z);if(d<presserDistance){presserDistance=d;presser=i}});
 const moveAlpha=1-Math.exp(-2.15*delta);
 movers.forEach((m,i)=>{
   const attackOffset=attackDir*(m.home === possessionHome ? .38 : -.24);
   let tx=m.formation.x+attackOffset+(ballPos.x-m.formation.x)*.24;
   let tz=m.formation.z+(ballPos.z-m.formation.z)*.26;
   if(m.home===possessionHome){const lane=(i+round)%3;tx+=attackDir*(lane===0?.58:lane===1?-.22:.18);tz+=Math.sin(t*.22+m.phase)*.26;if(i===event.from)tx+=attackDir*.62;
   if(i===event.to){tx+=attackDir*.3;tz+=(ballPos.z-m.formation.z)*.12}}else{const cover=(i+round)%3;tz+=Math.sign(ballPos.z-m.formation.z||1)*(.16+cover*.07);if(i===presser){tx+=(ballPos.x-m.formation.x)*.36;tz+=(ballPos.z-m.formation.z)*.36}}

   tx+=Math.sin(t*.32+m.phase)*.12;tz+=Math.cos(t*.27+m.phase*1.4)*.14;
   const targetX=THREE.MathUtils.clamp(tx,-8.15,8.15),targetZ=THREE.MathUtils.clamp(tz,-4.65,4.65);
   const travel=Math.hypot(targetX-m.root.position.x,targetZ-m.root.position.z);
   m.root.position.x+=(targetX-m.root.position.x)*moveAlpha;m.root.position.z+=(targetZ-m.root.position.z)*moveAlpha;
   const run=THREE.MathUtils.clamp(travel*1.5+.16,.16,.9);
    if(m.mixer){const clipName=run>.64?'run':run>.4?'walk':'idle',nextAction=m.actions[clipName];if(nextAction&&nextAction!==m.currentAction){nextAction.reset().play();m.currentAction?.crossFadeTo(nextAction,.24,true);m.currentAction=nextAction}m.mixer.update(delta)}
   const gait=t*7.2+m.phase;m.root.position.y=.012+Math.abs(Math.sin(gait*2))*.026*run;
   const faceX=(i===event.from||i===presser)?ballPos.x-m.root.position.x:targetX-m.root.position.x,faceZ=(i===event.from||i===presser)?ballPos.z-m.root.position.z:targetZ-m.root.position.z;const desiredHeading=Math.atan2(faceX,faceZ),turn=THREE.MathUtils.euclideanModulo(desiredHeading-m.heading+Math.PI,Math.PI*2)-Math.PI;m.heading+=turn*Math.min(1,delta*4.5);m.root.rotation.y=m.heading;
   m.body.rotation.x=.035+Math.min(.1,travel*.015);m.body.rotation.z=THREE.MathUtils.clamp((targetX-m.root.position.x)*-.045,-.08,.08)+Math.sin(gait)*.025*run;
   m.arms.forEach((a,j)=>{a.rotation.x=Math.sin(gait+(j?Math.PI:0))*.38*run;a.rotation.z=(j?1:-1)*(.04+Math.min(.12,travel*.012))});
   m.legs.forEach((l,j)=>{l.rotation.x=Math.sin(gait+(j?Math.PI:0))*.62*run});
   const scale=m.project===selected?1.1:1;m.root.scale.setScalar(THREE.MathUtils.lerp(m.root.scale.x,scale,.08));
 });
 const fromNow=movers[event.from].root.position,toNow=movers[event.to].root.position;
 ball.position.set(THREE.MathUtils.lerp(fromNow.x+passer.direction*.32,toNow.x+receiver.direction*.32,passProgress),.22+Math.sin(progress*Math.PI)*event.loft,THREE.MathUtils.lerp(fromNow.z,toNow.z,passProgress)+Math.sin(progress*Math.PI)*.12);
 const rollDx=ball.position.x-(ball.userData.lastX??ball.position.x),rollDz=ball.position.z-(ball.userData.lastZ??ball.position.z);ball.rotation.x+=rollDz/ballRadius;ball.rotation.z-=rollDx/ballRadius;ball.userData.lastX=ball.position.x;ball.userData.lastZ=ball.position.z;
 const flightHeight=Math.max(0,ball.position.y-.22);ballShadow.position.set(ball.position.x,.012,ball.position.z);ballShadow.material.opacity=Math.max(.1,.24-flightHeight*.6);const shadowScale=1+flightHeight*.5;ballShadow.scale.set(shadowScale,shadowScale,shadowScale);

 controls.update();renderer.render(scene,camera);host.querySelector('.pitch-fallback')?.remove()
}
animate();
