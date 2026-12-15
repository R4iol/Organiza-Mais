/* Ranking da Jornada (V1.2/V1.3). Usa o XP existente (current.xp / current.xpByDay). Carregado antes de app.js. */
const DEMO_RANK='organiza_ifap_v12_rank_demo';let rankTab='weekly';
const RankingStore={mode:()=>'local',list:()=>readUsers()}; // ponto de troca para um banco compartilhado
const cats=[[1,'Campeão','👑','gold'],[2,'Vice-campeão','🥈','silver'],[3,'Terceiro colocado','🥉','bronze'],[10,'Destaques','⭐','star'],[25,'Elite da Jornada','💎','elite'],[50,'Estudantes dedicados','📚','ded'],[1e9,'Participantes','🌱','part']];
const catFor=p=>cats.find(c=>p<=c[0]);
function inPeriod(d,tab){if(!d)return false;return tab==='general'||(tab==='weekly'?d>=weekId()&&d<=today():d.slice(0,7)===today().slice(0,7))}
function rankStats(u,tab){const ok=(u.tasks||[]).filter(t=>valid(t)&&inPeriod(t.doneDate,tab)||tab==='general'&&valid(t));
 const xp=tab==='general'?u.xp:Object.entries(u.xpByDay||{}).reduce((s,[d,v])=>s+(inPeriod(d,tab)?v:0),0);
 return{id:u.id,name:u.username,photo:u.photo,demo:!!u.demo,xp:Math.max(0,xp||0),tasks:ok.length,punctual:ok.filter(t=>t.due&&t.doneDate<=t.due).length}}
function rankRows(tab,showDemo){const rows=RankingStore.list().filter(u=>showDemo||!u.demo).map(u=>rankStats(current&&u.id===current.id?current:u,tab));
 rows.sort((a,b)=>b.xp-a.xp||b.tasks-a.tasks||b.punctual-a.punctual||a.name.localeCompare(b.name));
 rows.forEach((r,i)=>{const p=rows[i-1];r.pos=p&&p.xp===r.xp&&p.tasks===r.tasks&&p.punctual===r.punctual?p.pos:i+1});return rows}
const rAv=r=>r.photo?`<img src="${r.photo}" alt="">`:ic('user-round');
function renderRanking(){if(!current||!$('rank-list'))return;const show=localStorage.getItem(DEMO_RANK)==='1';$('rank-demo').checked=show;
 const rows=rankRows(rankTab,show),me=rows.find(r=>r.id===current.id),lab={weekly:'nesta semana',monthly:'neste mês',general:'no total'}[rankTab];
 if(!me)$('rank-me').innerHTML='<b>Sua conta é demonstrativa e está oculta.</b><p>Ative “Mostrar conta demonstrativa” abaixo para vê-la na lista.</p>';
 else{const c=catFor(me.pos),above=[...rows].reverse().find(r=>r.pos<me.pos);let up='Você está na frente. Continue assim!';
  if(above){const d=above.xp-me.xp;up=d>0?`Faltam ${d} XP para alcançar o ${above.pos}º lugar (${me.pos-above.pos} posição${me.pos-above.pos>1?'ões':''} acima).`:`Você empata em XP com o ${above.pos}º lugar: conclua mais tarefas (ou no prazo) para desempatar.`}
  $('rank-me').innerHTML=`<span class="rank-pos">${me.pos}º</span><div><b>${me.xp} XP ${lab}</b><p>${c[2]} ${c[1]} · ${me.tasks} tarefas concluídas</p><p>${up}</p></div>`}
 const tops=rows.slice(0,3),order=tops.length===3?[tops[1],tops[0],tops[2]]:tops;
 $('rank-podium').innerHTML=order.map(r=>`<div class="pod p${Math.min(r.pos,3)} ${r.id===current.id?'me':''}"><span class="medal">${catFor(Math.min(r.pos,3))[2]}</span><div class="avatar-mini">${rAv(r)}</div><b>${esc(r.name)}${r.demo?' · fictício':''}</b><small>${r.xp} XP</small><em>${r.pos}º</em></div>`).join('');
 $('rank-list').innerHTML=rows.slice(3).map(r=>{const c=catFor(r.pos);return`<article class="rank-row ${r.id===current.id?'me':''}"><span class="rank-n">${r.pos}º</span><div class="avatar-mini">${rAv(r)}</div><div class="activity-main"><strong>${esc(r.name)}${r.id===current.id?' (você)':''}</strong><span class="cat ${c[3]}">${c[2]} ${c[1]}${r.demo?' · DEMONSTRAÇÃO':''}</span></div><div class="rank-xp"><b>${r.xp}</b><small>XP · ${r.tasks} tarefas</small></div></article>`}).join('')||(rows.length>3?'':'<p class="helper" style="text-align:center">Mais estudantes aparecerão aqui conforme se cadastrarem.</p>');
 $('rank-note').textContent='Ranking local: compara apenas contas cadastradas neste navegador. O ranking compartilhado entre dispositivos ainda depende de banco externo (veja RANKING.md).'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rank-tab]');if(b){rankTab=b.dataset.rankTab;document.querySelectorAll('[data-rank-tab]').forEach(x=>x.classList.toggle('active',x===b));renderRanking()}});
document.addEventListener('change',e=>{if(e.target.id==='rank-demo'){localStorage.setItem(DEMO_RANK,e.target.checked?'1':'0');renderRanking()}});
