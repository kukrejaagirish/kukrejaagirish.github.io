(()=>{
'use strict';
const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let threatMode=false;

// Boot overlay
const bootScreen=document.getElementById('boot-screen'),bootLog=document.getElementById('boot-log'),bootBar=document.getElementById('boot-bar'),bootSkip=document.getElementById('boot-skip');
const bootLines=['[OK] Initializing GHOST kernel interface...','[OK] Mounting MCP security modules (SHURI / A.E.G.I.S. / L.O.K.I.)...','[OK] Loading WebGL 3D neural defense core...','[OK] Syncing 42 GitHub repos & IEEE DOI 10.5281/zenodo.25284512...','[ACCESS GRANTED] Welcome to GK://SEC'];
let bootDone=false;
const closeBoot=()=>{if(bootDone)return;bootDone=true;bootScreen.classList.add('hidden')};
bootSkip.addEventListener('click',closeBoot);
if(prefersReduced){closeBoot()}else{bootLines.forEach((l,i)=>setTimeout(()=>{if(bootDone)return;const d=document.createElement('div');d.textContent=l;bootLog.appendChild(d);bootBar.style.width=`${Math.round(((i+1)/bootLines.length)*100)}%`},i*170));setTimeout(closeBoot,1080)}

// Typing roles
const typedEl=document.getElementById('typed-role');
const roles=['MCP & Agentic AI Security Researcher','Creator of gk-lang & GHOST OS','CI/CD Supply Chain & SOC Automation','Starlink UT Reverse Engineering (A.S.T.R.A.)','Open to Remote Full-Time Cybersecurity Roles'];
let rIdx=0,cIdx=0,deleting=false;
function tickType(){
  const w=roles[rIdx];
  if(!deleting){cIdx++;typedEl.textContent=w.slice(0,cIdx);if(cIdx>=w.length){deleting=true;return setTimeout(tickType,1600)}return setTimeout(tickType,42)}
  cIdx--;typedEl.textContent=w.slice(0,cIdx);
  if(cIdx<=0){deleting=false;rIdx=(rIdx+1)%roles.length;return setTimeout(tickType,320)}
  return setTimeout(tickType,22);
}
if(prefersReduced)typedEl.textContent=roles[0];else tickType();

// Matrix rain canvas
const mc=document.getElementById('bg-matrix'),mCtx=mc.getContext('2d');
let mDrops=[];const mChars='01アイウエオカキクケコ∑∆Ωλ#/$>*';
function resizeMatrix(){mc.width=window.innerWidth;mc.height=window.innerHeight;mDrops=Array.from({length:Math.floor(mc.width/18)},()=>Math.random()*-40)}
resizeMatrix();window.addEventListener('resize',resizeMatrix);
if(!prefersReduced)setInterval(()=>{
  if(document.hidden)return;
  mCtx.fillStyle='rgba(3,7,11,0.08)';mCtx.fillRect(0,0,mc.width,mc.height);
  mCtx.fillStyle=threatMode?'#ff2e63':'#00ff9c';mCtx.font='13px JetBrains Mono, monospace';
  for(let i=0;i<mDrops.length;i++){
    mCtx.fillText(mChars[Math.floor(Math.random()*mChars.length)],i*18,mDrops[i]*18);
    if(mDrops[i]*18>mc.height&&Math.random()>0.975)mDrops[i]=0;
    mDrops[i]+=0.65;
  }
},65);

// Three.js 3D Cyber Defense Core
let update3DColors=()=>{};
function init3D(){
  if(typeof THREE==='undefined'||prefersReduced)return;
  const canvas=document.getElementById('bg-webgl');
  let renderer;try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true})}catch{return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.setSize(window.innerWidth,window.innerHeight);
  const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x03070b,0.042);
  const camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.1,100);
  camera.position.set(0,0.8,12.5);
  const coreGroup=new THREE.Group();coreGroup.position.set(window.innerWidth<980?0:3.2,0.2,0);scene.add(coreGroup);
  const icoMat=new THREE.LineBasicMaterial({color:0x00ff9c,transparent:true,opacity:0.28});
  const icoMesh=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(3.2,1)),icoMat);coreGroup.add(icoMesh);
  const innerMat=new THREE.LineBasicMaterial({color:0x00d4ff,transparent:true,opacity:0.55});
  const innerMesh=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.OctahedronGeometry(1.45,0)),innerMat);coreGroup.add(innerMesh);
  const solidMat=new THREE.MeshBasicMaterial({color:0x00ff9c,transparent:true,opacity:0.08});
  const solidCore=new THREE.Mesh(new THREE.IcosahedronGeometry(0.9,1),solidMat);coreGroup.add(solidCore);
  const ringMat1=new THREE.MeshBasicMaterial({color:0x00ff9c,transparent:true,opacity:0.24,side:THREE.DoubleSide});
  const ring1=new THREE.Mesh(new THREE.RingGeometry(4.1,4.18,64),ringMat1);ring1.rotation.x=Math.PI/2.2;coreGroup.add(ring1);
  const ringMat2=new THREE.MeshBasicMaterial({color:0x00d4ff,transparent:true,opacity:0.2,side:THREE.DoubleSide});
  const ring2=new THREE.Mesh(new THREE.RingGeometry(4.8,4.86,64),ringMat2);ring2.rotation.x=Math.PI/1.5;ring2.rotation.y=Math.PI/4;coreGroup.add(ring2);
  const pCount=260,pos=new Float32Array(pCount*3);
  for(let i=0;i<pCount;i++){pos[i*3]=(Math.random()-0.5)*34;pos[i*3+1]=(Math.random()-0.5)*20;pos[i*3+2]=(Math.random()-0.5)*22}
  const pGeo=new THREE.BufferGeometry();pGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pMat=new THREE.PointsMaterial({color:0x00d4ff,size:0.085,transparent:true,opacity:0.65});
  const particles=new THREE.Points(pGeo,pMat);scene.add(particles);
  const grid=new THREE.GridHelper(60,44,0x00ff9c,0x0b3a3a);grid.position.y=-6.2;grid.material.transparent=true;grid.material.opacity=0.22;scene.add(grid);
  update3DColors=(t)=>{
    const p=t?0xff2e63:0x00ff9c,s=t?0xff8c42:0x00d4ff;
    icoMat.color.setHex(p);solidMat.color.setHex(p);ringMat1.color.setHex(p);innerMat.color.setHex(s);ringMat2.color.setHex(s);pMat.color.setHex(s);grid.material.color.setHex(p);
  };
  const mouse={x:0,y:0};
  window.addEventListener('mousemove',e=>{mouse.x=(e.clientX/window.innerWidth-0.5)*2;mouse.y=(e.clientY/window.innerHeight-0.5)*2},{passive:true});
  window.addEventListener('resize',()=>{camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);coreGroup.position.x=window.innerWidth<980?0:3.2});
  const clock=new THREE.Clock();
  (function animate(){
    requestAnimationFrame(animate);if(document.hidden)return;
    const t=clock.getElapsedTime(),sr=Math.min(window.scrollY/Math.max(document.body.scrollHeight,1),1);
    icoMesh.rotation.y=t*0.16;icoMesh.rotation.x=t*0.09;innerMesh.rotation.y=-t*0.34;innerMesh.rotation.z=t*0.2;
    solidCore.scale.setScalar(1+Math.sin(t*2.2)*0.08);ring1.rotation.z=t*0.25;ring2.rotation.z=-t*0.18;particles.rotation.y=t*0.025;grid.position.z=(t*1.4)%1.36;
    camera.position.x+=(mouse.x*1.2-camera.position.x)*0.04;camera.position.y+=((0.8-mouse.y*0.7-sr*1.4)-camera.position.y)*0.04;camera.position.z=12.5-sr*2.2;
    camera.lookAt(window.innerWidth<980?0:1.2,-sr*0.8,0);renderer.render(scene,camera);
  })();
}
window.addEventListener('load',init3D);

// FX toggle + Toast + Mobile nav
const fxToggle=document.getElementById('fx-toggle'),toastEl=document.getElementById('toast');let toastTimer=null;
const showToast=m=>{toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2200)};
fxToggle.addEventListener('click',()=>{threatMode=!threatMode;document.body.classList.toggle('threat-mode',threatMode);update3DColors(threatMode);if(window.__setGlobeThreat)window.__setGlobeThreat(threatMode);fxToggle.textContent=threatMode?'DEF':'FX';showToast(threatMode?'THREAT MODE ENGAGED':'DEFENSE MODE RESTORED')});
const menuToggle=document.getElementById('menu-toggle'),navLinks=document.getElementById('nav-links');
menuToggle.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));

// 3D Tilt floating cards with dynamic glare
const canHover=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
function attachTilt(el){
  if(prefersReduced||!canHover||el.dataset.tiltBound)return;
  el.dataset.tiltBound='1';
  const maxRot=el.classList.contains('globe-shell')?3.2:el.classList.contains('holo-frame')?9:7.5;
  el.addEventListener('pointerenter',()=>{el.classList.add('is-tilting')});
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width;
    const py=(e.clientY-r.top)/r.height;
    const x=px-0.5,y=py-0.5;
    el.style.setProperty('--mx',`${(px*100).toFixed(1)}%`);
    el.style.setProperty('--my',`${(py*100).toFixed(1)}%`);
    el.style.setProperty('--glare-opacity','1');
    el.style.transform=`perspective(1000px) rotateX(${(-y*maxRot*2).toFixed(2)}deg) rotateY(${(x*maxRot*2).toFixed(2)}deg) translateY(-4px) scale3d(1.01,1.01,1.01)`;
  },{passive:true});
  el.addEventListener('pointerleave',()=>{
    el.classList.remove('is-tilting');
    el.style.setProperty('--glare-opacity','0');
    el.style.transform='';
  });
}
document.querySelectorAll('[data-tilt]').forEach(attachTilt);

// Projects Arsenal
const PROJECTS=[
  {name:'SHURI v1.0.0',cat:'ai-mcp',catLabel:'AI / MCP',badge:'AWESOME-AI',desc:'Zero-dependency MCP server, .cursorrules, CLAUDE.md & SKILL.md security scanner with UnicodeStegoGuard, SARIF 2.1.0, and GitHub Action.',tags:['MCP','SARIF','Unicode','5/5 Tests'],github:'https://github.com/kukrejaagirish/shuri-mcp-security',hashnode:'https://hashnode.com/@kukrejagirish'},
  {name:'S.H.I.E.L.D. AI',cat:'ai-mcp',catLabel:'AI / MCP',badge:'GLAMA',desc:'Autonomous Cyber Defense Copilot & JSON-RPC 2.0 stdio MCP server for IaC secrets, IAM least privilege, and SOC alert triage.',tags:['MCP','IAM','SOC','6/6 Tests'],github:'https://github.com/kukrejaagirish/shield-ai'},
  {name:'A.E.G.I.S. AI Firewall',cat:'ai-mcp',catLabel:'AI / MCP',badge:'GLAMA',desc:'Agentic AI & MCP runtime firewall covering 8 rules (AEGIS-001..008) mapped to OWASP LLM & MCP 2025 with session trace evaluator.',tags:['Firewall','OWASP LLM','MCP','7/7 Tests'],github:'https://github.com/kukrejaagirish/aegis-ai-firewall'},
  {name:'L.O.K.I.',cat:'ai-mcp',catLabel:'AI / MCP',badge:'MCP',desc:'OAuth consent phishing, shadow AI app & rogue token hunter with revocation playbooks and JSON-RPC 2.0 MCP server.',tags:['OAuth','Shadow AI','MCP','6/6 Tests'],github:'https://github.com/kukrejaagirish/loki-oauth-defense'},
  {name:'JOCASTA',cat:'ai-mcp',catLabel:'AI / MCP',badge:'A+ 98.6',desc:'Enterprise LLM red teaming, prompt injection firewall & RAG poisoning defense engine mapped to OWASP GenAI Top 10 & MITRE ATLAS.',tags:['LLM Red Team','RAG','ATLAS','6/6 Tests'],github:'https://github.com/kukrejaagirish/jocasta-ai-redteaming'},
  {name:'V.A.L.K.Y.R.I.E.',cat:'cloud-api',catLabel:'CLOUD / API',badge:'GLAMA',desc:'Employee access audit & offboarding automation (JML / IAM governance) with playbook engine and MCP security server.',tags:['IAM','JML','MCP','6/6 Tests'],github:'https://github.com/kukrejaagirish/valkyrie-iam-offboarding'},
  {name:'O.D.I.N.',cat:'cloud-api',catLabel:'CLOUD / API',badge:'GLAMA',desc:'Third-party vendor cyber risk assessment (TPRM) & supply chain due diligence engine with APPROVED/CONDITIONAL/BLOCKED gates.',tags:['TPRM','Supply Chain','MCP','8/8 Tests'],github:'https://github.com/kukrejaagirish/odin-vendor-risk'},
  {name:'H.E.I.M.D.A.L.L. SOC',cat:'soc-dfir',catLabel:'SOC / DFIR',badge:'GLAMA',desc:'Autonomous SOC alert triage, MITRE ATT&CK threat hunter & NIST SP 800-61 playbook engine with stdio MCP server.',tags:['SOC','MITRE','NIST 800-61','6/6 Tests'],github:'https://github.com/kukrejaagirish/heimdall-soc-triage',hashnode:'https://lnkd.in/p/dMKdp86S'},
  {name:'B.I.F.R.O.S.T.',cat:'cloud-api',catLabel:'CLOUD / API',badge:'GLAMA',desc:'OWASP API Security Top 10 2023 scanner, JWT & shadow API auditor with JSON-RPC 2.0 MCP security server.',tags:['OWASP API','JWT','MCP','6/6 Tests'],github:'https://github.com/kukrejaagirish/bifrost-api-security'},
  {name:'V.I.S.I.O.N. IaC',cat:'cloud-api',catLabel:'CLOUD / API',badge:'GLAMA',desc:'Cloud & IaC security auditor scanning Terraform, Kubernetes, and Dockerfiles with stdio MCP security server.',tags:['Terraform','K8s','Docker','6/6 Tests'],github:'https://github.com/kukrejaagirish/vision-iac-security'},
  {name:'VANGUARD',cat:'cloud-api',catLabel:'CLOUD / API',badge:'SLSA L1-3',desc:'Enterprise CI/CD supply chain defense & Poisoned Pipeline Execution (PPE) auditor covering OWASP CI/CD Top 10.',tags:['CI/CD','PPE','SLSA','Secrets'],github:'https://github.com/kukrejaagirish/vanguard-cicd-defense'},
  {name:'SENTINEL-X',cat:'cloud-api',catLabel:'CLOUD / API',badge:'RBI CSF',desc:'OWASP API security & BOLA/IDOR threat hunting engine for banking APIs with JWT tampering and velocity auditing.',tags:['BOLA/IDOR','API1-5','BFSI'],github:'https://github.com/kukrejaagirish/sentinel-x-api-defense',hashnode:'https://girishkukreja.hashnode.dev/one-changed-tenant-id-one-alg-none-token-hunting-bola-idor-and-broken-auth-in-banking-apis-with-sentinel-x'},
  {name:'KUBESHIELD',cat:'cloud-api',catLabel:'CLOUD / API',badge:'CIS v1.8',desc:'Kubernetes RBAC escalation hunter, Pod Security Standards auditor & container runtime breakout detector.',tags:['K8s','RBAC','MITRE Containers'],github:'https://github.com/kukrejaagirish/kubeshield-k8s-defense'},
  {name:'HEIMDALL CSPM',cat:'cloud-api',catLabel:'CLOUD / API',badge:'CSPM',desc:'Multi-cloud CSPM, IAM misconfiguration & Terraform IaC drift defense engine mapped to CIS & RBI compliance.',tags:['Multi-Cloud','Terraform','Drift'],github:'https://github.com/kukrejaagirish/heimdall-cloud-cspm-defense',hashnode:'https://girishkukreja.hashnode.dev/when-one-manual-console-edit-opens-your-rds-database-to-0-0-0-0-0-catching-multi-cloud-drift-with-heimdall'},
  {name:'VISION Zero-Trust',cat:'cloud-api',catLabel:'CLOUD / API',badge:'SP 800-207',desc:'Zero-trust microsegmentation, lateral movement hunter (T1021) & policy verifier with FIDO2/EDR/MDM gates.',tags:['Zero Trust','Lateral Move','FIDO2'],github:'https://github.com/kukrejaagirish/vision-zero-trust-defense',hashnode:'https://girishkukreja.hashnode.dev/one-flat-east-west-network-turns-a-compromised-pod-into-full-crown-jewel-access-auditing-zero-trust-with-vision'},
  {name:'CERBERUS',cat:'soc-dfir',catLabel:'SOC / DFIR',badge:'BFSI',desc:'BFSI brand defense & domain spoofing threat engine with RFC 7208 recursive SPF tracer and typosquatting detector.',tags:['SPF/DMARC','Phishing','FatakPay Case'],github:'https://github.com/kukrejaagirish/cerberus-threat-engine',hashnode:'https://lnkd.in/p/eaNhKCEA'},
  {name:'CHIMERA',cat:'red-re',catLabel:'RED TEAM / RE',badge:'PURPLE TEAM',desc:'Autonomous purple teaming & adversary emulation platform with dual-agent simulation, telemetry correlation & Sigma auto-remediation.',tags:['MITRE ATT&CK','Sigma','12/12 Tests'],github:'https://github.com/kukrejaagirish/chimera-purple-defense',hashnode:'https://lnkd.in/p/dgnCZwPw'},
  {name:'EDITH',cat:'red-re',catLabel:'RED TEAM / RE',badge:'EASM',desc:'External Attack Surface Management & rogue asset recon engine using CT logs, DNS takeover sentinel & EEI™ scoring.',tags:['CT Logs','DNSSEC','13/13 Tests'],github:'https://github.com/kukrejaagirish/edith-attack-surface-defense'},
  {name:'FRIDAY',cat:'soc-dfir',catLabel:'SOC / DFIR',badge:'SOAR',desc:'Autonomous SOC incident response & threat correlation copilot with APT29 emulation, CEF ingestor & CERT-In 6h scorecard.',tags:['SOAR','MTTD 2.4s','MTTC 0.94s'],github:'https://github.com/kukrejaagirish/friday-soc-incident-response'},
  {name:'ARGUS',cat:'red-re',catLabel:'RED TEAM / RE',badge:'AD GRAPH',desc:'Active Directory & identity threat graph engine auditing Kerberoasting, DCSync, Shadow Admins & GPO hardening.',tags:['Kerberos','Tier-0','13/13 Tests'],github:'https://github.com/kukrejaagirish/argus-identity-defense'},
  {name:'VERONICA',cat:'soc-dfir',catLabel:'SOC / DFIR',badge:'ANTI-RANSOM',desc:'Ransomware canary trap, process memory lockdown, shadow copy protection (T1490) & host isolation DFIR engine.',tags:['Canary','DFIR','T1490'],github:'https://github.com/kukrejaagirish/veronica-ransomware-defense'},
  {name:'WARMACHINE',cat:'soc-dfir',catLabel:'SOC / DFIR',badge:'eBPF / DDoS',desc:'L7 DDoS mitigation, eBPF XDP threat blocker & adaptive JA3/JA4 rate limiting engine (MTTM 0.38ms, 99.4/100).',tags:['HTTP/2 Rapid Reset','eBPF','JA4'],github:'https://github.com/kukrejaagirish/warmachine-ddos-defense'},
  {name:'HOMER',cat:'red-re',catLabel:'RED TEAM / RE',badge:'WEB3 SEC',desc:'Smart contract security, EVM reentrancy (SWC-107), DeFi flashloan oracle guard & access control auditor.',tags:['EVM','DeFi','SWC-107'],github:'https://github.com/kukrejaagirish/homer-smart-contract-defense',hashnode:'https://girishkukreja.hashnode.dev/how-a-single-unchecked-external-call-or-spot-reserve-read-drains-a-defi-protocol-and-how-homer-catches-it-pre-deploy'},
  {name:'AEGIS Enterprise',cat:'soc-dfir',catLabel:'SOC / DFIR',badge:'THREAT INTEL',desc:'Enterprise cyber defense & CT log phishing detector combined with Cloud IAM escalation & Fintech webhook tamper defense.',tags:['CT Logs','Cloud IAM','Fintech'],github:'https://github.com/kukrejaagirish/aegis-enterprise-security'},
  {name:'JARVIS AI SOC Sentinel',cat:'soc-dfir',catLabel:'SOC / DFIR',badge:'v1.2',desc:'Multi-channel SOC notification engine and automated alert triage pipeline.',tags:['SOC','Automation','Alerts'],github:'https://github.com/kukrejaagirish/jarvis-soc-sentinel'},
  {name:'CIPHER',cat:'apps',catLabel:'APPS',badge:'LIVE BOT',desc:'Owner-only Windows PC-control Telegram bot powered by local Ollama (qwen2.5:7b), GitHub, Gmail & PIN-gated execution.',tags:['Ollama','Telegram','PIN-Gated'],github:'https://github.com/kukrejaagirish'},
  {name:'scam-checker',cat:'apps',catLabel:'APPS',badge:'OFFLINE',desc:'Offline Hinglish & Hindi scam detector built to catch digital arrest and KYC-blocked phishing messages locally.',tags:['Hinglish','Privacy','Anti-Scam'],github:'https://github.com/kukrejaagirish',hashnode:'https://girishkukreja.hashnode.dev/your-parents-get-digital-arrest-and-kyc-blocked-messages-in-hinglish-and-hindi-why-i-built-an-offline-scam-checker'},
  {name:'Yashi Perfumes',cat:'apps',catLabel:'APPS',badge:'PLAY STORE',desc:'Production Android commerce app published live on Google Play Store (Release 1.2).',tags:['Android','Production','Play Store'],github:'https://github.com/kukrejaagirish'},
  {name:'omegaai & lifeline',cat:'apps',catLabel:'APPS',badge:'RESEARCH',desc:'Predictive policing evaluation dashboard and emergency ambulance IoT telemetry security case studies.',tags:['IoT Security','RBAC','Writeups'],github:'https://github.com/kukrejaagirish',hashnode:'https://girishkukreja.hashnode.dev/a-raspberry-pi-in-the-ambulance-can-invent-a-heart-rate-designing-telemetry-that-doesnt-trust-the-sender'}
];
const gridEl=document.getElementById('projects-grid'),emptyEl=document.getElementById('projects-empty'),searchInput=document.getElementById('project-search'),filterBtns=document.querySelectorAll('.filter-btn');
let activeFilter='all';
function renderProjects(){
  const q=searchInput.value.trim().toLowerCase();
  const list=PROJECTS.filter(p=>(activeFilter==='all'||p.cat===activeFilter)&&(!q||`${p.name} ${p.catLabel} ${p.badge} ${p.desc} ${p.tags.join(' ')}`.toLowerCase().includes(q)));
  gridEl.innerHTML='';emptyEl.hidden=list.length>0;
  list.forEach(p=>{
    const c=document.createElement('article');c.className='proj-card';
    c.innerHTML=`<div class="proj-head"><span class="proj-cat">${p.catLabel}</span><span class="proj-badge">${p.badge}</span></div><h4>${p.name}</h4><p>${p.desc}</p><div class="proj-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="proj-links"><a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>${p.hashnode?`<a href="${p.hashnode}" target="_blank" rel="noopener" class="alt">Writeup ↗</a>`:''}</div>`;
    attachTilt(c);gridEl.appendChild(c);
  });
}
filterBtns.forEach(b=>b.addEventListener('click',()=>{filterBtns.forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;renderProjects()}));
searchInput.addEventListener('input',renderProjects);renderProjects();

// Interactive Terminal
const termOut=document.getElementById('term-output'),termForm=document.getElementById('term-form'),termInput=document.getElementById('term-input'),termClear=document.getElementById('term-clear');
const COMMANDS={
  help:()=>'Available commands:\n  whoami        -> Identity & current mission\n  ls flagship   -> Top 4 flagship builds & research\n  cat certs     -> Certifications & external recognition\n  cat exp       -> Work experience dossier\n  cat edu       -> Education & BFSI background\n  gk --demo     -> Sample gk-lang taint analysis check\n  contact       -> Direct links & hiring status\n  sudo hire     -> Initiate hiring handshake\n  clear         -> Clear terminal buffer',
  whoami:()=>'NAME     : Mr. Girish Ramesh Kukreja (GK)\nROLE     : Cybersecurity Researcher\nBASE     : Thane, Maharashtra, India\nFOCUS    : MCP & Agentic AI Security, CI/CD Supply Chain, SOC Automation, RE\nGITHUB   : https://github.com/kukrejaagirish (42 public repos)\nSTATUS   : Open to Remote / WFH full-time cybersecurity roles (no internships)',
  'ls flagship':()=>'drwxr-xr-x  gk-lang v0.2.1            -> PyPI + https://kukrejaagirish.github.io/gk/playground.html\n-rw-r--r--  mcp-security-ieee.pdf     -> DOI: 10.5281/zenodo.25284512\ndrwxr-xr-x  ghost-os v0.5             -> Debian 13 security distro (~311 MiB RAM)\ndrwxr-xr-x  astra-starlink-re v1.0.0  -> Starlink UT dissector + 251-case fuzzer',
  'cat certs':()=>'[+] OPSWAT ICIP (Critical Infrastructure Protection)\n[+] Anthropic Claude API & MCP Advanced Topics (Mar 2026)\n[+] Ethical Hacking (Internshala, Scholiverse)\n[+] Listed: scadastrangelove/awesome-ai-security-tools (SHURI PR #435)\n[+] Approved: Glama MCP Directory (7 security MCP servers)\n[+] Paper 1: Securing Agentic AI Workflows (Zenodo IEEE, DOI 10.5281/zenodo.25284512)\n[+] Paper 2: Cybersecurity & Data Privacy Challenges (Co-Author, EKTAARA 2026 / IIBM Journal, ISSN 2395-5147)\n[+] Paper 3: A Study on Impact of Financial Frauds in Indian Economy (IMCVB-2026, Mar 2026)\n[+] Award: Best Team (Research Paper) — 2nd Annual Sindhi Convention, Sindhi Varso (Apr 2026)',
  'cat exp':()=>'[*] May 2026 - Present | Bhairav Jewellers\n    Cyber-Security & Social Media Manager (started as Intern May - Jul 2026)\n[*] Sep 2025 - Mar 2026 | InternCourse (Ref: IC26/10901)\n    Cybersecurity Intern',
  'cat edu':()=>'[*] 2025 - 2027 | MMS (Systems Specialization)\n    H. & G. H. Mansukhani Institute of Management\n[*] 2021 - 2024 | B.Com (Banking & Insurance) — CGPI 7.71\n    Mumbai University, SMT. CHM College, Ulhasnagar',
  'gk --demo':()=>'$ gk check example.gk\n  let payload = tainted("rm -rf /")\n  let batch = [payload]\n  exec(batch)\n\n[BLOCKED] GK-TAINT-001: Tainted value inside container reaches sensitive sink exec()\nTry it live in browser: https://kukrejaagirish.github.io/gk/playground.html',
  contact:()=>'Email    : kukrejaagirish@gmail.com\nGitHub   : https://github.com/kukrejaagirish\nLinkedIn : https://www.linkedin.com/in/girish-ramesh-kukreja-a12b37365\nHashnode : https://hashnode.com/@kukrejagirish\nPyPI     : https://pypi.org/project/gk-lang/\nZenodo   : https://zenodo.org/records/25284512',
  'sudo hire':()=>'[sudo] verifying credentials for Mr. Girish Ramesh Kukreja...\n[OK] Remote / WFH full-time cybersecurity role matched.\n[NEXT] Mail: kukrejaagirish@gmail.com'
};
function printTerm(cmd,out,cls='term-line-out'){
  const cl=document.createElement('div');cl.className='term-line-cmd';cl.textContent=`gk@ghost-os:~$ ${cmd}`;termOut.appendChild(cl);
  if(out){const ol=document.createElement('div');ol.className=cls;ol.textContent=out;termOut.appendChild(ol)}
  termOut.scrollTop=termOut.scrollHeight;
}
function runCommand(raw){
  const cmd=raw.trim().toLowerCase();if(!cmd)return;
  if(cmd==='clear'){termOut.innerHTML='';return}
  COMMANDS[cmd]?printTerm(raw.trim(),COMMANDS[cmd]()):printTerm(raw.trim(),`command not found: ${raw.trim()} — type "help" for available commands.`,'term-line-warn');
}
termForm.addEventListener('submit',e=>{e.preventDefault();runCommand(termInput.value);termInput.value=''});
document.querySelectorAll('.term-chip').forEach(c=>c.addEventListener('click',()=>runCommand(c.dataset.cmd)));
termClear.addEventListener('click',()=>{termOut.innerHTML=''});
printTerm('whoami',COMMANDS.whoami(),'term-line-accent');

// Copy Email
document.getElementById('copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('kukrejaagirish@gmail.com');showToast('COPIED: kukrejaagirish@gmail.com')}catch{showToast('kukrejaagirish@gmail.com')}});
})();
