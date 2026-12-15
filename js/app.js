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
  $('#linkedin').href=site.linkedin;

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
