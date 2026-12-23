/* ===== اتزان — شاشات: الرئيسية، المزاج، المكتبة، المزيد ===== */
(function(){
'use strict';
var E = window.EZ, S = E.S, $ = E.$, esc = E.esc, SC = E.SCREENS;

function st(){ return E.S; }
function chkToday(){ var d = todayKey(); return st().daily[d] || {}; }
function todayKey(){ return E.today(); }

/* ================= الرئيسية ================= */
SC.home = {
  title:'اتزان',
  render:function(){
    var s = st(), m = E.moodByDate(), t = E.today();
    var tm = m[t];
    var nAppt = E.nextAppt();
    var c = chkToday();
    var streakN = E.streak();
    var logged30 = E.rangeDays(30).filter(function(d){ return m[d]; }).length;
    var h = E.demoBanner();
    h += '<div class="card navy">'
      + '<div class="row between"><div><div class="tiny" style="color:#B9C9DA">'+esc(E.fmtD(t))+'</div>'
      + '<h2 style="margin:4px 0 2px;color:#fff">أهلًا بك في اتزان</h2>'
      + '<div class="muted" style="font-size:.9em">مساحتك الخاصة للاستقرار والمتابعة</div></div>'
      + '<img src="logo-mark.png" style="width:56px;height:56px;border-radius:14px;background:#fff;padding:4px"></div>'
      + '</div>';

    /* today's mood */
    if (tm){
      h += '<div class="card"><div class="row between"><div class="grow">'
        + '<div class="tiny">حالة اليوم</div>'
        + '<div style="font-weight:700;font-size:1.12em;margin-top:2px;color:'+E.MOOD_COL[Math.round(tm.mood)]+'">'+esc(E.moodLabel(tm.mood))+'</div>'
        + '<div class="muted small" style="margin-top:4px">طاقة '+tm.energy+'/5 · قلق '+tm.anxiety+'/5'+(tm.sleep?' · نوم '+tm.sleep+' س':'')+'</div>'
        + '</div><button class="btn btn-sm btn-ghost" onclick="App.go(\'moodLog\',{date:\''+t+'\'})">تعديل</button></div></div>';
    } else {
      h += '<div class="card"><h3 style="margin-bottom:6px">كيف حالك اليوم؟</h3>'
        + '<p class="muted small">تسجيل دقيقة واحدة يوميًا هو أهم ما يكشف تغيّر المزاج قبل أن تكبر النوبة.</p>'
        + '<button class="btn btn-primary btn-block" onclick="App.go(\'moodLog\',{date:\''+t+'\'})">سجّل مزاج اليوم</button></div>';
    }

    /* in-app medication notice (no device notifications on web) */
    h += medNotice();

    /* daily routine */
    var items = [['meds','الدواء',''],['sleep','النوم في موعدي',''],['move','حركة / مشي',''],['meal','وجبات منتظمة','']];
    var done = items.filter(function(x){ return c[x[0]]; }).length;
    h += '<div class="card"><div class="row between"><h3 style="margin:0">روتين اليوم</h3><span class="badge'+(done===4?' ok':'')+'">'+done+' / 4</span></div>'
      + '<div class="bar" style="margin:10px 0 4px"><i style="width:'+(done*25)+'%"></i></div>'
      + '<div class="grid2" style="margin-top:12px">';
    items.forEach(function(x){
      h += '<button class="chip'+(c[x[0]]?' on':'')+'" style="justify-content:center" onclick="App.toggleDaily(\''+x[0]+'\')">'+x[1]+'</button>';
    });
    h += '</div></div>';

    /* stats */
    h += '<div class="grid3" style="margin-bottom:12px">'
      + '<div class="stat"><div class="v">'+streakN+'</div><div class="k">يوم متتابع</div></div>'
      + '<div class="stat"><div class="v">'+logged30+'</div><div class="k">يوم مسجّل / ٣٠</div></div>'
      + '<div class="stat"><div class="v">'+(E.arr(s.thoughts).length + E.arr(s.feelings).length + E.arr(s.gratitude).length)+'</div><div class="k">تدريب مكتوب</div></div>'
      + '</div>';

    /* quick tools */
    h += '<div class="section-title">أدوات سريعة</div><div class="grid2">';
    var qt = [
      ['breathing','تنفس موجّه','دقيقتان لتهدئة سريعة','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3 2'],
      ['grounding','تأريض ٥-٤-٣-٢-١','للخروج من الضيق','M12 3l3 6 6 .9-4.5 4.3 1 6-5.5-3-5.5 3 1-6L3 9.9 9 9z'],
      ['thoughtNew','سجل الأفكار','CBT خطوة بخطوة','M4 5h16v11H8l-4 3z'],
      ['safety','الخطة الأمنية','أرقامك وخطواتك','M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7z']
    ];
    qt.forEach(function(q){
      h += '<button class="tile" onclick="App.go(\''+q[0]+'\')"><div class="t-ico"><svg viewBox="0 0 24 24"><path d="'+q[3]+'"/></svg></div>'
        + '<div class="t-name">'+q[1]+'</div><div class="t-sub">'+q[2]+'</div></button>';
    });
    h += '</div>';

    if (nAppt){
      h += '<div class="section-title">الموعد القادم</div><div class="card"><div class="row between">'
        + '<div><div style="font-weight:700">'+esc(nAppt.title||'موعد')+'</div>'
        + '<div class="muted small">'+esc(E.fmtD(nAppt.date))+' · '+esc(nAppt.time||'')+(nAppt.who?' · '+esc(nAppt.who):'')+'</div></div>'
        + '<button class="btn btn-sm btn-ghost" onclick="App.go(\'appointments\')">المواعيد</button></div></div>';
    }

    h += '<div class="section-title">عن الإعداد</div>'
      + '<div class="card"><div class="hero"><img src="photo.jpg" alt="">'
      + '<div><div style="font-weight:700">أ. حسين أيمن محمد</div>'
      + '<div class="muted small">أخصائي نفسي إكلينيكي</div>'
      + '<div class="tiny" style="margin-top:2px">مدير مركز الكلمة للصحة النفسية والإرشاد النفسي والأسري</div></div></div>'
      + '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:12px" onclick="App.go(\'about\')">عن التطبيق والإعداد</button></div>';

    h += '<div style="height:64px"></div>';
    h += '<button class="help-fab" onclick="App.go(\'emergency\')"><svg viewBox="0 0 24 24"><path d="M12 8v5m0 3.5v.5"/><circle cx="12" cy="12" r="9"/></svg>أحتاج مساعدة الآن</button>';
    return h;
  }
};


function medNotice(){
  var s = E.S;
  var meds = E.arr(s.meds);
  if (!meds.length) return '';
  var t = E.today(), taken = E.arr(s.medTaken[t]);
  var pending = meds.filter(function(m){ return m.active !== false && taken.indexOf(m.id) < 0; });
  if (!pending.length) return '';
  var now = new Date();
  var hhmm = (now.getHours() < 10 ? '0' : '') + now.getHours() + ':' + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
  var due = pending.filter(function(m){
    return E.arr(m.times).some(function(x){ return x && x <= hhmm; });
  });
  if (!due.length) return '';
  var names = due.map(function(m){ return esc(m.name); }).join(' · ');
  var times = due.map(function(m){ return esc(E.arr(m.times).join(' · ')); }).join(' — ');
  return '<div class="card" style="border-color:var(--teal)">'
    + '<div class="row between"><div class="grow">'
    + '<div class="tiny">تذكير الدواء</div>'
    + '<div style="font-weight:700;margin-top:2px">'+names+'</div>'
    + '<div class="muted small">المواعيد: '+times+'</div>'
    + '</div></div>'
    + '<button class="btn btn-primary btn-block btn-sm" style="margin-top:10px" onclick="App.medTakenNow()">أخدته الآن</button>'
    + '<div class="tiny" style="margin-top:6px">لو أخدته قبل كده، علّمه من سجل اليوم. تذكير الدواء على الجهاز متاح في نسخة أندرويد.</div>'
    + '</div>';
}

/* ================= المزاج ================= */
var moodRange = 30;
SC.mood = {
  title:'المزاج والمتابعة',
  render:function(){
    var s = st(), m = E.moodByDate(), t = E.today(), tm = m[t];
    var h = E.demoBanner();
    if (!tm){
      h += '<div class="card teal"><h3 style="margin-bottom:4px;color:#fff">لم تسجّل اليوم بعد</h3>'
        + '<p style="color:#D8F0EC;font-size:.92em;margin-bottom:12px">دقيقة واحدة تكفي: مزاج، طاقة، نوم.</p>'
        + '<button class="btn btn-block" style="background:#fff;color:#1F7A6C" onclick="App.go(\'moodLog\',{date:\''+t+'\'})">سجّل الآن</button></div>';
    } else {
      h += '<div class="card"><div class="row between"><div class="grow"><div class="tiny">اليوم</div>'
        + '<div style="font-weight:700;font-size:1.15em;color:'+E.MOOD_COL[Math.round(tm.mood)]+'">'+esc(E.moodLabel(tm.mood))+'</div></div>'
        + '<button class="btn btn-sm btn-primary" onclick="App.go(\'moodLog\',{date:\''+t+'\'})">تعديل</button></div>'
        + '<div class="grid3" style="margin-top:12px">'
        + '<div class="stat"><div class="v">'+tm.energy+'/5</div><div class="k">الطاقة</div></div>'
        + '<div class="stat"><div class="v">'+tm.anxiety+'/5</div><div class="k">القلق</div></div>'
        + '<div class="stat"><div class="v">'+(tm.sleep||'—')+'</div><div class="k">ساعات النوم</div></div>'
        + '</div></div>';
    }

    h += '<div class="card"><div class="row between" style="margin-bottom:8px"><h3 style="margin:0">المزاج</h3>'
      + '<div class="chips">'
      + [7,30,90].map(function(n){ return '<button class="chip'+(moodRange===n?' on':'')+'" style="min-height:34px;padding:4px 12px" onclick="App.setRange('+n+')">'+n+' يوم</button>'; }).join('')
      + '</div></div>'
      + '<div class="chart-wrap"><canvas id="cMood"></canvas></div>'
      + '<div class="tiny center" style="margin-top:6px">١ = منخفض جدًا · ٤ = متوازن · ٧ = مرتفع جدًا</div></div>';

    h += '<div class="card"><h3 style="margin-bottom:8px">النوم</h3><div class="chart-wrap"><canvas id="cSleep"></canvas></div></div>';
    h += '<div class="card"><h3 style="margin-bottom:8px">الطاقة والقلق</h3><div class="chart-wrap"><canvas id="cEnergy"></canvas></div>'
      + '<div class="tiny center" style="margin-top:6px">الطاقة باللون الأخضر · القلق باللون البرتقالي (١-٥)</div></div>';

    var r = E.computeReport(7), fl = E.reportFlags(r);
    h += '<div class="section-title">تقرير الأسبوع</div><div class="card">'
      + '<div class="grid3" style="margin-bottom:10px">'
      + '<div class="stat"><div class="v">'+E.num(r.avgMood,1)+'</div><div class="k">متوسط المزاج</div></div>'
      + '<div class="stat"><div class="v">'+E.num(r.avgSleep,1)+'</div><div class="k">متوسط النوم</div></div>'
      + '<div class="stat"><div class="v">'+(r.adherence===null?'—':r.adherence+'٪')+'</div><div class="k">الالتزام بالدواء</div></div>'
      + '</div>';
    fl.forEach(function(f){
      h += '<div class="callout'+(f.k==='warn'?' warn':'')+'" style="font-size:.9em">'+esc(f.t)+'</div>';
    });
    h += '<button class="btn btn-ghost btn-block btn-sm" onclick="App.go(\'reports\')">التقرير الكامل والتاريخ</button></div>';

    h += '<div class="card"><button class="btn btn-primary btn-block" onclick="App.go(\'moodLog\',{date:\''+t+'\'})">تسجيل / تعديل مزاج اليوم</button></div>';
    return h;
  },
  mount:function(){
    var days = E.rangeDays(moodRange), m = E.moodByDate();
    var anyData = days.some(function(d){ return !!m[d]; });
    if (!anyData){
      var cv0 = $('cMood');
      if (cv0 && cv0.parentNode && cv0.parentNode.parentNode){
        var note = document.createElement('div');
        note.className = 'callout';
        note.style.fontSize = '.88em';
        note.textContent = 'لا توجد تسجيلات في هذه الفترة بعد. ابدأ بتسجيل مزاج اليوم، والرسم هيتكوّن من بياناتك أنت.';
        cv0.parentNode.parentNode.appendChild(note);
      }
    }
    var pts = days.map(function(d){ return { label:E.fmtDShort(d), v: m[d] ? +m[d].mood : null }; });
    var cv = $('cMood'); if (cv) E.chartLine(cv, pts, {min:1,max:7,height:180,color:E.cssVar('--teal')});
    var sp = days.map(function(d){ return { label:E.fmtDShort(d), v: m[d] && m[d].sleep!=='' && m[d].sleep!==null ? +m[d].sleep : null }; });
    var cv2 = $('cSleep'); if (cv2) E.chartLine(cv2, sp, {min:0,max:12,height:150,bars:true,color:E.cssVar('--navy-2')});
    var ep = days.map(function(d){ return { label:E.fmtDShort(d), v: m[d] ? +m[d].energy : null }; });
    var cv3 = $('cEnergy'); if (cv3) E.chartLine(cv3, ep, {min:1,max:5,height:140,color:E.cssVar('--teal')});
    var ap = days.map(function(d){ return { label:E.fmtDShort(d), v: m[d] ? +m[d].anxiety : null }; });
    var cv4 = $('cEnergy');
    if (cv4){
      /* second series drawn by overlay: simple approach — redraw anxiety as separate thin line */
      var g = cv4.getContext('2d'); var dpr = window.devicePixelRatio||1;
      var w = cv4.parentNode.clientWidth, hh = 140;
      var padL=26,padR=10,padT=12,padB=26, iw=w-padL-padR, ih=hh-padT-padB;
      g.strokeStyle = E.cssVar('--orange'); g.lineWidth = 2; g.beginPath(); var started=false;
      ap.forEach(function(p,idx){
        if (p.v===null){ started=false; return; }
        var x = pts.length<=1? padL+iw/2 : padL + iw*idx/(ap.length-1);
        var y = padT + ih*(1-(p.v-1)/4);
        if(!started){ g.moveTo(x,y); started=true; } else g.lineTo(x,y);
      });
      g.stroke();
    }
  }
};
SC.mood.mount = SC.mood.mount;

/* ================= تسجيل المزاج ================= */
SC.moodLog = {
  title:'تسجيل اليوم',
  render:function(p){
    var d = p.date || E.today(), m = E.moodByDate()[d] || {};
    var s = st();
    var h = '<div class="card"><div class="tiny">'+esc(E.fmtD(d))+'</div><h3 style="margin-top:2px">كيف كان يومك؟</h3></div>';
    h += '<div class="card">'
      + '<label class="field"><span class="lbl">المزاج العام</span>'
      + '<div class="range-wrap"><input id="fMood" type="range" min="1" max="7" step="1" value="'+(m.mood||4)+'" oninput="App.upd(\'fMood\',\'moodVal\',\'mood\')">'
      + '<span class="range-val" id="moodVal">'+E.moodLabel(m.mood||4)+'</span></div></label>'
      + '<label class="field"><span class="lbl">الطاقة والنشاط</span>'
      + '<div class="range-wrap"><input id="fEnergy" type="range" min="1" max="5" step="1" value="'+(m.energy||3)+'" oninput="App.upd(\'fEnergy\',\'energyVal\')">'
      + '<span class="range-val" id="energyVal">'+(m.energy||3)+'</span></div></label>'
      + '<label class="field"><span class="lbl">القلق والتوتر</span>'
      + '<div class="range-wrap"><input id="fAnx" type="range" min="1" max="5" step="1" value="'+(m.anxiety||3)+'" oninput="App.upd(\'fAnx\',\'anxVal\')">'
      + '<span class="range-val" id="anxVal">'+(m.anxiety||3)+'</span></div></label>'
      + '<label class="field"><span class="lbl">الانفعال / سرعة الغضب</span>'
      + '<div class="range-wrap"><input id="fIrr" type="range" min="1" max="5" step="1" value="'+(m.irritability||3)+'" oninput="App.upd(\'fIrr\',\'irrVal\')">'
      + '<span class="range-val" id="irrVal">'+(m.irritability||3)+'</span></div></label>'
      + '<label class="field"><span class="lbl">ساعات النوم الليلة الماضية</span>'
      + '<input id="fSleep" type="number" inputmode="decimal" min="0" max="20" step="0.5" value="'+(m.sleep!==undefined?m.sleep:'')+'" placeholder="مثال: 7"></label>'
      + '</div>';

    if (E.arr(s.meds).length){
      h += '<div class="card"><h3 style="margin-bottom:6px">الدواء</h3>';
      var taken = E.arr(s.medTaken[d]);
      E.arr(s.meds).forEach(function(md){
        h += '<label class="check"><input type="checkbox" class="medChk" value="'+esc(md.id)+'"'+(taken.indexOf(md.id)>=0?' checked':'')+'>'
          + '<span>'+esc(md.name)+(md.dose?' — '+esc(md.dose):'')+'</span></label>';
      });
      h += '<button class="btn btn-ghost btn-sm" style="margin-top:10px" onclick="App.go(\'medSchedule\')">إدارة الأدوية</button></div>';
    } else {
      h += '<div class="card plain"><div class="muted small">لتسجيل الالتزام بالدواء، أضف أدويتك أولًا.</div>'
        + '<button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="App.go(\'medSchedule\')">إضافة دواء</button></div>';
    }

    h += '<div class="card"><label class="field" style="margin:0"><span class="lbl">ملاحظات (اختياري)</span>'
      + '<textarea id="fNotes" placeholder="أحداث مؤثرة، أعراض، تغيّر في الروتين...">'+esc(m.notes||'')+'</textarea></label></div>';
    h += '<button class="btn btn-primary btn-block" onclick="App.saveMood(\''+d+'\')">حفظ</button>';
    return h;
  }
};

/* ================= التاريخ ================= */
SC.moodHistory = {
  title:'سجل المتابعة',
  render:function(){
    var list = E.arr(E.S.moods).slice().sort(function(a,b){ return a.date < b.date ? 1 : -1; });
    if (!list.length) return '<div class="card center"><p class="muted">لا توجد تسجيلات بعد.</p><button class="btn btn-primary" onclick="App.go(\'moodLog\')">سجّل اليوم</button></div>';
    var h = '<div class="card">';
    list.slice(0,120).forEach(function(x){
      h += '<div class="item"><div class="day-pill" style="background:'+E.MOOD_COL[Math.round(x.mood)]+'22;color:'+E.MOOD_COL[Math.round(x.mood)]+'">'+parseD2(x.date)+'</div>'
        + '<div class="item-body"><div class="item-title">'+esc(E.moodLabel(x.mood))+' <span class="tiny">· '+esc(E.fmtDShort(x.date))+'</span></div>'
        + '<div class="item-sub">طاقة '+x.energy+' · قلق '+x.anxiety+' · نوم '+(x.sleep||'—')+' س'+(x.notes?' · '+esc(String(x.notes).slice(0,50)):'')+'</div></div>'
        + '<button class="icon-btn" onclick="App.delMood(\''+x.date+'\')"><svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg></button></div>';
    });
    h += '</div>';
    return h;
  }
};
function parseD2(s){ return String(s).slice(8,10); }

/* ================= التقارير ================= */
var repN = 7;
SC.reports = {
  title:'التقارير',
  render:function(){
    var r = E.computeReport(repN), fl = E.reportFlags(r);
    var h = E.demoBanner();
    h += '<div class="chips" style="margin-bottom:12px">'
      + '<button class="chip'+(repN===7?' on':'')+'" onclick="App.setRep(7)">أسبوعي</button>'
      + '<button class="chip'+(repN===30?' on':'')+'" onclick="App.setRep(30)">شهري</button>'
      + '<button class="chip'+(repN===90?' on':'')+'" onclick="App.setRep(90)">٣ أشهر</button></div>';
    h += '<div class="card"><h3>ملخص '+(repN===7?'الأسبوع':repN===30?'الشهر':'الثلاثة أشهر')+'</h3>'
      + '<div class="grid2" style="margin-top:8px">'
      + '<div class="stat"><div class="v">'+r.logged+'</div><div class="k">أيام مسجّلة</div></div>'
      + '<div class="stat"><div class="v">'+E.num(r.avgMood,1)+'</div><div class="k">متوسط المزاج (١-٧)</div></div>'
      + '<div class="stat"><div class="v">'+E.num(r.avgSleep,1)+'</div><div class="k">متوسط النوم (ساعة)</div></div>'
      + '<div class="stat"><div class="v">'+(r.adherence===null?'—':r.adherence+'٪')+'</div><div class="k">الالتزام بالدواء</div></div>'
      + '<div class="stat"><div class="v">'+r.highN+'</div><div class="k">أيام مزاج مرتفع</div></div>'
      + '<div class="stat"><div class="v">'+r.lowN+'</div><div class="k">أيام مزاج منخفض</div></div>'
      + '</div></div>';

    h += '<div class="card"><h3 style="margin-bottom:10px">إشارات للمتابعة</h3>';
    fl.forEach(function(f){
      h += '<div class="callout'+(f.k==='warn'?' warn':'')+'" style="font-size:.92em">'+esc(f.t)+'</div>';
    });
    h += '<p class="tiny" style="margin-top:10px">هذه قراءة إحصائية لبياناتك المسجّلة، وليست تشخيصًا. اعرضها على طبيبك في الموعد القادم.</p></div>';

    /* distribution */
    var counts = {1:0,2:0,3:0,4:0,5:0,6:0,7:0};
    r.rows.forEach(function(x){ counts[Math.round(x.mood)]++; });
    h += '<div class="card"><h3 style="margin-bottom:10px">توزيع المزاج</h3>';
    for (var i=1;i<=7;i++){
      var pct = r.rows.length ? Math.round(counts[i]/r.rows.length*100) : 0;
      h += '<div style="margin-bottom:8px"><div class="row between" style="font-size:.84em"><span>'+esc(E.moodLabel(i))+'</span><span class="tiny">'+counts[i]+' يوم</span></div>'
        + '<div class="bar"><i style="width:'+pct+'%;background:'+E.MOOD_COL[i]+'"></i></div></div>';
    }
    h += '</div>';

    h += '<div class="card"><button class="btn btn-ghost btn-block" onclick="App.go(\'moodHistory\')">عرض كل التسجيلات</button></div>';
    h += '<div class="callout"><b>للطبيب</b>خذ هذا الملخص معك، أو استخدم نسخة احتياطية من قسم الخصوصية لمشاركة بياناتك مع من تثق به.</div>';
    return h;
  }
};

/* ================= المكتبة ================= */
var libQ = '';
SC.library = {
  title:'المكتبة النفسية',
  render:function(){
    var h = '<div class="card tight"><input id="libSearch" type="text" placeholder="ابحث في المكتبة..." value="'+esc(libQ)+'" oninput="App.searchLib(this.value)"></div>';
    var list = window.LIBRARY.filter(function(a){
      if (!libQ) return true;
      var q = libQ.trim();
      return (a.title+' '+a.sub+' '+a.body).indexOf(q) >= 0;
    });
    h += '<div class="section-title">'+list.length+' موضوعًا</div>';
    if (!list.length) h += '<div class="card center muted">لا نتائج. جرّب كلمة أخرى.</div>';
    list.forEach(function(a){
      h += '<div class="card" style="padding:0"><button class="item" style="padding:14px" onclick="App.go(\'article\',{id:\''+a.id+'\'})">'
        + '<div class="item-body"><div class="item-title">'+esc(a.title)+'</div><div class="item-sub">'+esc(a.sub)+' · '+a.mins+' دقائق قراءة</div></div>'
        + '<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button></div>';
    });
    h += '<div class="callout" style="margin-top:14px"><b>تنبيه</b>محتوى المكتبة تثقيفي عام مبني على أدلة علمية، ولا يُغني عن تقييم الطبيب النفسي.</div>';
    return h;
  },
  mount:function(){ var i = $('libSearch'); if (i && libQ) { i.focus(); i.setSelectionRange(libQ.length, libQ.length); } }
};

SC.article = {
  title:function(p){ var a = findArt(p.id); return a ? a.title : 'المكتبة'; },
  tts:true,
  render:function(p){
    var a = findArt(p.id);
    if (!a) return '<div class="card">المقال غير موجود.</div>';
    var h = '<div class="card"><div class="tiny">المكتبة النفسية · '+a.mins+' دقائق</div>'
      + '<h2 style="margin:4px 0 6px">'+esc(a.title)+'</h2>'
      + '<div class="muted small">'+esc(a.sub)+'</div>'
      + '<button class="btn btn-ghost btn-sm" style="margin-top:12px" onclick="App.speakArticle(\''+a.id+'\')">اسمع الموضوع</button></div>';
    h += '<div class="article card">'+a.body+'</div>';
    return h;
  }
};
function findArt(id){ return window.LIBRARY.filter(function(x){ return x.id===id; })[0]; }

/* ================= المزيد ================= */
SC.more = {
  title:'المزيد',
  render:function(){
    var s = st();
    var items = [
      ['safety','الخطة الأمنية','علامات الخطر، أرقام الطوارئ، وخطتك الشخصية','M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7z'],
      ['assessments','التقييم والمتابعة','مقاييس تثقيفية لمتابعة الحالة','M4 4h16v16H4zM8 9h8M8 13h8M8 17h5'],
      ['meds','التثقيف الدوائي','مجموعات الأدوية وجدول الالتزام','M10 3h4v3h-4zM7 6h10v15H7zM9 13h6'],
      ['audio','المكتبة الصوتية','تمارين مسموعة تعمل بدون إنترنت','M4 10v4h3l4 4V6L7 10z'],
      ['stability','خطة الاستقرار','الروتين، النوم، المواعيد، علامات الإنذار','M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'],
      ['cbt','برنامج CBT','الأفكار والتشوهات وإعادة البناء','M4 5h16v11H8l-4 3z'],
      ['dbt','مهارات DBT','تنظيم الانفعال وتحمّل الضيق','M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'],
      ['privacy','الخصوصية والنسخ الاحتياطي','بياناتك على جهازك فقط','M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7z'],
      ['settings','الإعدادات','المظهر، حجم الخط، قفل التطبيق','M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 12h2M18 12h2M12 4v2M12 18v2'],
      ['about','عن التطبيق والإعداد','التعريف بالإعداد وبيانات التواصل','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8h.01M11 12h1v5h1']
    ];
    var h = '<div class="card navy"><div class="row"><img src="logo-mark.png" style="width:52px;height:52px;border-radius:12px;background:#fff;padding:3px">'
      + '<div><div style="font-weight:700;color:#fff">اتزان</div><div class="tiny" style="color:#B9C9DA">الدعم النفسي والاضطراب الوجداني ثنائي القطب</div></div></div></div>';
    h += '<div class="card" style="padding:4px 16px">';
    items.forEach(function(x){
      h += '<button class="item" onclick="App.go(\''+x[0]+'\')">'
        + '<div class="t-ico" style="width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:var(--surface-2);color:var(--teal);flex:0 0 auto">'
        + '<svg viewBox="0 0 24 24" style="width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><path d="'+x[3]+'"/></svg></div>'
        + '<div class="item-body"><div class="item-title">'+x[1]+'</div><div class="item-sub">'+x[2]+'</div></div>'
        + '<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>';
    });
    h += '</div>';
    h += '<p class="tiny center" style="margin-top:14px">الإصدار 1.0 · يعمل بدون إنترنت · لا يجمع أي بيانات</p>';
    return h;
  }
};

/* ================= App API ================= */
window.App = window.App || {};
var A = window.App;
A.go = function(n,p){ E.go(n,p); };
A.tab = function(n){ E.tab(n); };
A.back = function(){ return E.back(); };
A.toggleDaily = function(k){
  var d = E.today(); var s = E.S;
  s.daily[d] = s.daily[d] || {};
  s.daily[d][k] = !s.daily[d][k];
  E.save(); E.paint();
};
A.upd = function(inputId, labelId, kind){
  var v = +$(inputId).value;
  $(labelId).textContent = kind==='mood' ? E.moodLabel(v) : v;
};
A.setRange = function(n){ moodRange = n; E.paint(); };
A.setRep = function(n){ repN = n; E.paint(); };
A.searchLib = function(v){ libQ = v; var i = document.activeElement; E.paint(); };
A.speakArticle = function(id){
  var a = findArt(id);
  if (!a) return;
  var txt = a.title + '. ' + a.sub + '. ' + a.body.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
  E.speak(txt);
};
A.saveMood = function(date){
  var s = E.S, m = E.moodByDate()[date] || { date:date };
  var meds = [];
  document.querySelectorAll('.medChk').forEach(function(c){ if (c.checked) meds.push(c.value); });
  var sl = $('fSleep').value;
  var rec = {
    id: m.id || E.uid(), date: date, ts: Date.now(),
    mood: +$('fMood').value, energy: +$('fEnergy').value, anxiety: +$('fAnx').value,
    irritability: +$('fIrr').value,
    sleep: sl === '' ? null : +sl,
    notes: $('fNotes').value.trim()
  };
  var idx = -1;
  s.moods.forEach(function(x,i){ if (x.date === date) idx = i; });
  if (idx >= 0) s.moods[idx] = rec; else s.moods.push(rec);
  s.medTaken[date] = meds;
  E.saveNow();
  E.toast('تم الحفظ');
  E.back();
};
A.delMood = function(date){
  E.modal('<h3>حذف تسجيل '+esc(E.fmtD(date))+'؟</h3><p class="muted small">لا يمكن التراجع.</p>'
    + '<div class="btn-row"><button class="btn btn-ghost" onclick="App.closeModal()">إلغاء</button>'
    + '<button class="btn btn-danger" onclick="App.doDelMood(\''+date+'\')">حذف</button></div>');
};
A.doDelMood = function(date){
  var s = E.S;
  s.moods = s.moods.filter(function(x){ return x.date !== date; });
  delete s.medTaken[date];
  E.saveNow(); E.closeModal(); E.paint(); E.toast('تم الحذف');
};
A.medTakenNow = function(){
  var s = E.S, t = E.today();
  s.medTaken[t] = s.medTaken[t] || [];
  E.arr(s.meds).forEach(function(m){
    if (m.active !== false && s.medTaken[t].indexOf(m.id) < 0) s.medTaken[t].push(m.id);
  });
  E.saveNow(); E.paint(); E.toast('تم تسجيل الدواء');
};
A.closeModal = function(){ E.closeModal(); };
})();
