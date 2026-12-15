// Content lives in /data/*.json. This file only renders it.
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=n=>fetch('data/'+n+'.json').then(r=>r.json());
const initials=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const ph=s=>'';
function tabs(el,items,onPick){
  el.innerHTML=items.map((t,i)=>`<button data-i="${i}" class="${i?'':'on'}">${esc(t.label)}</button>`).join('');
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');onPick(items[b.dataset.i])};
  onPick(items[0]);
}
(async()=>{
  const [site,mem,groups,exec,pitches,nm,hold,reports]=await Promise.all(['site','members','groups','exec','pitches','new-member-pitches','holdings','reports'].map(get));
  const gname=Object.fromEntries(groups.groups.map(g=>[g.id,g.name]));
  $('#est').textContent='Miami University · Est. '+site.est;
  $('#tagline').innerHTML=esc(site.tagline).replace('voices','<em>voices</em>');
  $('#mission').textContent=site.mission;
  $('#about-text').textContent=site.about;
  $('#pillars').innerHTML=site.pillars.map(p=>`<div class="card"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('');
  const ms=[...mem.members].sort((a,b)=>a.name.localeCompare(b.name));
  $('#mem-sub').textContent=ms.length+' active members.';
  $('#mem-list').innerHTML=ms.map(m=>`<li>${esc(m.name)}${m.partialName?' <span class="flag">last name?</span>':''}</li>`).join('');
  $('#linkedin').href=site.linkedin;$('#linkedin').textContent=site.cta.label;
  $('#cta-head').textContent=site.cta.headline;$('#cta-text').textContent=site.cta.text;
  const mn=site.manifesto;$('#mani').innerHTML=`${esc(mn.pre)} <span class="pill"><img src="${esc(mn.photo)}" alt=""></span> ${esc(mn.post)}`;
  $('#trust-title').textContent=site.placements.title+(site.placements.placeholder?' (placeholder logos)':'');
  const tl=site.placements.items.map(t=>`<span class="logo-ph">${esc(t)}</span>`).join('');
  $('#trust-track').innerHTML=tl+tl;
  // performance chart
  const P=site.performance;$('#perf-title').textContent=P.title;$('#perf-note').textContent=P.note;
  const W=1000,H=380,pl=10,pr=10,pt=20,pb=40,all=[...P.bse,...P.spx],lo=Math.min(...all)-10,hi=Math.max(...all)+10;
  const X=i=>pl+i*(W-pl-pr)/(P.labels.length-1),Y=v=>pt+(hi-v)*(H-pt-pb)/(hi-lo);
  const path=a=>a.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(' ');
  const grid=[0,1,2,3].map(k=>{const y=pt+k*(H-pt-pb)/3;return `<line x1="0" x2="${W}" y1="${y}" y2="${y}" class="gl"/>`}).join('');
  const xl=P.labels.map((l,i)=>`<text x="${X(i)}" y="${H-12}" class="xl" text-anchor="${i?i==P.labels.length-1?'end':'middle':'start'}">${esc(l)}</text>`).join('');
  $('#chart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Illustrative portfolio versus S&P 500">${grid}${xl}<path d="${path(P.spx)}" class="ln spx" pathLength="1"/><path d="${path(P.bse)}" class="ln bse" pathLength="1"/></svg><div class="legend"><span class="k bse">Blue Sapphire Equities</span><span class="k spx">S&amp;P 500</span></div>`;
  // faceted sapphire gem
  const pal=['#2b2a78','#1f4f86','#158FCA','#1aa7c9','#7cc9ee','#bfe3f7','#0e3a66','#3b3f99','#0b2a52'];
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const R=250,n=4,hex=[...Array(6)].map((_,k)=>[R*Math.cos(Math.PI/3*k-Math.PI/2),R*Math.sin(Math.PI/3*k-Math.PI/2)]);
  const jit=(p,s)=>[p[0]+(rnd()-.5)*s,p[1]+(rnd()-.5)*s];const GJ={};
  let polys='';
  for(let k=0;k<6;k++){
    const A=[0,0],B=hex[k],C=hex[(k+1)%6];
    const g=[];for(let i=0;i<=n;i++){g[i]=[];for(let j=0;j<=n-i;j++){
      const u=i/n,v=j/n,w=1-u-v;let p=[A[0]*w+B[0]*u+C[0]*v,A[1]*w+B[1]*u+C[1]*v];
      g[i][j]=p;}}
    const key=p=>Math.round(p[0])+','+Math.round(p[1]);
    const jj=p=>{const kk=key(p);if(!GJ[kk])GJ[kk]=(Math.abs(p[0])<1&&Math.abs(p[1])<1||Math.max(...hex.map((h,q)=>{const a=Math.PI/3*q-Math.PI/2+Math.PI/6;return p[0]*Math.cos(a)+p[1]*Math.sin(a)}))>R*.866-1.5)?p:jit(p,22);return GJ[kk]};
    for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
      const tris=[[g[i][j],g[i+1][j],g[i][j+1]]];if(j<n-i-1)tris.push([g[i+1][j],g[i+1][j+1],g[i][j+1]]);
      tris.forEach(t=>{const q=t.map(jj);const cx=(q[0][0]+q[1][0]+q[2][0])/3,cy=(q[0][1]+q[1][1]+q[2][1])/3;
        const lit=(cx*.6-cy*.8)/R;let idx=Math.floor((lit+1)/2*pal.length+(rnd()-.5)*3);idx=Math.max(0,Math.min(pal.length-1,idx));
        polys+=`<polygon points="${q.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${pal[idx]}" stroke="${pal[idx]}" stroke-width=".6" style="animation-delay:${(rnd()*6).toFixed(2)}s" class="f"/>`;});
    }
  }
  $('#gem').innerHTML=`<g id="gemg">${polys}</g><polygon points="${hex.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#bfe3f7" stroke-opacity=".35" stroke-width="1.2"/>`;
  const hero=$('#hero'),gg=$('#gemg');
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gg.style.transform=`rotate(${x*10}deg) translate(${x*-14}px,${y*-14}px)`});
  }
  // scroll reveal
  document.querySelectorAll('section.wrap h2,section.wrap>.eyebrow,.team figure,.pitchcards .card,.band .lede,.pillars .card,.cta-band>*,.reports li,.mani,.chart').forEach(el=>el.classList.add('rv'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
  const ch=$('#chart');new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){ch.classList.add('draw');o.disconnect()}},{threshold:.3}).observe(ch);

  const gl=$('#group-tabs');
  const showG=i=>{const g=groups.groups[i];gl.querySelectorAll('li').forEach((x,k)=>x.classList.toggle('on',k===i));
    $('#group-body').innerHTML=`<h3>${esc(g.name)}</h3><p class="gblurb">${esc(g.blurb)}</p><ul class="names">${g.members.map(m=>`<li>${esc(m.name)}${m.partialName?' <span class="flag">last name?</span>':''}</li>`).join('')}</ul><p class="note">Placeholder: group assignments are sample data until the real split is provided.</p>`;};
  gl.innerHTML=groups.groups.map((g,i)=>`<li data-i="${i}" tabindex="0"><span>${esc(g.name)}</span><small>${g.members.length} members</small></li>`).join('');
  gl.onclick=e=>{const li=e.target.closest('li');if(li)showG(+li.dataset.i)};
  gl.onkeydown=e=>{if(e.key==='Enter'){const li=e.target.closest('li');if(li)showG(+li.dataset.i)}};
  showG(0);

  const table=(el,head,rows)=>el.innerHTML=`<thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')||'<tr><td class="empty" colspan="9">None yet.</td></tr>'}</tbody>`;
  const pf=$('#pitch-filter'),opts=[{label:'All',id:null},...groups.groups.map(g=>({label:g.name,id:g.id}))];
  const showP=i=>{const f=opts[i];pf.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===i));
    const rows=pitches.pitches.filter(p=>!f.id||p.industry===f.id).map(p=>`<tr><td class="tk">${esc(p.ticker)}</td><td>${esc(p.company)}<small>${esc(gname[p.industry])}</small></td><td class="rec ${esc(p.rec)}">${esc(p.rec)}</td><td class="dt">${esc(p.date)}</td><td class="dl">${p.link?`<a href="${esc(p.link)}">Deck &rarr;</a>`:''}</td></tr>`);
    table($('#pitch-table'),['Ticker','Company','Call','Date',''],rows);};
  pf.innerHTML=opts.map((o,i)=>`<button data-i="${i}">${esc(o.label)}</button>`).join('');
  pf.onclick=e=>{const b=e.target.closest('button');if(b)showP(+b.dataset.i)};
  showP(0);

  $('#edu-sub').textContent='Each new member completes a stock pitch. Browse them to learn the process. '+nm.class;
  $('#edu').innerHTML=nm.pitches.map(p=>`<div class="card"><h3>${esc(p.ticker)} &middot; ${esc(p.company)}</h3><p><span class="rec ${esc(p.rec)}">${esc(p.rec)}</span> &middot; ${esc(gname[p.industry])}</p><p>${esc(p.takeaway)}</p><small>${esc(p.member)}${ph(p.member)}</small>${p.link?` <a href="${esc(p.link)}">Open</a>`:''}</div>`).join('');

  $('#hold-sub').innerHTML='As of '+esc(hold.asOf)+(hold.placeholder?' <span class="flag">placeholder data</span>':'');
  table($('#hold-table'),['Ticker','Company','Industry','Weight','Entry'],hold.holdings.map(h=>`<tr><td><b>${esc(h.ticker)}</b></td><td>${esc(h.company)}</td><td>${esc(gname[h.industry])}</td><td>${esc(h.weight)}</td><td>${esc(h.entry)}</td></tr>`));

  $('#exec').innerHTML=exec.exec.map(e=>`<figure><div class="pic"><img src="${esc(e.photo)}" alt="${esc(e.name)}" width="360" height="360" onerror="this.outerHTML='<div class=&quot;ph&quot;>${esc(initials(e.name))}</div>'"></div><figcaption><h3>${esc(e.name)}</h3><p>${esc(e.title)}</p></figcaption></figure>`).join('');
  $('#report-list').innerHTML=reports.reports.map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener"><span>${esc(r.title)}</span><span>&rarr;</span></a></li>`).join('');
})();
