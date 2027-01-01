// Interactive 3D Threat Globe (zero-dependency Canvas 3D projection)
(function initThreatGlobe(){
  const canvas=document.getElementById('threat-globe');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage=canvas.parentElement;
  const tip=document.getElementById('globe-tooltip');
  const modeLabel=document.getElementById('globe-mode-label');
  const elRegion=document.getElementById('node-region');
  const elTitle=document.getElementById('node-title');
  const elDesc=document.getElementById('node-desc');
  const elCoords=document.getElementById('node-coords');
  const elMod=document.getElementById('node-module');
  const chipBtns=document.querySelectorAll('.globe-chip');
  const resetBtn=document.getElementById('globe-reset');

  const NODES=[
    {id:'hq',label:'Thane / Mumbai HQ',region:'HQ // INDIA',lat:19.20,lon:72.97,coords:'19.20° N, 72.97° E',module:'gk-lang · GHOST OS',desc:'Primary research base for gk-lang, GHOST OS, and agentic AI / MCP security defense engines.',hq:true},
    {id:'mcp',label:'San Francisco',region:'AI & MCP // US-WEST',lat:37.77,lon:-122.42,coords:'37.77° N, 122.42° W',module:'SHURI · A.E.G.I.S. · L.O.K.I.',desc:'Agentic AI workflows, MCP schema pinning, tool-boundary fuzzing, and prompt injection research.'},
    {id:'soc',label:'New York',region:'SOC & SOAR // US-EAST',lat:40.71,lon:-74.01,coords:'40.71° N, 74.01° W',module:'H.E.I.M.D.A.L.L. · FRIDAY',desc:'Autonomous SOC triage, MITRE ATT&CK threat hunting, and enterprise incident response pipelines.'},
    {id:'cloud',label:'London',region:'SUPPLY CHAIN // EMEA',lat:51.51,lon:-0.13,coords:'51.51° N, 0.13° W',module:'VANGUARD · O.D.I.N.',desc:'CI/CD Poisoned Pipeline Execution (PPE) auditing, SLSA L1-3 gates, and third-party vendor risk.'},
    {id:'zt',label:'Frankfurt',region:'ZERO TRUST // EU',lat:50.11,lon:8.68,coords:'50.11° N, 8.68° E',module:'VISION · HEIMDALL CSPM',desc:'Zero-trust microsegmentation, multi-cloud drift detection, and regulatory compliance mapping.'},
    {id:'bfsi',label:'Singapore',region:'BFSI & API // APAC',lat:1.35,lon:103.82,coords:'1.35° N, 103.82° E',module:'SENTINEL-X · B.I.F.R.O.S.T.',desc:'Banking API security, BOLA/IDOR hunting, JWT hardening, and OWASP API Top 10 defense.'},
    {id:'satcom',label:'Tokyo',region:'SATCOM & RE // APAC',lat:35.68,lon:139.69,coords:'35.68° N, 139.69° E',module:'A.S.T.R.A. · CHIMERA',desc:'Starlink user terminal reverse engineering, gRPC Device audits, and protocol mutation fuzzing.'},
    {id:'blr',label:'Bengaluru',region:'GCC & APPSEC // IN',lat:12.97,lon:77.59,coords:'12.97° N, 77.59° E',module:'CERBERUS · ARGUS',desc:'BFSI GCC ecosystem focus, SPF/DMARC brand defense, and Active Directory identity graph audits.'},
    {id:'syd',label:'Sydney',region:'RANSOMWARE // OCEANIA',lat:-33.87,lon:151.21,coords:'33.87° S, 151.21° E',module:'VERONICA · WARMACHINE',desc:'Canary-trap anti-ransomware defense, shadow copy protection, and eBPF XDP DDoS mitigation.'}
  ];
  const ARCS=[
    ['hq','mcp'],['hq','soc'],['hq','cloud'],['hq','zt'],['hq','bfsi'],
    ['hq','satcom'],['hq','blr'],['hq','syd'],['mcp','cloud'],['bfsi','satcom']
  ];
  const nodeMap=Object.fromEntries(NODES.map(n=>[n.id,n]));
  const elNC=document.getElementById('globe-node-count'),elAC=document.getElementById('globe-arc-count');
  if(elNC)elNC.textContent=NODES.length;
  if(elAC)elAC.textContent=ARCS.length;

  function llToVec(lat,lon){
    const phi=(90-lat)*Math.PI/180,theta=(lon+180)*Math.PI/180;
    return {x:-Math.sin(phi)*Math.cos(theta),y:Math.cos(phi),z:Math.sin(phi)*Math.sin(theta)};
  }

  // Fibonacci lattice surface dots
  const DOTS=[];
  const totalDots=window.innerWidth<680?260:420;
  const golden=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<totalDots;i++){
    const y=1-(i/(totalDots-1))*2;
    const r=Math.sqrt(Math.max(0,1-y*y));
    const th=golden*i;
    DOTS.push({x:Math.cos(th)*r,y,z:Math.sin(th)*r});
  }
  const nodeVecs=NODES.map(n=>({node:n,v:llToVec(n.lat,n.lon)}));

  let rotY=-0.85,rotX=0.28,targetRotY=null,targetRotX=null;
  let dragging=false,lastX=0,lastY=0,velY=0,velX=0;
  let activeId='hq',hoverId=null,tMode=document.body.classList.contains('threat-mode');

  function updateHUD(id){
    const n=nodeMap[id]||NODES[0];
    activeId=n.id;
    elRegion.textContent=n.region;
    elTitle.textContent=n.label;
    elDesc.textContent=n.desc;
    elCoords.textContent=n.coords;
    elMod.textContent=n.module;
    chipBtns.forEach(b=>b.classList.toggle('active',b.dataset.focus===n.id));
  }
  function focusNode(id){
    const n=nodeMap[id];if(!n)return;
    updateHUD(id);
    const v=llToVec(n.lat,n.lon);
    targetRotY=-Math.atan2(v.x,v.z);
    targetRotX=Math.max(-0.9,Math.min(0.9,Math.asin(v.y)));
  }

  chipBtns.forEach(b=>b.addEventListener('click',()=>focusNode(b.dataset.focus)));
  if(resetBtn)resetBtn.addEventListener('click',()=>{focusNode('hq');velX=0;velY=0});
  const syncThreat=()=>{const val=document.body.classList.contains('threat-mode');tMode=val;if(modeLabel){modeLabel.textContent=val?'THREAT SIMULATION':'DEFENSE TELEMETRY';modeLabel.style.color=val?'#ff2e63':'#00ff9c';}};
  new MutationObserver(syncThreat).observe(document.body,{attributes:true,attributeFilter:['class']});
  window.__setGlobeThreat=(val)=>{
    tMode=val;
    if(modeLabel){
      modeLabel.textContent=val?'THREAT SIMULATION':'DEFENSE TELEMETRY';
      modeLabel.style.color=val?'#ff2e63':'#00ff9c';
    }
  };

  let W=0,H=0,R=0,cx=0,cy=0;
  function resize(){
    const dpr=Math.min(window.devicePixelRatio||1,2);
    W=stage.clientWidth||320;H=stage.clientHeight||320;
    canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    cx=W/2;cy=H/2;R=Math.min(W,H)*0.39;
  }
  resize();
  window.addEventListener('resize',resize);

  function rotateVec(v,ry,rx){
    const cy1=Math.cos(ry),sy1=Math.sin(ry);
    const x1=v.x*cy1+v.z*sy1,z1=-v.x*sy1+v.z*cy1;
    const cx1=Math.cos(rx),sx1=Math.sin(rx);
    const y2=v.y*cx1-z1*sx1,z2=v.y*sx1+z1*cx1;
    return {x:x1,y:y2,z:z2};
  }
  function project(v){
    const p=rotateVec(v,rotY,rotX);
    const persp=2.7/(2.7-p.z);
    return {x:cx+p.x*R*persp,y:cy-p.y*R*persp,z:p.z,s:persp};
  }

  let screenNodes=[];
  function findHit(mx,my){
    let best=null,bestD=22;
    for(const sn of screenNodes){
      if(sn.p.z<-0.15)continue;
      const d=Math.hypot(mx-sn.p.x,my-sn.p.y);
      if(d<bestD){bestD=d;best=sn}
    }
    return best;
  }

  stage.addEventListener('pointerdown',e=>{
    dragging=true;targetRotY=null;targetRotX=null;
    lastX=e.clientX;lastY=e.clientY;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',e=>{
    const r=canvas.getBoundingClientRect();
    const mx=e.clientX-r.left,my=e.clientY-r.top;
    if(dragging){
      const dx=e.clientX-lastX,dy=e.clientY-lastY;
      lastX=e.clientX;lastY=e.clientY;
      rotY+=dx*0.007;rotX=Math.max(-1.05,Math.min(1.05,rotX+dy*0.007));
      velY=dx*0.003;velX=dy*0.003;
      tip.hidden=true;return;
    }
    const hit=findHit(mx,my);
    if(hit){
      hoverId=hit.node.id;
      stage.style.cursor='pointer';
      tip.hidden=false;
      tip.innerHTML=`<strong>${hit.node.label}</strong><span>${hit.node.module}</span>`;
      const tx=Math.min(W-190,Math.max(12,hit.p.x+14));
      const ty=Math.min(H-64,Math.max(12,hit.p.y-46));
      tip.style.left=`${tx}px`;tip.style.top=`${ty}px`;
    }else{
      hoverId=null;stage.style.cursor='grab';tip.hidden=true;
    }
  });
  stage.addEventListener('pointerup',e=>{
    const r=canvas.getBoundingClientRect();
    const hit=findHit(e.clientX-r.left,e.clientY-r.top);
    if(hit&&Math.hypot(velX,velY)<0.02){focusNode(hit.node.id)}
    dragging=false;
  });
  stage.addEventListener('pointerleave',()=>{dragging=false;hoverId=null;tip.hidden=true});

  // Start focused near HQ
  focusNode('hq');
  rotY=targetRotY;rotX=targetRotX;targetRotY=null;targetRotX=null;

  let time=0;
  function draw(){
    if(!document.hidden){
      ctx.clearRect(0,0,W,H);
      const primary=tMode?'255,46,99':'0,255,156';
      const secondary=tMode?'255,140,66':'0,212,255';

      // Atmosphere glow
      const halo=ctx.createRadialGradient(cx,cy,R*0.62,cx,cy,R*1.28);
      halo.addColorStop(0,`rgba(${secondary},0.16)`);
      halo.addColorStop(0.55,`rgba(${primary},0.07)`);
      halo.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=halo;ctx.beginPath();ctx.arc(cx,cy,R*1.28,0,Math.PI*2);ctx.fill();

      // Core sphere rim
      ctx.strokeStyle=`rgba(${primary},0.28)`;ctx.lineWidth=1.1;
      ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.stroke();

      // Latitude / Longitude subtle wireframe rings
      ctx.lineWidth=0.7;
      for(let lat=-60;lat<=60;lat+=30){
        ctx.strokeStyle=`rgba(${secondary},0.10)`;ctx.beginPath();
        for(let lon=-180;lon<=180;lon+=10){
          const p=project(llToVec(lat,lon));
          if(lon===-180)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
        }
        ctx.stroke();
      }

      // Surface dot lattice
      for(const d of DOTS){
        const p=project(d);
        if(p.z<-0.25)continue;
        const alpha=Math.max(0.08,((p.z+1)/2)*0.65);
        const rad=p.z>0.2?1.5:1.0;
        ctx.fillStyle=`rgba(${p.z>0.35?primary:secondary},${alpha.toFixed(2)})`;
        ctx.beginPath();ctx.arc(p.x,p.y,rad,0,Math.PI*2);ctx.fill();
      }

      // Animated great-circle telemetry arcs
      ARCS.forEach((pair,idx)=>{
        const a=llToVec(nodeMap[pair[0]].lat,nodeMap[pair[0]].lon);
        const b=llToVec(nodeMap[pair[1]].lat,nodeMap[pair[1]].lon);
        const pa=project(a),pb=project(b);
        if(pa.z<-0.45&&pb.z<-0.45)return;
        const mx=(a.x+b.x)*0.5,my=(a.y+b.y)*0.5,mz=(a.z+b.z)*0.5;
        const mLen=Math.hypot(mx,my,mz)||1;
        const lift=1.34+(idx%3)*0.08;
        const pc=project({x:(mx/mLen)*lift,y:(my/mLen)*lift,z:(mz/mLen)*lift});
        const isActive=pair[0]===activeId||pair[1]===activeId;
        ctx.strokeStyle=`rgba(${isActive?primary:secondary},${isActive?0.55:0.22})`;
        ctx.lineWidth=isActive?1.5:1;
        ctx.beginPath();ctx.moveTo(pa.x,pa.y);ctx.quadraticCurveTo(pc.x,pc.y,pb.x,pb.y);ctx.stroke();

        // Traveling pulse packet
        const u=(time*0.28+idx*0.17)%1;
        const inv=1-u;
        const qx=inv*inv*pa.x+2*inv*u*pc.x+u*u*pb.x;
        const qy=inv*inv*pa.y+2*inv*u*pc.y+u*u*pb.y;
        ctx.fillStyle=`rgba(${isActive?primary:secondary},0.95)`;
        ctx.beginPath();ctx.arc(qx,qy,isActive?2.8:2.1,0,Math.PI*2);ctx.fill();
      });

      // Nodes
      screenNodes=nodeVecs.map(nv=>({node:nv.node,p:project(nv.v)})).sort((a,b)=>a.p.z-b.p.z);
      for(const sn of screenNodes){
        const vis=sn.p.z>-0.15;
        const isSel=sn.node.id===activeId||sn.node.id===hoverId;
        const pulse=1+Math.sin(time*3+sn.node.lat)*0.22;
        if(vis){
          if(isSel||sn.node.hq){
            ctx.strokeStyle=`rgba(${primary},${isSel?0.85:0.5})`;ctx.lineWidth=1.4;
            ctx.beginPath();ctx.arc(sn.p.x,sn.p.y,(isSel?11:8)*pulse,0,Math.PI*2);ctx.stroke();
          }
          ctx.fillStyle=isSel?`rgb(${primary})`:sn.node.hq?`rgb(${primary})`:`rgb(${secondary})`;
          ctx.beginPath();ctx.arc(sn.p.x,sn.p.y,isSel?5.2:sn.node.hq?4.6:3.5,0,Math.PI*2);ctx.fill();
          if(isSel||sn.node.hq){
            ctx.font='600 10px JetBrains Mono, monospace';
            ctx.fillStyle='rgba(230,244,241,0.92)';
            ctx.fillText(sn.node.label.split(' ')[0].toUpperCase(),sn.p.x+9,sn.p.y-7);
          }
        }else{
          ctx.fillStyle=`rgba(${secondary},0.18)`;
          ctx.beginPath();ctx.arc(sn.p.x,sn.p.y,2.2,0,Math.PI*2);ctx.fill();
        }
      }

      // Smooth motion
      if(!dragging){
        if(targetRotY!==null&&targetRotX!==null){
          let dy=targetRotY-rotY;
          while(dy>Math.PI)dy-=Math.PI*2;
          while(dy<-Math.PI)dy+=Math.PI*2;
          rotY+=dy*0.07;rotX+=(targetRotX-rotX)*0.07;
          if(Math.abs(dy)<0.005&&Math.abs(targetRotX-rotX)<0.005){targetRotY=null;targetRotX=null}
        }else{
          rotY+=velY+(prefersReduced?0:0.0028);
          rotX=Math.max(-1.05,Math.min(1.05,rotX+velX));
          velY*=0.94;velX*=0.94;
        }
      }
      time+=0.016;
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
