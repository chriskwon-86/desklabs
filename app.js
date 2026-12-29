// ★ 버전: v1.1 (2026-12-30) — 비밀키를 파일에 두지 않고 기기에서 한 번 입력하는 방식으로 변경
// Desk Labs 뷰어 본체: index.html이 매번 새로 불러옴 (홈 화면 앱 캐시 문제 해결)
(function(){
var st=document.createElement('style');st.textContent=":root{\n  --bg:#F2F3F7; --card:#FFFFFF; --text:#16203A; --sub:#6B7385; --line:#E6E8EE;\n  --navy:#1F3863; --sky:#9DC3E6; --green:#38761D; --green-soft:#E3F0DC;\n  --red:#C0392B; --red-soft:#FBE3E0; --amber:#B7791F; --amber-soft:#FDF1DC;\n  --chip:#EEF1F6;\n}\n@media (prefers-color-scheme: dark){\n  :root{ --bg:#0D1220; --card:#18202F; --text:#E8ECF4; --sub:#8E97AA; --line:#263045;\n    --sky:#6E9CC8; --green-soft:#1F3320; --red-soft:#3A1E1E; --amber-soft:#3A2E17; --chip:#222C3F; }\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{margin:0;background:var(--bg);color:var(--text);\n  font-family:-apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Pretendard\",\"Noto Sans KR\",sans-serif;\n  -webkit-font-smoothing:antialiased}\nbody{padding-bottom:calc(28px + env(safe-area-inset-bottom))}\n.hero{background:linear-gradient(160deg,#1F3863 0%,#2B4C80 100%);color:#fff;\n  padding:calc(18px + env(safe-area-inset-top)) 22px 26px;border-radius:0 0 26px 26px}\n.hero-top{display:flex;justify-content:space-between;align-items:center}\n.hero-top .label{font-size:13px;opacity:.75;letter-spacing:.02em}\n.refresh{background:rgba(255,255,255,.14);border:0;color:#fff;border-radius:999px;\n  width:34px;height:34px;font-size:16px;display:grid;place-items:center}\n.refresh.spin{animation:spin 1s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n.hero-main{display:flex;align-items:center;gap:20px;margin-top:14px}\n.ring{width:104px;height:104px;flex:none;position:relative}\n.ring svg{transform:rotate(-90deg)}\n.ring .pct{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700}\n.ring .pct small{font-size:14px;font-weight:600;opacity:.8;margin:6px 0 0 1px}\n.hero h1{margin:0;font-size:26px;letter-spacing:-.02em}\n.hero .meta{margin-top:6px;font-size:14px;opacity:.85;line-height:1.5}\n.tabs{display:flex;gap:8px;overflow-x:auto;margin-top:16px;scrollbar-width:none}\n.tabs::-webkit-scrollbar{display:none}\n.tabs button{flex:none;border:0;border-radius:999px;padding:7px 13px;font-size:13px;\n  background:rgba(255,255,255,.14);color:#fff}\n.tabs button.on{background:#fff;color:var(--navy);font-weight:700}\nmain{padding:0 16px}\nh2{font-size:15px;color:var(--sub);font-weight:600;margin:24px 6px 10px}\n.card{background:var(--card);border-radius:18px;padding:16px;margin-bottom:10px;\n  box-shadow:0 1px 2px rgba(16,24,40,.04)}\n.next{display:flex;gap:14px;align-items:center}\n.date-box{flex:none;width:58px;height:62px;border-radius:14px;background:var(--amber-soft);\n  display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--amber)}\n.date-box b{font-size:22px;line-height:1}\n.date-box span{font-size:11px;margin-top:3px;font-weight:600}\n.next .t{font-size:17px;font-weight:700}\n.next .s{font-size:13px;color:var(--sub);margin-top:4px}\n.later{margin-top:12px;border-top:1px solid var(--line);padding-top:10px}\n.later div{display:flex;justify-content:space-between;font-size:14px;padding:4px 0;color:var(--sub)}\n.row{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--line)}\n.row:last-child{border-bottom:0}\n.row .n{flex:1;min-width:0}\n.row .n div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.row .n .w{font-size:12px;color:var(--sub);margin-top:2px}\n.pill{flex:none;font-size:12px;font-weight:700;border-radius:999px;padding:4px 9px;background:var(--chip);color:var(--sub)}\n.pill.late{background:var(--red-soft);color:var(--red)}\n.pill.soon{background:var(--amber-soft);color:var(--amber)}\n.pill.done{background:var(--green-soft);color:var(--green)}\n.pill.go{background:#E4EDF8;color:var(--navy)}\n@media (prefers-color-scheme: dark){.pill.go{background:#22324D;color:#B9D2EE}}\n.prog .head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}\n.prog .nm{font-size:16px;font-weight:700;line-height:1.35}\n.prog .dt{font-size:13px;color:var(--sub);margin-top:3px}\n.bar{height:8px;border-radius:999px;background:var(--chip);margin:12px 0 4px;overflow:hidden}\n.bar i{display:block;height:100%;border-radius:999px;background:var(--navy)}\n.bar i.ok{background:var(--green)}\n.bar i.bad{background:var(--red)}\n.cnt{font-size:12px;color:var(--sub);text-align:right}\n.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}\n.chip{font-size:12px;border-radius:8px;padding:5px 8px;background:var(--chip);color:var(--sub)}\n.chip.ok{background:var(--green-soft);color:var(--green);font-weight:600}\n.chip.bad{background:var(--red-soft);color:var(--red);font-weight:600}\n.detail{display:none;margin-top:12px;border-top:1px solid var(--line);padding-top:6px}\n.open .detail{display:block}\n.task{display:flex;gap:10px;padding:8px 0;font-size:14px;align-items:flex-start}\n.task .ck{flex:none;width:20px;height:20px;border-radius:6px;border:2px solid var(--line);margin-top:1px;\n  display:grid;place-items:center;font-size:12px;color:#fff}\n.task .ck.ok{background:var(--green);border-color:var(--green)}\n.task .tx{flex:1}\n.task .tx .w{font-size:12px;color:var(--sub);margin-top:2px}\n.task.sub{padding-left:30px;font-size:13px}\n.fold summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;\n  font-size:15px;font-weight:600}\n.fold summary::-webkit-details-marker{display:none}\n.fold summary::after{content:\"›\";font-size:20px;color:var(--sub);transition:transform .2s}\n.fold[open] summary::after{transform:rotate(90deg)}\n.fold .mini{display:flex;justify-content:space-between;font-size:14px;padding:9px 0;border-bottom:1px solid var(--line)}\n.fold .mini:last-child{border-bottom:0}\n.fold .mini span{color:var(--sub);font-size:13px}\n.done-card{border-left:5px solid var(--green);opacity:.85}\n.cntm{font-size:13px;color:var(--sub);font-weight:500;margin-left:4px}\n.msh{display:flex;justify-content:space-between;gap:8px;font-size:14px;font-weight:700;padding:10px 0 2px}\n.msh span{font-size:12px;font-weight:500;color:var(--sub);white-space:nowrap}\n.hero .meta b{color:#FFD7D2}\n.chipbar{position:sticky;top:0;z-index:5;background:var(--bg);padding:calc(8px + env(safe-area-inset-top)) 16px 8px;margin:0 -16px}\n.chipbar .tabs{margin-top:0;flex-wrap:wrap;overflow:visible}\n.chipbar .tabs button{background:var(--card);color:var(--sub);box-shadow:0 1px 2px rgba(16,24,40,.06)}\n.chipbar .tabs button.on{background:var(--navy);color:#fff}\n.empty{font-size:14px;color:var(--sub);text-align:center;padding:8px 0}\n.foot{text-align:center;font-size:12px;color:var(--sub);margin-top:22px}\n.err{background:var(--red-soft);color:var(--red);border-radius:14px;padding:12px 14px;font-size:14px;margin-top:16px}\n";document.head.appendChild(st);
document.getElementById('root').innerHTML="<div class=\"hero\">\n  <div class=\"hero-top\"><span class=\"label\" id=\"upd\">불러오는 중…</span>\n    <button class=\"refresh\" id=\"rf\" aria-label=\"새로고침\">↻</button></div>\n  <div class=\"hero-main\">\n    <div class=\"ring\"><svg width=\"104\" height=\"104\" viewBox=\"0 0 104 104\">\n      <circle cx=\"52\" cy=\"52\" r=\"44\" fill=\"none\" stroke=\"rgba(255,255,255,.18)\" stroke-width=\"10\"/>\n      <circle id=\"arc\" cx=\"52\" cy=\"52\" r=\"44\" fill=\"none\" stroke=\"#fff\" stroke-width=\"10\" stroke-linecap=\"round\"\n        stroke-dasharray=\"276.5\" stroke-dashoffset=\"276.5\" style=\"transition:stroke-dashoffset .8s\"/></svg>\n      <div class=\"pct\" id=\"pct\">–</div></div>\n    <div><h1 id=\"pname\">Desk Labs</h1><div class=\"meta\" id=\"pmeta\"></div></div>\n  </div>\n</div>\n<main><div class=\"chipbar\"><div class=\"tabs\" id=\"tabs\"></div></div><div id=\"app\"></div></main>\n<div class=\"foot\">읽기 전용 · 원본은 WorkFlowy</div>\n";
})();
const CFG = window.VIEWER || {};
const CACHE = 'dl-view-cache';
let DATA = null;
const KEYNAME = 'dl-view-key';
let KEY = '';
try { KEY = localStorage.getItem(KEYNAME) || ''; } catch (e) {}
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dn = s => s ? Math.round(Date.parse(s + 'T00:00:00Z') / 864e5) : null;
const md = s => { if (!s) return ''; const [, m, d] = s.split('-'); return (+m) + '/' + (+d); };
const WD = ['일','월','화','수','목','금','토'];
const wd = s => WD[new Date(s + 'T00:00:00').getDay()];
const mdw = s => s ? md(s) + '(' + wd(s) + ')' : '';   // 날짜는 모두 요일까지
const range = (a, b) => !a && !b ? '날짜 미정' : (a && b && a !== b ? mdw(a) + ' – ' + mdw(b) : mdw(b || a));
const dday = n => n === 0 ? 'D-day' : n > 0 ? 'D-' + n : (-n) + '일 지남';
const isDone = x => x.status === '완료' || (x.total > 0 && x.done >= x.total);
const pct = x => x.total ? Math.round(100 * x.done / x.total) : 0;
const label = n => { const m = n.match(/^\[([^\]]+)\]\s*([^\s·]+)?/); if (m) return /^\d+$/.test(m[1]) && m[2] ? m[2] : m[1]; return n.length > 8 ? n.slice(0, 8) + '…' : n; };

let FOLDER = '전체';
try { FOLDER = localStorage.getItem('dl-folder') || '전체'; } catch (e) {}
function render() {
  const app = $('#app');
  if (!DATA || !DATA.projects || !DATA.projects.length) { app.innerHTML = '<div class="empty" style="margin-top:30px">표시할 사업이 없습니다</div>'; return; }
  const today = dn(DATA.today);
  $('#upd').textContent = DATA.updated ? '업데이트 ' + DATA.updated : '';
  // 수시 업무(INBOX)와 행사만 있는 사업(Meeting 등)은 목록에서 뺌
  const all = DATA.projects.filter(p => p.status !== '수시 업무');
  const events = [];
  all.forEach(p => p.milestones.forEach(m => m.events.forEach(e => events.push(Object.assign({ where: p.name }, e)))));
  const evOnly = m => m.tasks.length === 0 && m.events.length > 0 && !m.total;
  const list = all.filter(p => !(p.milestones.length && p.milestones.every(evOnly)));   // 행사만 있는 사업(Meeting)은 '다음 모임'에만
  const folders = []; list.forEach(p => { const f = p.folder || '기타'; if (folders.indexOf(f) < 0) folders.push(f); });
  if (FOLDER !== '전체' && folders.indexOf(FOLDER) < 0) FOLDER = '전체';
  const shown = FOLDER === '전체' ? list : list.filter(p => (p.folder || '기타') === FOLDER);

  // 머리: 보이는 사업 전체 진행률
  const D = shown.reduce((a, p) => a + (p.done || 0), 0), T = shown.reduce((a, p) => a + (p.total || 0), 0);
  const pc = T ? Math.round(100 * D / T) : 0;
  $('#arc').style.strokeDashoffset = 276.5 * (1 - pc / 100);
  $('#pct').innerHTML = pc + '<small>%</small>';
  $('#pname').textContent = FOLDER === '전체' ? (CFG.TITLE || 'Desk Labs') : FOLDER;
  const nGo = shown.filter(p => !isDone(p) && p.status === '진행 중').length;
  const nLate = shown.filter(p => p.milestones.some(m => m.status === '지연')).length;
  $('#pmeta').innerHTML = '사업 ' + shown.length + '개 · 진행 중 ' + nGo + (nLate ? ' · <b>지연 ' + nLate + '</b>' : '') + '<br>할 일 ' + D + ' / ' + T + ' 완료';

  // 분류 칩 (위에 고정)
  const chips = ['전체'].concat(folders);
  $('#tabs').innerHTML = chips.map(f => '<button class="' + (f === FOLDER ? 'on' : '') + '" data-f="' + esc(f) + '">' + esc(f) +
    (f === '전체' ? ' ' + list.length : ' ' + list.filter(p => (p.folder || '기타') === f).length) + '</button>').join('');
  $('#tabs').querySelectorAll('button').forEach(b => b.onclick = () => { FOLDER = b.dataset.f; try { localStorage.setItem('dl-folder', FOLDER); } catch (e) {} render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  let h = '';
  // 다음 모임 (전체 보기에서만)
  const up = events.filter(e => e.status !== '완료' && dn(e.end || e.start) >= today).sort((a, b) => a.start < b.start ? -1 : 1);
  if (FOLDER === '전체' && up.length) {
    const e = up[0], n = dn(e.start) - today;
    h += '<h2>다음 모임 · 일정</h2><div class="card"><div class="next"><div class="date-box"><b>' + md(e.start).split('/')[1] + '</b><span>' +
      md(e.start).split('/')[0] + '월 (' + wd(e.start) + ')</span></div><div><div class="t">' + esc(e.name) + '</div><div class="s">' +
      esc(range(e.start, e.end)) + ' · ' + (n > 0 ? 'D-' + n : n === 0 ? '오늘' : '진행 중') + '</div></div></div>';
    if (up.length > 1) h += '<div class="later">' + up.slice(1, 4).map(x => '<div><span>' + esc(x.name) + '</span><span>' + mdw(x.start) + '</span></div>').join('') + '</div>';
    h += '</div>';
  }

  // 다가오는 할 일 (지연 + 14일 안) — 보이는 사업 기준
  const soon = [];
  shown.forEach(p => p.milestones.forEach(m => {
    const items = [m].concat(m.tasks.reduce((a, t) => a.concat([t], t.subs || []), []));
    items.forEach(x => { const e = x.end || x.start; if (!e || isDone(x) || (x === m && m.tasks.some(t => t.end || t.start))) return;   // 단계 마감은 그 아래 할 일에 날짜가 없을 때만
      const n = dn(e) - today; if (n <= 14) soon.push({ x: x, n: n, where: p.name }); });
  }));
  soon.sort((a, b) => a.n - b.n);
  h += '<h2>다가오는 할 일</h2><div class="card">' + (soon.length ? soon.slice(0, 6).map(o =>
    '<div class="row"><span class="pill ' + (o.n < 0 ? 'late' : o.n <= 2 ? 'soon' : '') + '">' + dday(o.n) + '</span><div class="n"><div>' + esc(o.x.name) +
    '</div><div class="w">' + esc(o.where) + ' · ' + mdw(o.x.end || o.x.start) + '</div></div></div>').join('') : '<div class="empty">2주 안에 마감되는 할 일이 없어요 🙌</div>') + '</div>';

  // 사업 목록: 분류별 묶음 (전체면 분류 제목을 달고 쭉 이어서)
  const order = p => isDone(p) ? 3 : (!p.start && !p.end) ? 2 : (p.status === '진행 중' ? 0 : 1);
  const groups = FOLDER === '전체' ? folders : [FOLDER];
  groups.forEach(f => {
    const ps = shown.filter(p => (p.folder || '기타') === f).sort((a, b) => order(a) - order(b));
    if (!ps.length) return;
    h += '<h2>' + esc(f) + ' <span class="cntm">' + ps.length + '</span></h2>' + ps.map(projCard).join('');
  });
  app.innerHTML = h;
  app.querySelectorAll('.prog').forEach(c => c.onclick = () => { if (c.querySelector('.detail')) c.classList.toggle('open'); });
}
function projCard(p) {
  const pc = pct(p), late = p.milestones.some(m => m.status === '지연');
  const pill = isDone(p) ? '<span class="pill done">완료</span>' : late ? '<span class="pill late">지연</span>' :
    p.status === '진행 중' ? '<span class="pill go">진행 중</span>' : (!p.start && !p.end) ? '<span class="pill">날짜 미정</span>' : '<span class="pill">예정</span>';
  const ms = p.milestones.filter(m => !(m.tasks.length === 0 && m.events.length > 0 && !m.total));
  const chips = ms.map(m => '<span class="chip ' + (isDone(m) ? 'ok' : m.status === '지연' ? 'bad' : '') + '">' + (isDone(m) ? '✓ ' : '') + esc(label(m.name)) + '</span>').join('');
  const det = ms.map(m => '<div class="msh">' + esc(m.name) + '<span>' + esc(range(m.start, m.end)) + (m.total ? ' · ' + m.done + '/' + m.total : '') + '</span></div>' +
    m.tasks.map(t => taskRow(t, false) + (t.subs || []).map(u => taskRow(u, true)).join('')).join('')).join('');
  return '<div class="card prog' + (isDone(p) ? ' done-card' : '') + '"><div class="head"><div><div class="nm">' + esc(p.name) +
    '</div><div class="dt">' + esc(range(p.start, p.end)) + '</div></div>' + pill + '</div>' +
    (p.total ? '<div class="bar"><i class="' + (isDone(p) ? 'ok' : late ? 'bad' : '') + '" style="width:' + pc + '%"></i></div><div class="cnt">' + p.done + ' / ' + p.total + ' · ' + pc + '%</div>' : '') +
    (chips ? '<div class="chips">' + chips + '</div>' : '') + (det ? '<div class="detail">' + det + '</div>' : '') + '</div>';
}
function taskRow(t, sub) {
  return '<div class="task' + (sub ? ' sub' : '') + '"><span class="ck ' + (isDone(t) ? 'ok' : '') + '">' + (isDone(t) ? '✓' : '') +
    '</span><div class="tx"><div>' + esc(t.name) + '</div><div class="w">' + esc(range(t.start, t.end)) + (t.total > 1 ? ' · ' + t.done + '/' + t.total : '') + '</div></div></div>';
}

// 비밀키 입력 화면 (처음 한 번, 또는 키가 바뀌었을 때)
function askKey(msg) {
  DATA = null; try { localStorage.removeItem(CACHE); } catch (e) {}
  $('#upd').textContent = ''; $('#tabs').innerHTML = ''; $('#pmeta').textContent = '';
  $('#pct').textContent = '–'; $('#arc').style.strokeDashoffset = 276.5;
  $('#app').innerHTML = '<form class="card" id="kf" style="margin-top:20px"><div style="font-weight:700;margin-bottom:6px">비밀키를 입력해 주세요</div>' +
    '<div style="font-size:13px;color:var(--sub);margin-bottom:12px">' + esc(msg || '이 기기에만 저장되고, 한 번만 입력하면 됩니다.') + '</div>' +
    '<input id="ki" type="password" autocomplete="off" autocapitalize="off" aria-label="비밀키" style="width:100%;font-size:16px;padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--text)">' +
    '<button style="width:100%;margin-top:10px;padding:13px;border:0;border-radius:10px;background:#1F3863;color:#fff;font-size:15px;font-weight:700">열기</button></form>';
  $('#kf').onsubmit = e => {
    e.preventDefault(); const v = $('#ki').value.trim(); if (!v) return;
    KEY = v; try { localStorage.setItem(KEYNAME, v); } catch (x) {}
    $('#app').innerHTML = '<div class="empty" style="margin-top:30px">불러오는 중…</div>'; load();
  };
}

async function load() {
  if (!KEY) { if (!$('#kf')) askKey(); return; }
  const rf = $('#rf'); rf.classList.add('spin');
  try {
    if (!CFG.URL) throw new Error('config.js에 URL을 넣어 주세요');
    const r = await fetch(CFG.URL + '?k=' + encodeURIComponent(KEY), { cache: 'no-store' });
    const j = await r.json();
    if (j.error === 'unauthorized') {
      KEY = ''; try { localStorage.removeItem(KEYNAME); } catch (e) {}
      askKey('비밀키가 맞지 않습니다. 새 키를 입력해 주세요.'); return;
    }
    if (j.error) throw new Error(j.error);
    DATA = j; try { localStorage.setItem(CACHE, JSON.stringify(j)); } catch (e) {}
    render(); const er = document.querySelector('.err'); if (er) er.remove();
  } catch (e) {
    if (!document.querySelector('.err')) $('#app').insertAdjacentHTML('afterbegin', '<div class="err">불러오기 실패: ' + esc(e.message) + (DATA ? '<br>마지막으로 받은 내용을 보여 드려요.' : '') + '</div>');
  } finally { rf.classList.remove('spin'); }
}
try { const c = localStorage.getItem(CACHE); if (c && KEY) { DATA = JSON.parse(c); render(); } } catch (e) {}
$('#rf').onclick = load;
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
if (window.SAMPLE) { DATA = window.SAMPLE; render(); } else load();
