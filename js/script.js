const projects = [
 ['sky','AI · WEB','AIBTI','UOS AICOSS 활동에서 진행한 AI 추천 설문 프로젝트.\n설문 응답을 바탕으로 AICOSS 마이크로디그리 과정을 추천합니다.',['OpenAI'],'https://github.com/minnnjuuu/AICOSS'],
 ['peach','COMMUNITY · WEB','SHA-homepage','서울시립대 보안 소모임 SHA의 공식 홈페이지.\n활동과 소식을 한곳에 모으고 공유하는 웹사이트입니다.',['Web','Community','운영'],'https://github.com/minnnjuuu/SHA-Homepage'],
 ['mint','SECURITY · LEARNING','DevGuardZone','2024 컴퓨터과학부 학술제 ‘셈틀제’ 출품작.\n웹 보안과 시큐어 코딩을 학습·실습하는 프로젝트입니다.',['SecureCoding','Web'],'https://github.com/minnnjuuu/DevGuardZone'],
 ['lilac','CTF · OPERATIONS','Runa CTF','2025 나비스트 프로젝트 ‘UOSec’ 팀으로 진행한 CTF.\n문제 기획과 출제부터 대회 운영까지 함께했습니다.',['CTF','문제 기획','운영'],null,'비공개 프로젝트'],
 ['plain','AI · SECURITY RESEARCH','AutoMedic','화이트햇 스쿨 4기 2단계 프로젝트 · 팀 AutoMedic.\nAI를 활용한 취약점 자동 수정 연구.\n논문 투고 준비 중으로 세부 내용은 비공개입니다.',['AI','Security'],null,'논문 투고 준비 중 · 상세 비공개'],
 ['lime','SHA × 도어락 · ESCAPE ROOM CTF','방탈출 CTF','SHA와 도어락이 함께 기획·운영한 방탈출 CTF.\n현장 추리와 보안 문제 풀이를 연결해,\n암호와 보안의 진입장벽을 낮추고자 했습니다.',['CTF','행사 기획','운영'],null,'비공개 프로젝트']
];
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const lines = value => escapeHtml(value).replace(/\n/g,'<br>');
document.querySelector('#projects').innerHTML = projects.map(([color,label,title,description,tags,url,status],index) => {
 const number=String(index+1).padStart(2,'0');
 const content=`<span class="folder-tab">${number} / PROJECT FILE</span><div class="folder-body"><div class="folder-top"><span class="folder-label">${escapeHtml(label)}</span>${url?'<span class="arrow">↗</span>':''}</div><h3>${escapeHtml(title)}</h3><p>${lines(description)}</p><div class="tags">${tags.map(tag=>`<span class="tag">${escapeHtml(tag)}</span>`).join('')}</div><div class="folder-footer"><span>PROJECT NOTE / ${number}</span><span>${status || '기록 펼쳐보기 ↗'}</span></div></div>`;
 return url ? `<a class="project ${color}" href="${url}" target="_blank" rel="noopener noreferrer">${content}</a>` : `<article class="project ${color}">${content}</article>`;
}).join('');
function showYear(year){
 document.querySelectorAll('[data-year-panel]').forEach(panel=>panel.hidden=panel.dataset.yearPanel!==String(year));
 document.querySelector('#year-title').textContent=`${year}의 TMI`;
 document.querySelectorAll('[data-year]').forEach(button=>{const selected=button.dataset.year===String(year);button.setAttribute('aria-selected',selected);button.tabIndex=selected?0:-1});
}
document.querySelectorAll('[data-year]').forEach(button=>button.addEventListener('click',()=>showYear(button.dataset.year)));
document.querySelector('.year-tabs').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();const buttons=[...document.querySelectorAll('[data-year]')];const current=buttons.indexOf(document.activeElement);const next=buttons[(current+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];next.focus();showYear(next.dataset.year)});
function updateDate(){const now=new Date();const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short'}).formatToParts(now);const get=type=>parts.find(part=>part.type===type).value;const date=`${get('year')}.${get('month')}.${get('day')}`;const el=document.querySelector('#today');el.textContent=`${date} · ${get('weekday').toUpperCase()}`;el.dateTime=date.replaceAll('.','-')};updateDate();setInterval(updateDate,60000);
