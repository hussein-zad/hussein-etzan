/* ===== اتزان — شاشات: خطة الاستقرار والأدوية ===== */
(function(){
'use strict';
var E = window.EZ, $ = E.$, esc = E.esc, SC = E.SCREENS;
var A = window.App = window.App || {};
function st(){ return E.S; }
function sb(){ return st().stability; }

/* ================= خطة الاستقرار ================= */
SC.stability = {
  title:'خطة الاستقرار',
  render:function(){
    var s = sb(), c = (st().daily[E.today()]||{});
    var h = '<div class="card teal"><h3 style="color:#fff;margin-bottom:4px">الاستقرار يُبنى بالروتين</h3>'
      + '<p style="color:#D8F0EC;font-size:.92em;margin-bottom:0">النوم المنتظم والدواء في موعدهما هما أقوى عامل وقائي معروف في هذا الاضطراب.</p></div>';
    h += '<div class="card"><div class="row between"><h3 style="margin:0">نافذة النوم</h3>'
      + '<button class="btn btn-sm btn-ghost" onclick="App.go(\'sleepPlan\')">تعديل</button></div>'
      + '<div class="grid3" style="margin-top:12px">'
      + '<div class="stat"><div class="v" style="direction:ltr">'+esc(s.wake||'07:00')+'</div><div class="k">الاستيقاظ</div></div>'
      + '<div class="stat"><div class="v" style="direction:ltr">'+esc(s.bed||'23:00')+'</div><div class="k">النوم</div></div>'
      + '<div class="stat"><div class="v">'+esc(s.sleepTarget||8)+'</div><div class="k">ساعات مستهدفة</div></div>'
      + '</div></div>';
    h += '<div class="card"><h3 style="margin-bottom:10px">الوجبات اليوم</h3>';
    var meals = [['b','فطار'],['l','غدا'],['d','عشا']];
    h += '<div class="chips">';
    meals.forEach(function(m){
      var on = c.meals && c.meals[m[0]];
      h += '<button class="chip'+(on?' on':'')+'" onclick="App.toggleMeal(\''+m[0]+'\')">'+m[1]+'</button>';
    });
    h += '</div></div>';
    var items = [
      ['appointments','المواعيد العلاجية','متابعة الطبيب والجلسات', E.arr(s.appointments).length+' موعد'],
      ['warningSigns','علامات الإنذار المبكر','ما يظهر عليّ قبل النوبة', E.arr(s.warningSigns).length+' علامة'],
      ['relapsePlan','خطة منع الانتكاس','ماذا أفعل عند أول علامة', ''],
      ['exercise','النشاط البدني','سجل الحركة اليومية', E.arr(s.exercise).length+' يوم'],
      ['sleepPlan','تنظيم النوم','مواعيد وإرشادات عملية', '']
    ];
    h += '<div class="card" style="padding:4px 16px">';
    items.forEach(function(x){
      h += '<button class="item" onclick="App.go(\''+x[0]+'\')"><div class="item-body">'
        + '<div class="item-title">'+x[1]+'</div><div class="item-sub">'+x[2]+'</div></div>'
        + (x[3]?'<span class="badge">'+x[3]+'</span>':'')
        + '<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>';
    });
    h += '</div>';
    return h;
  }
};

SC.sleepPlan = {
  title:'تنظيم النوم',
  render:function(){
    var s = sb();
    return '<div class="card"><h3 style="margin-bottom:4px">مواعيدك الثابتة</h3>'
      + '<p class="muted small" style="margin-bottom:12px">اختر مواعيد يمكنك الالتزام بها في أيام العمل والإجازة.</p>'
      + '<label class="field"><span class="lbl">موعد الاستيقاظ</span><input id="slWake" type="time" value="'+esc(s.wake||'07:00')+'"></label>'
      + '<label class="field"><span class="lbl">موعد النوم</span><input id="slBed" type="time" value="'+esc(s.bed||'23:00')+'"></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">عدد الساعات المستهدف</span><input id="slTarget" type="number" min="4" max="12" step="0.5" value="'+esc(s.sleepTarget||8)+'"></label>'
      + '</div><button class="btn btn-primary btn-block" onclick="App.saveSleepPlan()">حفظ</button>'
      + '<div class="card"><h3>إرشادات عملية</h3><ul>'
      + '<li>موعد الاستيقاظ أهم من موعد النوم: ثبّته حتى في الإجازة.</li>'
      + '<li>ضوء صباحي طبيعي ١٠ دقائق بعد الاستيقاظ.</li>'
      + '<li>لا كافيين بعد الظهر.</li>'
      + '<li>شاشات أقل ساعة قبل النوم، وإضاءة خفيفة.</li>'
      + '<li>إن لم تنم في ٢٠ دقيقة، اخرج من السرير واجلس بهدوء حتى تشعر بالنعاس.</li>'
      + '<li>لا تعوّض سهرة طويلة بنوم طويل في النهار؛ قيلولة قصيرة فقط (٢٠ دقيقة).</li>'
      + '</ul></div>'
      + '<div class="callout warn"><b>مهم</b>قلة النوم من أقوى محفزات نوبة الهوس. أي تغيّر في نومك لثلاث ليالٍ يستحق الانتباه والتسجيل.</div>';
  }
};

SC.appointments = {
  title:'المواعيد',
  render:function(){
    var list = E.arr(sb().appointments).slice().sort(function(a,b){ return a.date < b.date ? -1 : 1; });
    var h = '<div class="card"><h3 style="margin-bottom:4px">موعد جديد</h3>'
      + '<label class="field"><span class="lbl">نوع الموعد</span><input id="apTitle" type="text" placeholder="متابعة طبيب / جلسة علاج نفسي"></label>'
      + '<label class="field"><span class="lbl">التاريخ</span><input id="apDate" type="date" value="'+E.today()+'"></label>'
      + '<label class="field"><span class="lbl">الوقت</span><input id="apTime" type="time" value="10:00"></label>'
      + '<label class="field"><span class="lbl">مع من</span><input id="apWho" type="text" placeholder="اسم الطبيب أو المعالج"></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">ملاحظات</span><input id="apNotes" type="text" placeholder="ما تريد مناقشته"></label>'
      + '</div><button class="btn btn-primary btn-block" onclick="App.saveAppt()">إضافة الموعد</button>';
    if (list.length){
      h += '<div class="section-title">المواعيد</div>';
      list.forEach(function(x){
        var past = x.date < E.today();
        h += '<div class="card tight"><div class="row between"><div class="grow">'
          + '<div style="font-weight:600">'+esc(x.title||'موعد')+'</div>'
          + '<div class="tiny">'+esc(E.fmtD(x.date))+' · '+esc(x.time||'')+(x.who?' · '+esc(x.who):'')+(past?' · مضى':'')+'</div>'
          + (x.notes?'<div class="small muted" style="margin-top:3px">'+esc(x.notes)+'</div>':'')
          + '</div><button class="icon-btn" onclick="App.delAppt(\''+x.id+'\')"><svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg></button></div></div>';
      });
    }
    return h;
  }
};

SC.warningSigns = {
  title:'علامات الإنذار',
  render:function(){
    var sel = E.arr(sb().warningSigns);
    var h = '<div class="card"><h3 style="margin-bottom:4px">علاماتي الشخصية</h3>'
      + '<p class="muted small" style="margin-bottom:12px">اختر ما يظهر عليك فعلًا قبل النوبة، وأضف ما هو خاص بك. شاركها مع شخص تثق به.</p>'
      + '<div class="chips">';
    window.SAFETY_HINTS.warningSigns.forEach(function(w){
      h += '<button class="chip'+(sel.indexOf(w)>=0?' on':'')+'" onclick="App.toggleSign(this,\''+esc(w).replace(/'/g,'')+'\')">'+esc(w)+'</button>';
    });
    sel.filter(function(x){ return window.SAFETY_HINTS.warningSigns.indexOf(x) < 0; }).forEach(function(w){
      h += '<button class="chip on" onclick="App.toggleSign(this,\''+esc(w).replace(/'/g,'')+'\')">'+esc(w)+'</button>';
    });
    h += '</div><div class="row" style="gap:8px;margin-top:14px"><input id="wsNew" type="text" placeholder="علامة خاصة بي..." style="flex:1">'
      + '<button class="btn btn-primary btn-sm" onclick="App.addSign()">إضافة</button></div></div>';
    h += '<div class="card"><h3>ماذا أفعل عند ظهورها؟</h3><ol style="padding-inline-start:1.1em">'
      + '<li>سجّلها في متتبع المزاج مع النوم.</li><li>ثبّت النوم والدواء فورًا.</li>'
      + '<li>أجّل القرارات الكبيرة أسبوعًا.</li><li>أخبر شخصًا موثوقًا اليوم.</li>'
      + '<li>تواصل مع طبيبك.</li></ol></div>';
    return h;
  }
};

SC.relapsePlan = {
  title:'خطة منع الانتكاس',
  render:function(){
    var r = sb().relapse || {};
    return '<div class="card"><h3 style="margin-bottom:4px">خطة مكتوبة بيدك</h3>'
      + '<p class="muted small" style="margin-bottom:12px">اكتبها في وقت الاستقرار، لأنها ما ستحتاجه وقت الضيق.</p>'
      + '<label class="field"><span class="lbl">أهم محفزاتي</span><textarea id="rTrig" placeholder="ما الذي يسبق نوباتي عادة؟">'+esc(r.triggers||'')+'</textarea></label>'
      + '<label class="field"><span class="lbl">علاماتي المبكرة</span><textarea id="rEarly" placeholder="كيف أعرف أنني بدأت أخرج عن اتزاني؟">'+esc(r.early||'')+'</textarea></label>'
      + '<label class="field"><span class="lbl">خطواتي الفورية</span><textarea id="rPlan" placeholder="ماذا أفعل أول ٢٤ ساعة؟">'+esc(r.plan||'')+'</textarea></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">من أتصل به</span><textarea id="rSup" placeholder="أسماء وأرقام">'+esc(r.support||'')+'</textarea></label>'
      + '</div><button class="btn btn-primary btn-block" onclick="App.saveRelapse()">حفظ الخطة</button>';
  }
};

SC.exercise = {
  title:'النشاط البدني',
  render:function(){
    var list = E.arr(sb().exercise).slice().reverse();
    var week = E.rangeDays(7);
    var weekMin = list.filter(function(x){ return week.indexOf(x.date)>=0; }).reduce(function(a,b){ return a + (+b.mins||0); }, 0);
    var h = '<div class="card"><div class="row between"><div><div class="tiny">هذا الأسبوع</div>'
      + '<div style="font-size:1.6em;font-weight:700;color:var(--teal)">'+weekMin+' دقيقة</div></div>'
      + '<div class="badge'+(weekMin>=90?' ok':'')+'">الهدف ٩٠+</div></div></div>';
    h += '<div class="card"><h3 style="margin-bottom:10px">سجّل حركة</h3>'
      + '<div class="row" style="gap:8px"><input id="exType" type="text" placeholder="مشي / تمارين منزلية" style="flex:2">'
      + '<input id="exMins" type="number" inputmode="numeric" placeholder="دقائق" style="flex:1;max-width:90px"></div>'
      + '<button class="btn btn-primary btn-block" style="margin-top:10px" onclick="App.saveExercise()">إضافة</button></div>';
    if (list.length){
      h += '<div class="section-title">آخر الأيام</div><div class="card">';
      list.slice(0,20).forEach(function(x){
        h += '<div class="item"><div class="item-body"><div class="item-title">'+esc(x.type||'حركة')+'</div>'
          + '<div class="item-sub">'+esc(E.fmtD(x.date))+' · '+x.mins+' دقيقة</div></div></div>';
      });
      h += '</div>';
    }
    h += '<div class="callout">المشي ١٠-٢٠ دقيقة يوميًا يحسّن المزاج والنوم. ابدأ أصغر مما تظن أنك تستطيع.</div>';
    return h;
  }
};

/* ================= الأدوية ================= */
SC.meds = {
  title:'التثقيف الدوائي',
  render:function(){
    var h = '<div class="card"><h3 style="margin-bottom:4px">معلومات تثقيفية</h3>'
      + '<p class="muted small" style="margin-bottom:0">هذه معلومات عامة عن مجموعات الأدوية، وليست وصفة ولا جرعة. أي تعديل يحتاج طبيبك.</p></div>';
    h += '<div class="card" style="padding:4px 16px">'
      + '<button class="item" onclick="App.go(\'medSchedule\')"><div class="item-body"><div class="item-title">أدويتي وجدول الالتزام</div>'
      + '<div class="item-sub">'+(E.arr(st().meds).length?E.arr(st().meds).length+' دواء مسجّل':'لم تُضف أدوية بعد')+'</div></div>'
      + '<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button></div>';
    window.MEDS_INFO.forEach(function(m){
      h += '<button class="card" style="width:100%;text-align:start;display:block" onclick="App.go(\'medInfo\',{id:\''+m.id+'\'})">'
        + '<div class="row between"><div><div style="font-weight:700">'+esc(m.ar)+'</div>'
        + '<div class="tiny mono">'+esc(m.en)+'</div></div><span class="badge">'+esc(m.group)+'</span></div></button>';
    });
    h += '<div class="callout danger"><b>تنبيه</b>لا توقف أي دواء نفسي فجأة ولا تغيّر الجرعة من تلقاء نفسك. الإيقاف المفاجئ لمثبّتات المزاج قد يسبب انتكاسة سريعة.</div>';
    return h;
  }
};
SC.medInfo = {
  title:function(p){ var m = window.MEDS_INFO.filter(function(x){ return x.id===p.id; })[0]; return m?m.ar:'دواء'; },
  tts:true,
  render:function(p){
    var m = window.MEDS_INFO.filter(function(x){ return x.id===p.id; })[0];
    if (!m) return '<div class="card">غير موجود.</div>';
    var h = '<div class="card"><div class="badge">'+esc(m.group)+'</div>'
      + '<h2 style="margin:8px 0 2px">'+esc(m.ar)+'</h2><div class="tiny mono">'+esc(m.en)+'</div></div>';
    h += '<div class="card"><h3>الاستخدام</h3><ul style="padding-inline-start:1.1em">';
    m.uses.forEach(function(u){ h += '<li style="margin-bottom:8px">'+esc(u)+'</li>'; });
    h += '</ul></div>';
    h += '<div class="card"><h3>ما يجب الانتباه إليه</h3><ul style="padding-inline-start:1.1em">';
    m.watch.forEach(function(u){ h += '<li style="margin-bottom:8px">'+esc(u)+'</li>'; });
    h += '</ul></div>';
    if (m.note) h += '<div class="callout warn">'+esc(m.note)+'</div>';
    h += '<div class="callout">هذه معلومات تثقيفية عامة، ولا تشمل جرعات ولا بدائل. اسأل طبيبك أو الصيدلي عن حالتك تحديدًا.</div>';
    return h;
  }
};

SC.medSchedule = {
  title:'أدويتي',
  render:function(){
    var s = st(), meds = E.arr(s.meds);
    var h = '';
    if (meds.length){
      h += '<div class="card"><h3 style="margin-bottom:10px">أدويتي الحالية</h3>';
      meds.forEach(function(m){
        h += '<div class="item" style="align-items:flex-start"><div class="item-body">'
          + '<div class="item-title">'+esc(m.name)+(m.dose?' <span class="tiny">— '+esc(m.dose)+'</span>':'')+'</div>'
          + '<div class="item-sub">'+esc(E.arr(m.times).join(' · '))+'</div>'
          + (m.remind?'<div class="tiny">تذكير مفعّل</div>':'')
          + '</div><button class="icon-btn" onclick="App.delMed(\''+m.id+'\')"><svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg></button></div>';
      });
      h += '</div>';
      var r = E.computeReport(30);
      h += '<div class="card"><h3>الالتزام (٣٠ يومًا)</h3>'
        + '<div class="grid2" style="margin-top:10px">'
        + '<div class="stat"><div class="v">'+(r.adherence===null?'—':r.adherence+'٪')+'</div><div class="k">أيام التزام كامل</div></div>'
        + '<div class="stat"><div class="v">'+r.logged+'</div><div class="k">أيام مسجّلة</div></div>'
        + '</div></div>';
    }
    h += '<div class="card"><h3 style="margin-bottom:10px">إضافة دواء</h3>'
      + '<label class="field"><span class="lbl">اسم الدواء</span><input id="mdName" type="text" placeholder="مثال: ليثيوم"></label>'
      + '<label class="field"><span class="lbl">الجرعة كما وصفها الطبيب</span><input id="mdDose" type="text" placeholder="اكتبها كما هي في الروشتة"></label>'
      + '<label class="field"><span class="lbl">مواعيد التناول</span><input id="mdTimes" type="text" placeholder="08:00, 20:00"></label>'
      + (E.N
          ? '<label class="check"><input id="mdRemind" type="checkbox" checked><span>تذكير يومي على الجهاز</span></label>'
          : '<div class="callout" style="font-size:.86em">تذكير الدواء اليومي متاح في نسخة أندرويد فقط. هنا سجّل الدواء، واضبط منبهًا على هاتفك بنفس المواعيد.</div>')
      + '<button class="btn btn-primary btn-block" style="margin-top:12px" onclick="App.saveMed()">إضافة الدواء</button></div>';
    h += '<div class="callout">هذا سجل شخصي للالتزام، وليس تعليمات دوائية. اتبع روشتة طبيبك حرفيًا.</div>';
    return h;
  }
};

/* ================= App API ================= */
A.saveSleepPlan = function(){
  var s = sb();
  s.wake = $('slWake').value || '07:00';
  s.bed = $('slBed').value || '23:00';
  s.sleepTarget = +$('slTarget').value || 8;
  E.saveNow(); E.toast('تم الحفظ'); E.back();
};
A.toggleMeal = function(k){
  var d = E.today(), s = E.S;
  s.daily[d] = s.daily[d] || {};
  s.daily[d].meals = s.daily[d].meals || {};
  s.daily[d].meals[k] = !s.daily[d].meals[k];
  E.saveNow(); E.paint();
};
A.saveAppt = function(){
  var t = $('apTitle').value.trim() || 'موعد';
  var d = $('apDate').value || E.today();
  sb().appointments.push({ id:E.uid(), title:t, date:d, time:$('apTime').value, who:$('apWho').value.trim(), notes:$('apNotes').value.trim() });
  E.saveNow(); E.paint(); E.toast('تمت الإضافة');
};
A.delAppt = function(id){
  sb().appointments = sb().appointments.filter(function(x){ return x.id!==id; });
  E.saveNow(); E.paint();
};
A.toggleSign = function(el, txt){
  var s = sb(); s.warningSigns = E.arr(s.warningSigns);
  var i = s.warningSigns.indexOf(txt);
  if (i >= 0) s.warningSigns.splice(i,1); else s.warningSigns.push(txt);
  E.saveNow(); E.paint();
};
A.addSign = function(){
  var v = $('wsNew').value.trim(); if (!v) return;
  var s = sb(); s.warningSigns = E.arr(s.warningSigns);
  if (s.warningSigns.indexOf(v) < 0) s.warningSigns.push(v);
  E.saveNow(); E.paint();
};
A.saveRelapse = function(){
  sb().relapse = { triggers:$('rTrig').value, early:$('rEarly').value, plan:$('rPlan').value, support:$('rSup').value };
  E.saveNow(); E.toast('تم حفظ الخطة');
};
A.saveExercise = function(){
  var type = $('exType').value.trim() || 'مشي';
  var mins = +$('exMins').value || 0;
  if (!mins){ E.toast('اكتب عدد الدقائق'); return; }
  sb().exercise.push({ id:E.uid(), date:E.today(), type:type, mins:mins });
  E.saveNow(); E.paint(); E.toast('تم التسجيل');
};
A.saveMed = function(){
  var name = $('mdName').value.trim();
  if (!name){ E.toast('اكتب اسم الدواء'); return; }
  var times = $('mdTimes').value.split(',').map(function(x){ return x.trim(); }).filter(Boolean);
  var remind = $('mdRemind') ? $('mdRemind').checked : false;
  var m = { id:E.uid(), name:name, dose:$('mdDose').value.trim(), times:times.length?times:['08:00'], remind:remind, active:true };
  st().meds.push(m);
  E.saveNow();
  if (remind && times.length){
    times.forEach(function(t){
      try{ if (E.N && E.N.scheduleReminder){ E.N.scheduleReminder(m.id+'_'+t, t, 'وقت الدواء', name); } }catch(e){}
    });
  }
  E.paint(); E.toast('تمت إضافة الدواء');
};
A.delMed = function(id){
  var s = st();
  s.meds = s.meds.filter(function(x){ return x.id!==id; });
  E.saveNow(); E.paint();
};
})();
