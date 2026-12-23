/* ===== اتزان — النواة ===== */
(function(){
'use strict';

var N = (typeof window.Native !== 'undefined') ? window.Native : null;

/* ---------------- storage ---------------- */
var KEY = 'etzan_v1';
var LS = (function(){
  try { window.localStorage.setItem('__t','1'); window.localStorage.removeItem('__t'); return window.localStorage; } catch(e){ return null; }
})();

function rawGet(){
  try{
    if (N && N.kvGet) { var v = N.kvGet(KEY); if (v) return v; }
  }catch(e){}
  try{ if (LS) return LS.getItem(KEY); }catch(e){}
  return null;
}
function rawSet(str){
  try{ if (N && N.kvSet) N.kvSet(KEY, str); }catch(e){}
  try{ if (LS) LS.setItem(KEY, str); }catch(e){}
}
function rawClear(){
  try{ if (N && N.kvClearAll) N.kvClearAll(); }catch(e){}
  try{ if (LS) LS.clear(); }catch(e){}
}

/* ---------------- state ---------------- */
function blank(){
  return {
    v:1, createdAt: new Date().toISOString(),
    settings:{ theme:'light', fs:17, pin:null, pinSalt:null, seen:false, tts:true },
    moods:[], meds:[], medTaken:{},
    thoughts:[], situations:[], gratitude:[], feelings:[], cards:[],
    daily:{},
    stability:{ wake:'07:00', bed:'23:00', sleepTarget:8, exercise:[], appointments:[], warningSigns:[], relapse:{triggers:'',early:'',plan:'',support:''}, meals:{} },
    safety:{ warningSigns:[], coping:[], people:[], places:[], professionals:[], makeSafe:'', reasons:[], emergency:'' },
    assessments:[], skills:{ breathing:0, pmr:0, grounding:0, audio:0 },
    demo:false, demoPrev:null
  };
}
var S;
function load(){
  var raw = rawGet();
  if (!raw) return blank();
  try{
    var o = JSON.parse(raw);
    var b = blank();
    for (var k in b) if (!(k in o)) o[k] = b[k];
    for (var k2 in b.settings) if (!(k2 in o.settings)) o.settings[k2] = b.settings[k2];
    for (var k3 in b.stability) if (!(k3 in o.stability)) o.stability[k3] = b.stability[k3];
    for (var k4 in b.safety) if (!(k4 in o.safety)) o.safety[k4] = b.safety[k4];
    return o;
  }catch(e){ return blank(); }
}
S = load();

var saveT = null;
function save(){
  if (saveT) clearTimeout(saveT);
  saveT = setTimeout(function(){ try{ rawSet(JSON.stringify(S)); }catch(e){} }, 120);
}
function saveNow(){ try{ rawSet(JSON.stringify(S)); }catch(e){} }

/* ---------------- utils ---------------- */
function $(id){ return document.getElementById(id); }
function esc(s){
  if (s === null || s === undefined) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
function pad(n){ return n<10 ? '0'+n : ''+n; }
function dstr(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function today(){ return dstr(new Date()); }
function dayShift(n){ var d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return dstr(d); }
function parseD(s){ var p = String(s).split('-'); return new Date(+p[0], +p[1]-1, +p[2], 12, 0, 0); }
var AR_D = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var AR_M = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function fmtD(s){
  var d = parseD(s);
  return AR_D[d.getDay()] + ' ' + d.getDate() + ' ' + AR_M[d.getMonth()];
}
function fmtDShort(s){ var d = parseD(s); return d.getDate()+'/'+(d.getMonth()+1); }
function num(x, dp){ if (x === null || x === undefined || isNaN(x)) return '—'; return (Math.round(x*Math.pow(10,dp||0))/Math.pow(10,dp||0)).toString(); }
function arr(a){ return Array.isArray(a) ? a : []; }

/* mood scale 1..7 */
var MOOD_LBL = {1:'منخفض جدًا',2:'منخفض',3:'منخفض قليلًا',4:'متوازن',5:'مرتفع قليلًا',6:'مرتفع',7:'مرتفع جدًا'};
var MOOD_COL = {1:'#8C2F2A',2:'#B3453C',3:'#C97A5A',4:'#1F7A6C',5:'#3E8FA8',6:'#2F6FA8',7:'#1B4C82'};
function moodLabel(v){ return MOOD_LBL[Math.round(v)] || ''; }

/* ---------------- toast / modal ---------------- */
var toastT = null;
function toast(msg){
  var t = $('toast');
  t.textContent = msg; t.classList.remove('hidden');
  if (toastT) clearTimeout(toastT);
  toastT = setTimeout(function(){ t.classList.add('hidden'); }, 2200);
}
function modal(html){
  $('modal').innerHTML = html;
  $('modalWrap').classList.remove('hidden');
}
function closeModal(){ $('modalWrap').classList.add('hidden'); $('modal').innerHTML=''; }

/* ---------------- tts ---------------- */
var speaking = false;
function speak(text){
  if (!text) return;
  try{
    if (N && N.speak){
      var r = N.speak(String(text).replace(/<[^>]+>/g,' '));
      if (r === 'no_tts'){ toast('الجهاز لا يحتوي صوتًا عربيًا. ثبّت حزمة النص إلى كلام العربية من إعدادات الجهاز.'); return false; }
      speaking = true; return true;
    }
  }catch(e){}
  try{
    if (window.speechSynthesis){
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g,' ').slice(0,4000));
      u.lang = 'ar-EG'; window.speechSynthesis.speak(u); speaking = true; return true;
    }
  }catch(e){}
  toast('الصوت غير متاح على هذا الجهاز');
  return false;
}
function stopSpeak(){
  try{ if (N && N.stopSpeak) N.stopSpeak(); }catch(e){}
  try{ if (window.speechSynthesis) window.speechSynthesis.cancel(); }catch(e){}
  speaking = false;
}

/* ---------------- theme ---------------- */
function applyTheme(){
  var th = S.settings.theme || 'light';
  if (th === 'system'){
    var dark = false;
    try{ dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }catch(e){}
    th = dark ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', th);
  document.documentElement.style.setProperty('--fs', (S.settings.fs || 17) + 'px');
}

/* ---------------- router ---------------- */
var SCREENS = window.SCREENS = window.SCREENS || {};
var stack = [];
var TABS = ['home','mood','tools','library','more'];

function paint(){
  if (!stack.length) stack = [{name:'home', params:{}}];
  var top = stack[stack.length-1];
  var sc = SCREENS[top.name];
  if (!sc){ top = {name:'home', params:{}}; stack = [top]; sc = SCREENS.home; }
  var el = $('screen');
  el.innerHTML = sc.render(top.params || {});
  $('topTitle').textContent = (typeof sc.title === 'function') ? sc.title(top.params||{}) : (sc.title || 'اتزان');
  var canBack = stack.length > 1;
  $('backBtn').style.visibility = canBack ? 'visible' : 'hidden';
  $('ttsBtn').style.visibility = sc.tts ? 'visible' : 'hidden';
  $('ttsBtn').dataset.text = sc.tts ? '1' : '';
  var inTabs = TABS.indexOf(top.name) >= 0;
  $('tabbar').style.display = inTabs ? 'flex' : 'none';
  el.style.paddingBottom = inTabs ? 'calc(var(--tabbar-h) + 22px)' : '28px';
  document.querySelectorAll('.tab').forEach(function(b){
    b.classList.toggle('active', b.dataset.tab === top.name);
  });
  try{ window.scrollTo(0,0); }catch(e){}
  if (sc.mount) { try{ sc.mount(top.params||{}); }catch(e){ console.error(e); } }
  save();
}
function go(name, params){ stack.push({name:name, params:params||{}}); paint(); }
function replace(name, params){ stack[stack.length-1] = {name:name, params:params||{}}; paint(); }
function tab(name){ stack = [{name:name, params:{}}]; paint(); }
function back(){
  if (stack.length > 1){ stack.pop(); paint(); return true; }
  return false;
}
function homeBack(){ stack = [{name:'home',params:{}}]; paint(); }

/* ---------------- charts ---------------- */
function setupCanvas(cv, h){
  var dpr = window.devicePixelRatio || 1;
  var w = cv.parentNode.clientWidth || 320;
  cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr);
  cv.style.height = h + 'px';
  var ctx = cv.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  return {ctx:ctx, w:w, h:h};
}
function cssVar(name){
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888';
}
function chartLine(cv, points, opts){
  opts = opts || {};
  var h = opts.height || 170;
  var g = setupCanvas(cv, h), ctx = g.ctx, w = g.w;
  var padL = 26, padR = 22, padT = 12, padB = 26;
  var iw = w - padL - padR, ih = h - padT - padB;
  var min = opts.min, max = opts.max;
  var vals = points.map(function(p){ return p.v; }).filter(function(v){ return v !== null && v !== undefined; });
  if (min === undefined) min = Math.min.apply(null, vals.concat([0]));
  if (max === undefined) max = Math.max.apply(null, vals.concat([1]));
  if (max === min) max = min + 1;
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle = cssVar('--line'); ctx.lineWidth = 1;
  ctx.fillStyle = cssVar('--text-3'); ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
  for (var i=0;i<=4;i++){
    var y = padT + ih*i/4;
    ctx.beginPath(); ctx.moveTo(padL,y); ctx.lineTo(w-padR,y); ctx.stroke();
    var lab = max - (max-min)*i/4;
    ctx.fillText(num(lab, (max-min)<=8?0:0), 2, y+3);
  }
  function X(idx){ return points.length<=1 ? padL+iw/2 : padL + iw*idx/(points.length-1); }
  function Y(v){ return padT + ih*(1-(v-min)/(max-min)); }
  if (opts.bars){
    var bw = Math.max(3, Math.min(14, iw/Math.max(points.length,1)*0.55));
    points.forEach(function(p, idx){
      if (p.v === null || p.v === undefined) return;
      ctx.fillStyle = opts.color || cssVar('--teal');
      var y0 = Y(Math.max(min,0)), y1 = Y(p.v);
      ctx.beginPath();
      var r = Math.min(4, bw/2);
      var x = X(idx)-bw/2, top = Math.min(y0,y1), hh = Math.abs(y1-y0);
      ctx.moveTo(x, top+r); ctx.arcTo(x, top, x+r, top, r); ctx.lineTo(x+bw-r, top);
      ctx.arcTo(x+bw, top, x+bw, top+r, r); ctx.lineTo(x+bw, top+hh); ctx.lineTo(x, top+hh);
      ctx.closePath(); ctx.fill();
    });
  } else {
    /* dots first, then a continuous line on top so the line never breaks */
    points.forEach(function(p, idx){
      if (p.v === null || p.v === undefined) return;
      ctx.beginPath(); ctx.arc(X(idx), Y(p.v), 2.6, 0, Math.PI*2);
      ctx.fillStyle = opts.color || cssVar('--teal'); ctx.fill();
    });
    ctx.strokeStyle = opts.color || cssVar('--teal'); ctx.lineWidth = 2; ctx.lineJoin = 'round';
    ctx.beginPath(); var started = false;
    points.forEach(function(p, idx){
      if (p.v === null || p.v === undefined){ started = false; return; }
      if (!started){ ctx.moveTo(X(idx), Y(p.v)); started = true; }
      else ctx.lineTo(X(idx), Y(p.v));
    });
    ctx.stroke();
  }
  ctx.fillStyle = cssVar('--text-3'); ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
  var step = Math.max(1, Math.ceil(points.length/6));
  points.forEach(function(p, idx){
    if (idx % step !== 0 && idx !== points.length-1) return;
    if (idx === points.length-1){ ctx.textAlign = 'right'; ctx.fillText(p.label, X(idx)+6, h-8); }
    else if (idx === 0){ ctx.textAlign = 'left'; ctx.fillText(p.label, X(idx)-6, h-8); }
    else { ctx.textAlign = 'center'; ctx.fillText(p.label, X(idx), h-8); }
  });
}

/* ---------------- date ranges ---------------- */
function rangeDays(n){
  var out = [];
  for (var i = n-1; i >= 0; i--) out.push(dayShift(-i));
  return out;
}
function moodByDate(){
  var m = {};
  arr(S.moods).forEach(function(x){ m[x.date] = x; });
  return m;
}
function streak(){
  var m = moodByDate(), n = 0, d = today();
  while (m[d]) { n++; d = dstr(new Date(parseD(d).getTime() - 86400000)); }
  return n;
}
function lastMood(){ var m = arr(S.moods).slice().sort(function(a,b){ return a.date < b.date ? 1 : -1; }); return m[0] || null; }
function nextAppt(){
  var t = today();
  var a = arr(S.stability.appointments).filter(function(x){ return x.date >= t; }).sort(function(a,b){ return a.date < b.date ? -1 : 1; });
  return a[0] || null;
}

/* ---------------- reports ---------------- */
function computeReport(n){
  var days = rangeDays(n), m = moodByDate();
  var rows = days.map(function(d){ return m[d]; }).filter(Boolean);
  var prevDays = [];
  for (var i = n*2-1; i >= n; i--) prevDays.push(dayShift(-i));
  var prevRows = prevDays.map(function(d){ return m[d]; }).filter(Boolean);
  var avg = function(a, f){ if (!a.length) return null; var s=0,c=0; a.forEach(function(x){ var v=f(x); if (v!==null && v!==undefined && !isNaN(v)){ s+=v; c++; } }); return c? s/c : null; };
  var taken = 0, medDays = 0;
  days.forEach(function(d){
    var t = arr(S.medTaken[d]);
    if (arr(S.meds).length){ medDays++; if (t.length >= arr(S.meds).filter(function(x){return x.active!==false;}).length) taken++; }
  });
  var sleepNights = rows.filter(function(r){ return r.sleep !== null && r.sleep !== undefined; });
  var lowN = rows.filter(function(r){ return r.mood <= 2; }).length;
  var highN = rows.filter(function(r){ return r.mood >= 6; }).length;
  var shortN = sleepNights.filter(function(r){ return +r.sleep < 6; }).length;
  return {
    n:n, logged: rows.length, avgMood: avg(rows,function(r){return r.mood;}),
    prevMood: avg(prevRows,function(r){return r.mood;}),
    avgSleep: avg(rows,function(r){return r.sleep;}),
    avgEnergy: avg(rows,function(r){return r.energy;}),
    avgAnxiety: avg(rows,function(r){return r.anxiety;}),
    adherence: medDays ? Math.round(taken/medDays*100) : null,
    lowN:lowN, highN:highN, shortN:shortN,
    rows:rows, days:days
  };
}
function reportFlags(r){
  var f = [];
  if (r.shortN >= 3) f.push({k:'warn', t:'نمتَ أقل من ٦ ساعات في '+r.shortN+' ليالٍ. قلة النوم من أقوى محفزات ارتفاع المزاج، وهي أول ما يُضبط.'});
  if (r.highN >= 3) f.push({k:'warn', t:'سجّلت مزاجًا مرتفعًا في '+r.highN+' أيام. راقب النوم والإنفاق والاندفاع، وأخبر طبيبك.'});
  if (r.lowN >= 4) f.push({k:'warn', t:'سجّلت مزاجًا منخفضًا في '+r.lowN+' أيام. راجع خطة العلاج وزد التواصل مع شخص آمن.'});
  if (r.adherence !== null && r.adherence < 80) f.push({k:'warn', t:'التزامك بالدواء '+r.adherence+'٪. الانتظام هو أقوى عامل وقائي؛ جرّب منبهًا ثابتًا.'});
  if (r.logged < Math.ceil(r.n*0.5)) f.push({k:'info', t:'سجّلت '+r.logged+' يومًا من '+r.n+'. التسجيل اليومي هو ما يكشف النوبة قبل بدايتها.'});
  if (r.prevMood !== null && r.avgMood !== null && r.avgMood - r.prevMood >= 1.2) f.push({k:'warn', t:'متوسط مزاجك ارتفع بشكل ملحوظ عن الفترة السابقة. انتبه للنوم.'});
  if (r.prevMood !== null && r.avgMood !== null && r.prevMood - r.avgMood >= 1.2) f.push({k:'warn', t:'متوسط مزاجك انخفض بشكل ملحوظ عن الفترة السابقة. لا تبقَ وحدك، وراجع طبيبك.'});
  if (!f.length) f.push({k:'ok', t:'لا توجد إشارات تحذيرية واضحة في هذه الفترة. استمر على الروتين.'});
  return f;
}

/* ---------------- demo banner ---------------- */
function demoBanner(){
  if (!S.demo) return '';
  return '<div class="demo-strip"><div class="grow">دي بيانات تجريبية للتوضيح — امسحها وابدأ بتسجيلاتك.</div>'
    + '<button class="btn btn-sm btn-danger" onclick="App.demoClear()">امسح</button></div>';
}

/* ---------------- expose ---------------- */
window.EZ = {
  N:N, get S(){ return S; }, set S(v){ S = v; },
  $:$, esc:esc, uid:uid, today:today, dayShift:dayShift, fmtD:fmtD, fmtDShort:fmtDShort, num:num, arr:arr,
  save:save, saveNow:saveNow, rawGet:rawGet, rawSet:rawSet, rawClear:rawClear, blank:blank, load:load, KEY:KEY,
  toast:toast, modal:modal, closeModal:closeModal, speak:speak, stopSpeak:stopSpeak,
  applyTheme:applyTheme, paint:paint, go:go, replace:replace, tab:tab, back:back, homeBack:homeBack,
  SCREENS:SCREENS, chartLine:chartLine, rangeDays:rangeDays, moodByDate:moodByDate, streak:streak,
  lastMood:lastMood, nextAppt:nextAppt, computeReport:computeReport, reportFlags:reportFlags,
  moodLabel:moodLabel, MOOD_COL:MOOD_COL, cssVar:cssVar, demoBanner:demoBanner
};
})();
