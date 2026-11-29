const $=id=>document.getElementById(id), date=(y,m,d)=>new Date(y,m,d,12), add=(d,n)=>date(d.getFullYear(),d.getMonth(),d.getDate()+n), key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`, diff=(a,b)=>Math.round((a-b)/86400000), fmt=d=>d.toLocaleDateString('ko-KR',{dateStyle:'full'}), nth=(y,m,n)=>{let d=date(y,m,1);return add(d,(7-d.getDay())%7+7*(n-1))};let now=new Date(),selected=date(now.getFullYear(),now.getMonth(),now.getDate()),view=date(selected.getFullYear(),selected.getMonth(),1),settings=JSON.parse(localStorage.getItem('jeolgi-settings')||'{}'),bulletins={};const colors={purple:'#70204e',white:'#98712d',green:'#456d50',red:'#a83939'};function easter(y){let a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),v=h+l-7*m+114;return date(y,Math.floor(v/31)-1,v%31+1)}function advent(y){let d=date(y,10,27);return add(d,(7-d.getDay())%7)}function info(d){let y=d.getFullYear(),e=easter(y),a=advent(y),p=add(e,49),s=add(d,-d.getDay()),n=diff(d,e),name='성령강림 후',color='green',verse='요한복음 15:5',desc='그리스도 안에서 믿음으로 살아가는 시간입니다.',theme='그리스도 안에 거하는 삶',prayer='믿음과 사랑으로 자라는 교회',hymns=[],reading='';if(d>=a&&d<date(y,11,25)){let w=Math.floor(diff(d,a)/7);name=`대림절 ${['첫째','둘째','셋째','넷째'][w]} 주일`;color='purple';verse=['이사야 2:1-5','이사야 11:1-10','이사야 35:1-10','마태복음 1:18-25'][w];desc='오실 그리스도를 기다리며 마음을 밝히는 시간입니다.';theme='깨어 기다리는 소망';prayer='평화의 길을 준비하는 교회';if(w===0){reading='교독문 115번 · 구주강림(1)';hymns=['104장 곧 오소서 임마누엘','105장 오랫동안 기다리던','115장 기쁘다 구주 오셨네']}}else if(d>=date(y,11,25)||d<date(y,0,6)){name='성탄절';color='white';verse='누가복음 2:1-20';desc='우리에게 오신 예수 그리스도를 기뻐합니다.'}else if(n>=-46&&n<0){name=n===-46?'재의 수요일':n===-7?'종려주일':n===-3?'성목요일':n===-2?'성금요일':n>=-7?'고난주간':`사순절 ${Math.max(1,Math.floor((n+42)/7)+1)}주`;color='purple';verse='이사야 53:4-6';desc='예수 그리스도의 십자가를 묵상합니다.'}else if(n>=0&&n<49){name=n===0?'부활주일':n===39?'승천일':`부활절 제${Math.floor(n/7)+1}주`;color='white';verse='고린도전서 15:20-24';desc='부활하신 예수 그리스도를 기뻐합니다.'}else if(n>=49&&n<56){name='성령강림주일';color='red';verse='사도행전 2:1-4'}else if(n>=56&&n<63){name='삼위일체주일';color='white';verse='마태복음 28:19'}else if(d>p){name=`성령강림 후 제${Math.floor(diff(s,p)/7)}주일`;if(key(s)===key(add(a,-7)))name='왕이신 그리스도 주일'}else{name=key(d)===`${y}-01-06`?'주현절':`주현절 후`;verse='마태복음 2:1-12'}let comm=key(d)===(settings[y]?.harvest||key(nth(y,6,1)))?'맥추감사주일':key(d)===(settings[y]?.thanks||key(nth(y,10,3)))?'추수감사주일':'';return {name,color,verse,desc,theme,prayer,hymns,reading,comm}}const fixed={'01-01':'신정','03-01':'삼일절','05-05':'어린이날','06-06':'현충일','08-15':'광복절','10-03':'개천절','10-09':'한글날','12-25':'성탄절'};const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function render(){let t=info(now);$('hero').style.setProperty('--season',colors[t.color]);$('hero').innerHTML=`<p class="eyebrow">장로교 공통 예배력 · ${fmt(now)}</p><h1>${t.name}</h1><p>${t.desc}</p><p>오늘의 말씀<br><strong>${t.verse}</strong></p>`;$('month').textContent=`${view.getFullYear()}년 ${view.getMonth()+1}월`;$('calendar').innerHTML=['일','월','화','수','목','금','토'].map((x,i)=>`<div class="weekday ${i===0?'sun':i===6?'sat':''}">${x}</div>`).join('');let start=add(view,-view.getDay());for(let i=0;i<42;i++){let d=add(start,i),v=info(d),w=d.getDay(),h=fixed[key(d).slice(5)],b=document.createElement('button');b.className=`day ${w===0||h?'sun':w===6?'sat':''} ${d.getMonth()!==view.getMonth()?'other':''} ${key(d)===key(selected)?'selected':''}`;b.innerHTML=`<span>${d.getDate()}</span>${h?`<small>${h}</small>`:''}${v.comm?`<small style="color:#98712d">${v.comm}</small>`:''}${w===0?`<small style="color:${colors[v.color]}">${v.name}</small>`:w===4||w===6?`<small style="color:${w===4?'#436383':'#79644e'}">${w===4?'목요':'토요'}집회</small>`:`<i style="background:${colors[v.color]}"></i>`}`;b.onclick=()=>{selected=d;view=date(d.getFullYear(),d.getMonth(),1);render()};$('calendar').append(b)}let v=info(selected),w=selected.getDay(),b=bulletins[key(selected)]||{},service=w===0?'주일예배':w===4?'목요집회':w===6?'토요집회':'';$('detail').style.setProperty('--detail',colors[v.color]);$('detail').innerHTML=`<small>${fmt(selected)}</small><h2>${v.comm||v.name}</h2><p>${v.desc}</p>${service?`<div class="bulletin"><small>주보</small><h3>${esc(b.name||service)}</h3><div class="fields">${[['예배 시간',b.time||(w===0?'11:00':'20:00')],['설교 제목',b.title],['본문 구절',b.verse],['설교자',b.preacher],['사회자',b.leader],['준비찬양',b.praise],['대표기도자',b.prayer]].map(([l,x])=>`<div><small>${l}</small><strong>${esc(x||'등록 전')}</strong></div>`).join('')}</div></div>`:''}<section><small>추천 말씀</small><h3>${v.verse}</h3><a href="https://www.bskorea.or.kr/" target="_blank" rel="noopener">대한성서공회에서 성경 열기 ↗</a></section><section><small>추천 교독문</small><p>${v.reading||'추후 등록'}</p><small>추천 찬송가</small><p>${v.hymns.join('<br>')||'추후 등록'}</p></section><section><small>설교 주제</small><h3>${v.theme}</h3><small>기도 주제</small><h3>${v.prayer}</h3></section><button onclick="openAlerts()">매일 절기 알림 설정</button>`}function modal(html){$('modal').innerHTML='<button style="float:right" onclick="document.getElementById(\'modal\').close()">✕</button>'+html;$('modal').showModal()}$('prev').onclick=()=>{view=date(view.getFullYear(),view.getMonth()-1,1);render()};$('next').onclick=()=>{view=date(view.getFullYear(),view.getMonth()+1,1);render()};$('today').onclick=()=>{selected=date(now.getFullYear(),now.getMonth(),now.getDate());view=date(now.getFullYear(),now.getMonth(),1);render()};document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>['calendarPage','youtubePage','introPage'].forEach(id=>$(id).classList.toggle('hidden',id!==b.dataset.tab)));$('search').oninput=()=>{let q=$('search').value.trim();$('results').replaceChildren();if(!q)return;let y=view.getFullYear();for(let d=date(y,0,1);d.getFullYear()===y;d=add(d,1)){let v=info(d);if((d.getDay()===0||v.comm||['재의 수요일','성금요일','승천일','성목요일'].includes(v.name))&&(v.name+v.comm).includes(q)){let b=document.createElement('button');b.textContent=key(d)+' '+(v.comm||v.name);b.onclick=()=>{selected=d;view=date(y,d.getMonth(),1);$('search').value='';$('results').replaceChildren();render()};$('results').append(b)}}};function save(){localStorage.setItem('jeolgi-settings',JSON.stringify(settings));render()}$('settings').onclick=()=>{let y=view.getFullYear();modal(`<p class="eyebrow">교회별 맞춤 설정</p><h2>${y}년 달력 설정</h2><label>맥추감사주일<input type="date" id="harvest" value="${settings[y]?.harvest||key(nth(y,6,1))}"></label><label>추수감사주일<input type="date" id="thanks" value="${settings[y]?.thanks||key(nth(y,10,3))}"></label><button class="primary" id="saveSettings">날짜 저장</button> <button id="reset">기본값으로</button><h3>설정 백업</h3><button id="backup">백업 저장</button><label>백업 불러오기<input type="file" id="restore" accept="application/json"></label>`);$('saveSettings').onclick=()=>{if(![$('harvest').value,$('thanks').value].every(x=>x.startsWith(y+'-')))return alert('해당 연도 날짜를 선택하세요.');settings[y]={harvest:$('harvest').value,thanks:$('thanks').value};save();$('modal').close()};$('reset').onclick=()=>{delete settings[y];save();$('modal').close()};$('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(settings)],{type:'application/json'}));a.download='jeolgi-settings.json';a.click();URL.revokeObjectURL(a.href)};$('restore').onchange=async()=>{try{let x=JSON.parse(await $('restore').files[0].text());if(!x||typeof x!=='object'||Array.isArray(x)||!Object.entries(x).every(([y,v])=>/^\d{4}$/.test(y)&&v&&['harvest','thanks'].every(k=>typeof v[k]==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v[k]))))throw Error();settings=x;save();$('modal').close()}catch{alert('올바른 설정 파일이 아닙니다.')}}};function openAlerts(){modal('<h2>절기 알림 설정</h2><p>매일 푸시 알림은 서버 연결 후 제공됩니다. 현재 버전에서는 실제 알림이 발송되지 않습니다.</p>')}$('alerts').onclick=openAlerts;$('admin').onclick=()=>{modal('<h2>주보 관리</h2><p>관리자 인증 및 공유 데이터베이스 연결 후 활성화됩니다. 현재 공개 초안에서는 주보 수정이 비활성화되어 있습니다.</p>')};render();if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
async function loadYoutubeVideos() {
  const page = document.getElementById('youtubePage');
  if (!page) return;

  let container = document.getElementById('youtubeVideos');

  if (!container) {
    container = document.createElement('div');
    container.id = 'youtubeVideos';
    page.appendChild(container);
  }

  container.innerHTML = '<p>영상을 불러오는 중입니다...</p>';

  try {
    const response = await fetch('/api/youtube');
    if (!response.ok) throw new Error('API 오류');

    const data = await response.json();

    if (!Array.isArray(data.videos)) {
      throw new Error('영상 정보 오류');
    }

    container.innerHTML = `
      <h2>은혜로운 기도원</h2>
      <p>최신 설교 및 말씀 영상</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:20px;">
        ${data.videos.filter(v => /^[A-Za-z0-9_-]{11}$/.test(v.id)).map(v => `
          <article style="border:1px solid #ddd;border-radius:14px;overflow:hidden;">
            <a href="https://www.youtube.com/watch?v=${v.id}"
               target="_blank" rel="noopener noreferrer">
              <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg"
                   loading="lazy"
                   style="width:100%;display:block;"
                   alt="${esc(v.title)}">
            </a>
            <div style="padding:14px;">
              <strong>${esc(v.title)}</strong>
              <p style="font-size:12px;opacity:0.7;">
                ${new Date(v.publishedAt).toLocaleDateString('ko-KR')}
              </p>
              <a href="https://www.youtube.com/watch?v=${v.id}"
                 target="_blank" rel="noopener noreferrer">
                ▶ 영상 시청하기
              </a>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  } catch (error) {
    container.textContent = '영상을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }
}

document.querySelectorAll('[data-tab="youtubePage"]').forEach(button => {
  button.addEventListener('click', () => {
    loadYoutubeVideos();
  });
});
