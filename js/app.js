// Content lives in /data/*.json. This file only renders it.
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=n=>fetch('data/'+n+'.json').then(r=>r.json());
const initials=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const ph=s=>/PLACEHOLDER|Placeholder/.test(s)?' <span class="flag">placeholder</span>':'';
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
  $('#stats').innerHTML=site.stats.map(s=>`<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label.split(' (')[0])}</span>${s.label.includes(' (')?`<small>${esc(s.label.split(' (')[1].replace(')',''))}</small>`:''}</div>`).join('');
  $('#about-text').textContent=site.about;
  $('#pillars').innerHTML=site.pillars.map(p=>`<div class="card"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('');
  const ms=[...mem.members].sort((a,b)=>a.name.localeCompare(b.name));
  $('#mem-sub').textContent=ms.length+' active members.';
  $('#mem-list').innerHTML=ms.map(m=>`<li>${esc(m.name)}${m.partialName?' <span class="flag">last name?</span>':''}</li>`).join('');
  $('#linkedin').href=site.linkedin;

  tabs($('#group-tabs'),groups.groups.map(g=>({label:g.name+' ('+g.members.length+')',g})),({g})=>{
    $('#group-body').innerHTML=`<p><span class="flag">PLACEHOLDER split: real group assignments not yet provided</span> ${esc(g.blurb)}${g.confirmed?'':' <span class="flag">group not confirmed</span>'}</p>
      <ul class="names">${g.members.map(m=>`<li>${esc(m.name)}${m.partialName?' <span class="flag">last name?</span>':''}<small>${esc(m.role)}</small></li>`).join('')}</ul>
      <p class="sub" style="margin-top:14px">${esc(groups._note)}</p>`;
  });

  const table=(el,head,rows)=>el.innerHTML=`<thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')||'<tr><td class="empty" colspan="9">None yet.</td></tr>'}</tbody>`;
  tabs($('#pitch-filter'),[{label:'All',id:null},...groups.groups.map(g=>({label:g.name,id:g.id}))],f=>{
    const rows=pitches.pitches.filter(p=>!f.id||p.industry===f.id).map(p=>`<tr><td><b>${esc(p.ticker)}</b></td><td>${esc(p.company)}${ph(p.company)}</td><td>${esc(gname[p.industry])}</td><td class="rec ${esc(p.rec)}">${esc(p.rec)}</td><td>${esc(p.presenter)}</td><td>${esc(p.date)}</td><td>${p.link?`<a href="${esc(p.link)}">Deck</a>`:''}</td></tr>`);
    table($('#pitch-table'),['Ticker','Company','Industry','Rec.','Presenter','Date',''],rows);
  });

  $('#edu-sub').textContent='Each new member completes a stock pitch. Browse them to learn the process. '+nm.class;
  $('#edu').innerHTML=nm.pitches.map(p=>`<div class="card"><h3>${esc(p.ticker)} &middot; ${esc(p.company)}</h3><p><span class="rec ${esc(p.rec)}">${esc(p.rec)}</span> &middot; ${esc(gname[p.industry])}</p><p>${esc(p.takeaway)}</p><small>${esc(p.member)}${ph(p.member)}</small>${p.link?` <a href="${esc(p.link)}">Open</a>`:''}</div>`).join('');

  $('#hold-sub').innerHTML='As of '+esc(hold.asOf)+(hold.placeholder?' <span class="flag">placeholder data</span>':'');
  table($('#hold-table'),['Ticker','Company','Industry','Weight','Entry'],hold.holdings.map(h=>`<tr><td><b>${esc(h.ticker)}</b></td><td>${esc(h.company)}</td><td>${esc(gname[h.industry])}</td><td>${esc(h.weight)}</td><td>${esc(h.entry)}</td></tr>`));

  $('#exec').innerHTML=exec.exec.map(e=>`<div class="acc-item" tabindex="0"><img src="${esc(e.photo)}" alt="${esc(e.name)}" onerror="this.outerHTML='<div class=&quot;ph&quot;>${esc(initials(e.name))}</div>'"><div class="cap"><h3>${esc(e.name)}</h3><p>${esc(e.title)}</p></div></div>`).join('');
  $('#hero-photos').innerHTML=exec.exec.map(e=>`<img src="${esc(e.photo)}" alt="" onerror="this.remove()">`).join('');
  $('#report-list').innerHTML=reports.reports.map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener"><span>${esc(r.title)}</span><span>&rarr;</span></a></li>`).join('');
})();
