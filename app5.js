/* ===== اتزان — شاشات: التقييم، الأمان، الخصوصية، الإعدادات، عن التطبيق، التشغيل ===== */
(function(){
'use strict';
var E = window.EZ, $ = E.$, esc = E.esc, SC = E.SCREENS;
var A = window.App = window.App || {};
function st(){ return E.S; }

/* ================= التقييمات ================= */
SC.assessments = {
  title:'التقييم والمتابعة',
  render:function(){
    var h = '<div class="card"><h3 style="margin-bottom:4px">مقاييس للمتابعة</h3>'
      + '<p class="muted small" style="margin-bottom:0">هذه أدوات متابعة تثقيفية تقيس شدة الأعراض بمرور الوقت. ليست تشخيصًا ولا بديلًا عن التقييم الإكلينيكي.</p></div>';
    window.ASSESSMENTS.forEach(function(a){
      var hist = E.arr(st().assessments).filter(function(x){ return x.type===a.id; });
      var last = hist.length ? hist[hist.length-1] : null;
      h += '<button class="card" style="width:100%;text-align:start;display:block" onclick="App.go(\'assessRun\',{id:\''+a.id+'\'})">'
        + '<div class="row between"><div class="grow"><div style="font-weight:700">'+esc(a.title)+'</div>'
        + '<div class="muted small">'+esc(a.sub)+'</div>'
        + '<div class="tiny" style="margin-top:4px">'+esc(a.freq||'')+(last?' · آخر نتيجة '+last.score+' ('+esc(E.fmtDShort(last.date))+')':'')+'</div>'
        + '</div><span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></div></button>';
    });
    h += '<div class="callout warn"><b>مهم</b>لا تستخدم هذه المقاييس لتشخيص نفسك أو لتغيير دوائك. اعرض النتائج على طبيبك كجزء من متابعتك.</div>';
    if (E.arr(st().assessments).length){
      h += '<div class="section-title">آخر النتائج</div><div class="card">';
      E.arr(st().assessments).slice().reverse().slice(0,8).forEach(function(r){
        var a = window.ASSESSMENTS.filter(function(x){ return x.id===r.type; })[0];
        h += '<div class="item"><div class="item-body"><div class="item-title">'+(a?esc(a.title):esc(r.type))+'</div>'
          + '<div class="item-sub">'+esc(E.fmtD(r.date))+' · النتيجة '+r.score+' — '+esc(r.band||'')+'</div></div>'
          + '<button class="btn btn-sm btn-ghost" onclick="App.go(\'assessResult\',{id:\''+r.id+'\'})">عرض</button></div>';
      });
      h += '</div>';
    }
    return h;
  }
};

SC.assessRun = {
  title:function(p){ var a = window.ASSESSMENTS.filter(function(x){ return x.id===p.id; })[0]; return a?a.title:'تقييم'; },
  render:function(p){
    var a = window.ASSESSMENTS.filter(function(x){ return x.id===p.id; })[0];
    if (!a) return '<div class="card">غير موجود.</div>';
    var h = '<div class="card"><h3 style="margin-bottom:4px">'+esc(a.title)+'</h3>'
      + '<p class="muted small" style="margin-bottom:0">'+esc(a.sub)+'</p></div>';
    h += '<div class="card">';
    a.items.forEach(function(q, i){
      h += '<div style="padding:12px 0;border-bottom:1px solid var(--line)">'
        + '<div style="font-weight:600;margin-bottom:8px">'+(i+1)+'. '+esc(q)+'</div>';
      if (a.type === 'yesno'){
        h += '<div class="chips"><button class="chip" data-q="'+i+'" data-v="1" onclick="App.pickOpt(this)">نعم</button>'
          + '<button class="chip on" data-q="'+i+'" data-v="0" onclick="App.pickOpt(this)">لا</button></div>';
      } else {
        h += '<div class="chips">';
        a.options.forEach(function(o, oi){
          h += '<button class="chip'+(oi===0?' on':'')+'" data-q="'+i+'" data-v="'+oi+'" onclick="App.pickOpt(this)">'+esc(o)+'</button>';
        });
        h += '</div>';
      }
      h += '</div>';
    });
    h += '</div>';
    h += '<button class="btn btn-primary btn-block" onclick="App.submitAssess(\''+a.id+'\')">احسب النتيجة</button>';
    if (a.critical !== undefined){
      h += '<div class="callout danger"><b>سؤال عن إيذاء النفس</b>إذا كانت إجابتك عن السؤال الأخير إيجابية، فهذا لا يعني أنك في خطر مؤكد، لكنه يعني أنك تحتاج دعمًا الآن. افتح «الخطة الأمنية» وتواصل مع شخص تثق به أو مع طبيبك، وأقرب قسم طوارئ عند الضرورة.</div>';
    }
    h += '<div class="callout">'+esc(a.note)+'</div>';
    return h;
  }
};

SC.assessResult = {
  title:'نتيجة التقييم',
  render:function(p){
    var r = E.arr(st().assessments).filter(function(x){ return x.id===p.id; })[0];
    if (!r) return '<div class="card">غير موجود.</div>';
    var a = window.ASSESSMENTS.filter(function(x){ return x.id===r.type; })[0];
    var hist = E.arr(st().assessments).filter(function(x){ return x.type===r.type; });
    var h = '<div class="card center"><div class="tiny">'+esc(E.fmtD(r.date))+'</div>'
      + '<div style="font-size:2.6em;font-weight:700;color:var(--teal);line-height:1.2">'+r.score+'</div>'
      + '<div style="font-weight:700">'+esc(r.band||'')+'</div>'
      + '<div class="muted small">'+(a?esc(a.title):'')+'</div></div>';
    h += '<div class="card"><h3>ماذا يعني هذا؟</h3><p>'+esc(r.advice||'')+'</p>'
      + '<p class="tiny">النتيجة وصف لشدتك في الفترة الأخيرة، وليست تشخيصًا ولا حكمًا على حالتك.</p></div>';
    if (hist.length > 1){
      h += '<div class="card"><h3 style="margin-bottom:8px">تطور النتيجة</h3><div class="chart-wrap"><canvas id="cAssess"></canvas></div></div>';
    }
    if (r.criticalHit){
      h += '<div class="callout danger"><b>انتبه</b>اخترت وجود أفكار عن إيذاء النفس. هذه حالة تحتاج دعمًا الآن: أخبر شخصًا تثق به، وتواصل مع طبيبك، أو اتصل بالإسعاف / اذهب لأقرب قسم طوارئ إن كنت في خطر مباشر.</div>';
    }
    h += '<button class="btn btn-ghost btn-block" onclick="App.go(\'safety\')">الخطة الأمنية</button>';
    return h;
  },
  mount:function(p){
    var r = E.arr(st().assessments).filter(function(x){ return x.id===p.id; })[0];
    if (!r) return;
    var hist = E.arr(st().assessments).filter(function(x){ return x.type===r.type; });
    var cv = $('cAssess'); if (!cv) return;
    var maxScore = r.max || 21;
    E.chartLine(cv, hist.map(function(x){ return { label:E.fmtDShort(x.date), v:x.score }; }), {min:0, max:maxScore, height:150});
  }
};

/* ================= الأمان ================= */
SC.safety = {
  title:'الخطة الأمنية',
  render:function(){
    var p = st().safety;
    var h = '<div class="card" style="border-color:var(--orange)"><h3 style="margin-bottom:4px">عند الخطر المباشر</h3>'
      + '<p class="small" style="margin-bottom:12px">إذا كانت لديك أفكار بإيذاء نفسك، أو تشعر أنك في خطر الآن: لا تبقَ وحدك.</p>'
      + '<button class="btn btn-warn btn-block" onclick="App.go(\'emergency\')">افتح شاشة الطوارئ</button></div>';
    h += '<div class="card"><div class="row between"><h3 style="margin:0">خطتي</h3>'
      + '<button class="btn btn-sm btn-ghost" onclick="App.go(\'safetyEdit\')">تعديل</button></div>';
    var rows = [
      ['علامات الخطر عندي', E.arr(p.warningSigns)],
      ['ما يهدّئني', E.arr(p.coping)],
      ['أشخاص أثق بهم', E.arr(p.people).map(function(x){ return x.name + (x.phone ? ' — ' + x.phone : ''); })],
      ['أماكن أذهب إليها', E.arr(p.places)],
      ['مختصون', E.arr(p.professionals).map(function(x){ return x.name + (x.phone ? ' — ' + x.phone : ''); })],
      ['أسبابي للاستمرار', E.arr(p.reasons)]
    ];
    var empty = true;
    rows.forEach(function(r){
      if (!r[1].length) return;
      empty = false;
      h += '<div style="margin-top:12px"><div class="tiny">'+esc(r[0])+'</div><div class="chips" style="margin-top:6px">'
        + r[1].map(function(v){ return '<span class="badge">'+esc(v)+'</span>'; }).join('') + '</div></div>';
    });
    if (p.makeSafe){ empty = false; h += '<div style="margin-top:12px"><div class="tiny">جعل البيئة أكثر أمانًا</div><p class="small">'+esc(p.makeSafe)+'</p></div>'; }
    if (empty) h += '<p class="muted small" style="margin-top:12px">لم تُكمل خطتك بعد. املأها في وقت الاستقرار، لأنها ما ستحتاجه وقت الضيق.</p>';
    h += '</div>';

    var pros = E.arr(p.professionals).filter(function(x){ return x.phone; });
    var ppl = E.arr(p.people).filter(function(x){ return x.phone; });
    if (ppl.length || pros.length || p.emergency){
      h += '<div class="card"><h3 style="margin-bottom:10px">اتصال سريع</h3>';
      ppl.forEach(function(x){ h += '<button class="btn btn-ghost btn-block" style="margin-bottom:8px" onclick="App.dial(\''+esc(x.phone)+'\')">اتصال بـ '+esc(x.name)+'</button>'; });
      pros.forEach(function(x){ h += '<button class="btn btn-ghost btn-block" style="margin-bottom:8px" onclick="App.dial(\''+esc(x.phone)+'\')">اتصال بـ '+esc(x.name)+' (مختص)</button>'; });
      if (p.emergency) h += '<button class="btn btn-warn btn-block" onclick="App.dial(\''+esc(p.emergency)+'\')">الطوارئ — '+esc(p.emergency)+'</button>';
      h += '</div>';
    }

    h += '<div class="card"><h3>علامات تستدعي مساعدة عاجلة</h3><ul>'
      + '<li>أفكار عن إيذاء نفسك أو التخطيط له.</li>'
      + '<li>أعراض ذهانية: اعتقادات غريبة ثابتة، سماع أصوات.</li>'
      + '<li>هوس شديد مع تصرفات خطرة أو إنفاق مدمر أو قيادة متهورة.</li>'
      + '<li>توقف عن الأكل والشرب، أو إهمال تام للنظافة والسلامة.</li>'
      + '<li>عدوانية تجاه الآخرين أو تهديد به.</li>'
      + '</ul><p class="small muted">في هذه الحالات: أقرب قسم طوارئ أو جهة الإسعاف في بلدك، ولا تبقَ وحدك.</p></div>';
    h += '<div class="callout">الخطة الأمنية أداة دعم، وليست بديلًا عن المساعدة الطبية العاجلة.</div>';
    return h;
  }
};

SC.safetyEdit = {
  title:'تعديل الخطة',
  render:function(){
    var p = st().safety;
    function chips(list, hintKey, act){
      var out = '<div class="chips" style="margin-bottom:10px">';
      E.arr(window.SAFETY_HINTS[hintKey]||[]).forEach(function(x){
        var on = E.arr(list).indexOf(x) >= 0;
        out += '<button class="chip'+(on?' on':'')+'" onclick="App.'+act+'(this,\''+esc(x).replace(/'/g,'')+'\')">'+esc(x)+'</button>';
      });
      return out + '</div>';
    }
    var h = '<div class="card"><h3>علامات الخطر عندي</h3>'+chips(p.warningSigns,'warningSigns','sSign')+'</div>';
    h += '<div class="card"><h3>ما يهدّئني</h3>'+chips(p.coping,'coping','sCope')+'</div>';
    h += '<div class="card"><h3>أسبابي للاستمرار</h3>'+chips(p.reasons,'reasons','sReason')+'</div>';
    h += '<div class="card"><h3>أشخاص أثق بهم</h3>';
    E.arr(p.people).forEach(function(x, i){
      h += '<div class="item"><div class="item-body"><div class="item-title">'+esc(x.name)+'</div><div class="item-sub mono">'+esc(x.phone||'')+'</div></div>'
        + '<button class="icon-btn" onclick="App.delPerson(\'people\','+i+')"><svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg></button></div>';
    });
    h += '<div class="row" style="gap:8px;margin-top:8px"><input id="peName" type="text" placeholder="الاسم" style="flex:1">'
      + '<input id="pePhone" type="tel" placeholder="الرقم" style="flex:1;direction:ltr">'
      + '<button class="btn btn-primary btn-sm" onclick="App.addPerson(\'people\')">+</button></div></div>';
    h += '<div class="card"><h3>مختصون</h3>';
    E.arr(p.professionals).forEach(function(x, i){
      h += '<div class="item"><div class="item-body"><div class="item-title">'+esc(x.name)+'</div><div class="item-sub mono">'+esc(x.phone||'')+'</div></div>'
        + '<button class="icon-btn" onclick="App.delPerson(\'professionals\','+i+')"><svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg></button></div>';
    });
    h += '<div class="row" style="gap:8px;margin-top:8px"><input id="prName" type="text" placeholder="اسم الطبيب" style="flex:1">'
      + '<input id="prPhone" type="tel" placeholder="الرقم" style="flex:1;direction:ltr">'
      + '<button class="btn btn-primary btn-sm" onclick="App.addPerson(\'professionals\')">+</button></div>'
      + '<label class="field" style="margin-top:14px;margin-bottom:0"><span class="lbl">رقم الطوارئ في بلدك</span>'
      + '<input id="sEmg" type="tel" placeholder="مثال: رقم الإسعاف" style="direction:ltr" value="'+esc(p.emergency||'')+'"></label></div>';
    h += '<div class="card"><h3>جعل البيئة أكثر أمانًا</h3>'
      + '<label class="field" style="margin-bottom:0"><textarea id="sSafe" placeholder="ما يمكنني فعله: تسليم الأدوية الزائدة لشخص موثوق، إبعاد أدوات مؤذية، إخبار شخص بالخطة...">'+esc(p.makeSafe||'')+'</textarea></label></div>';
    h += '<button class="btn btn-primary btn-block" onclick="App.saveSafety()">حفظ الخطة</button>';
    return h;
  }
};


function emergencyForm(){
  return '<div class="card"><h3 style="margin-bottom:4px">أضف أرقامك الآن</h3>'
    + '<p class="muted small" style="margin-bottom:12px">اكتبهم في وقت هدوء، عشان يبقوا جاهزين عند الحاجة.</p>'
    + '<label class="field"><span class="lbl">شخص تثق به</span>'
    + '<input id="emName" type="text" placeholder="اكتب اسم شخص تثق به" style="margin-bottom:8px">'
    + '<input id="emPhone" type="tel" placeholder="رقمه" style="direction:ltr;text-align:right"></label>'
    + '<label class="field" style="margin-bottom:0"><span class="lbl">طبيبك أو المختص</span>'
    + '<input id="emDoc" type="text" placeholder="اكتب اسم طبيبك أو المختص" style="margin-bottom:8px">'
    + '<input id="emDocPhone" type="tel" placeholder="رقمه" style="direction:ltr;text-align:right"></label>'
    + '<button class="btn btn-primary btn-block" style="margin-top:14px" onclick="App.emergencySave()">حفظ الأرقام</button>'
    + '<p class="tiny" style="margin-top:8px">تقدر تضيف رقم الطوارئ في بلدك من «الخطة الأمنية».</p></div>';
}
A.emergencySave = function(){
  var s = E.S, added = 0;
  var n1 = $('emName').value.trim(), p1 = $('emPhone').value.trim();
  var n2 = $('emDoc').value.trim(), p2 = $('emDocPhone').value.trim();
  if (n1 && p1){ s.safety.people.push({ name:n1, phone:p1 }); added++; }
  if (n2 && p2){ s.safety.professionals.push({ name:n2, phone:p2 }); added++; }
  if (!added){ E.toast('اكتب اسمًا ورقمًا واحدًا على الأقل'); return; }
  E.saveNow(); E.paint(); E.toast('تم حفظ الأرقام');
};

SC.emergency = {
  title:'مساعدة الآن',
  render:function(){
    var p = st().safety;
    var h = '<div class="card" style="background:var(--orange);color:#fff;border:0"><h2 style="color:#fff;margin-bottom:6px">أنت لست وحدك</h2>'
      + '<p style="color:#FFE7DC;margin-bottom:0">ما تشعر به الآن صعب، ويمكن أن يمر. الخطوة الأولى أن تتحدث إلى إنسان.</p></div>';
    h += '<div class="card"><h3>افعل هذه الخطوات بالترتيب</h3><ol style="padding-inline-start:1.2em;line-height:2">'
      + '<li>ابتعد عن أي شيء يمكن أن يؤذيك الآن.</li>'
      + '<li>اتصل بشخص تثق به وقل له: «أنا في حالة صعبة، أحتاج أن أبقى معك».</li>'
      + '<li>إن كنت في خطر مباشر: اذهب لأقرب قسم طوارئ أو اتصل بالإسعاف في بلدك.</li>'
      + '<li>لا تبقَ وحدك حتى تهدأ، ولو ساعة.</li>'
      + '<li>بعد أن تهدأ: اتصل بطبيبك وأخبره بما حدث.</li></ol></div>';
    var ppl = E.arr(p.people).filter(function(x){ return x.phone; });
    var pros = E.arr(p.professionals).filter(function(x){ return x.phone; });
    if (ppl.length || pros.length || p.emergency){
      h += '<div class="card"><h3 style="margin-bottom:10px">اتصال بضغطة</h3>';
      ppl.forEach(function(x){ h += '<button class="btn btn-primary btn-block" style="margin-bottom:8px" onclick="App.dial(\''+esc(x.phone)+'\')">'+esc(x.name)+'</button>'; });
      pros.forEach(function(x){ h += '<button class="btn btn-navy btn-block" style="margin-bottom:8px" onclick="App.dial(\''+esc(x.phone)+'\')">'+esc(x.name)+' (مختص)</button>'; });
      if (p.emergency) h += '<button class="btn btn-warn btn-block" onclick="App.dial(\''+esc(p.emergency)+'\')">الطوارئ '+esc(p.emergency)+'</button>';
      h += '</div>';
    } else {
      h += emergencyForm();
    }
    h += '<div class="card" style="padding:6px 0"><button class="btn btn-ghost btn-sm btn-block" onclick="App.go(\'safetyEdit\')">إضافة أو تعديل أرقامي وخطتي</button></div>';
    h += '<div class="grid2">'
      + '<button class="tile" onclick="App.go(\'breathing\',{id:\'coherent\'})"><div class="t-name">تنفس معي</div><div class="t-sub">دقيقة تهدئة</div></button>'
      + '<button class="tile" onclick="App.go(\'grounding\')"><div class="t-name">تأريض</div><div class="t-sub">عد إلى اللحظة</div></button>'
      + '</div>';
    h += '<div class="callout danger"><b>تذكير</b>هذا التطبيق أداة دعم ذاتي، ولا يغني عن المساعدة الطبية العاجلة. إذا كان الخطر مباشرًا، اطلب المساعدة الآن.</div>';
    return h;
  }
};

/* ================= الخصوصية ================= */
SC.privacy = {
  title:'الخصوصية والبيانات',
  render:function(){
    var h = '<div class="card"><h3 style="margin-bottom:4px">بياناتك عندك</h3>'
      + '<p class="small" style="margin-bottom:0">كل ما تكتبه يُحفظ على جهازك فقط. لا يوجد في التطبيق أي إرسال بيانات إلى أي خادم.</p></div>';
    h += '<div class="card" style="padding:4px 16px">'
      + '<button class="item" onclick="App.exportBackup()"><div class="item-body"><div class="item-title">تصدير نسخة احتياطية</div>'
      + '<div class="item-sub">ملف واحد يحتوي كل بياناتك، تحفظه في مكان آمن</div></div><span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>'
      + '<button class="item" onclick="App.importBackup()"><div class="item-body"><div class="item-title">استعادة نسخة احتياطية</div>'
      + '<div class="item-sub">استبدال البيانات الحالية بملف سبق تصديره</div></div><span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>'
      + '<button class="item" onclick="App.go(\'settings\')"><div class="item-body"><div class="item-title">قفل التطبيق</div>'
      + '<div class="item-sub">رمز حماية اختياري عند الفتح</div></div><span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>'
      + '<button class="item" onclick="App.confirmWipe()"><div class="item-body"><div class="item-title" style="color:var(--danger)">حذف كل البيانات</div>'
      + '<div class="item-sub">حذف نهائي لكل ما سجّلته</div></div><span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>'
      + '</div>';
    h += '<div class="card"><h3>لماذا هذا مهم؟</h3><ul>'
      + '<li>البيانات النفسية حساسة، ووجودها على جهازك فقط يعني أنك وحدك من يقرر من يراها.</li>'
      + '<li>إن أردت مشاركة سجلك مع طبيبك، صدّر نسخة واحفظها أو أرسلها بنفسك.</li>'
      + '<li>حذف التطبيق يحذف بياناته. صدّر نسخة أولًا إن أردت الاحتفاظ بها.</li></ul></div>';
    h += '<div class="callout">نسخة الاحتياطي ملف نصي غير مشفّر. احفظه في مكان خاص، ولا ترسله لمن لا تثق به.</div>';
    return h;
  }
};

SC.settings = {
  title:'الإعدادات',
  render:function(){
    var s = st().settings;
    var h = '<div class="card"><h3 style="margin-bottom:10px">المظهر</h3><div class="chips">'
      + [['light','نهاري'],['dark','ليلي'],['system','حسب الجهاز']].map(function(x){
          return '<button class="chip'+(s.theme===x[0]?' on':'')+'" onclick="App.setTheme(\''+x[0]+'\')">'+x[1]+'</button>';
        }).join('') + '</div></div>';
    h += '<div class="card"><h3 style="margin-bottom:10px">حجم الخط</h3><div class="chips">'
      + [[15,'صغير'],[17,'عادي'],[19,'كبير'],[21,'أكبر']].map(function(x){
          return '<button class="chip'+(+s.fs===x[0]?' on':'')+'" onclick="App.setFs('+x[0]+')">'+x[1]+'</button>';
        }).join('') + '</div><p class="tiny" style="margin-top:8px">اختر ما يريحك للقراءة، خصوصًا في أوقات التعب.</p></div>';
    h += '<div class="card"><h3 style="margin-bottom:10px">قفل التطبيق</h3>'
      + '<p class="small muted">'+(s.pin?'القفل مفعّل برمز من ٤ إلى ٦ أرقام.':'القفل غير مفعّل.')+'</p>'
      + '<div class="btn-row">'
      + '<button class="btn btn-ghost" onclick="App.askPin()">'+(s.pin?'تغيير الرمز':'تفعيل القفل')+'</button>'
      + (s.pin?'<button class="btn btn-ghost" onclick="App.removePin()">إلغاء القفل</button>':'')
      + '</div><p class="tiny" style="margin-top:8px">القفل يمنع الفتح العابر للتطبيق. لا يشفّر البيانات، فمن يملك الجهاز وبيانات التطبيق قد يصل إليها بأدوات متقدمة.</p></div>';
    h += '<div class="card"><h3 style="margin-bottom:10px">الصوت</h3>'
      + '<p class="small muted">القراءة الصوتية تستخدم صوت الجهاز العربي، وتعمل بدون إنترنت. إن لم يعمل الصوت، ثبّت حزمة «النص إلى كلام» العربية من إعدادات الجهاز.</p>'
      + '<button class="btn btn-ghost btn-sm" onclick="App.testVoice()">تجربة الصوت</button></div>';
    h += '<div class="card"><h3 style="margin-bottom:10px">بيانات توضيحية</h3>'
      + '<p class="small muted">للعرض والتجربة فقط: تحمّل ٣٠ يومًا من بيانات مزاج ونوم ونماذج سجلات، وتظهر فوق الشاشات شريط واضح إنها تجريبية، وزر واحد يمسحها.</p>'
      + (st().demo
        ? '<button class="btn btn-danger btn-sm" onclick="App.demoClear()">امسح البيانات التوضيحية</button>'
        : '<button class="btn btn-ghost btn-sm" onclick="App.demoLoad()">حمّل بيانات توضيحية</button>') + '</div>';
    if (window.EZ_WEB){
      h += '<div class="card"><h3 style="margin-bottom:10px">على الشاشة الرئيسية</h3>'
        + '<p class="small muted">أضف اتزان للشاشة الرئيسية، ويفتح زي أي تطبيق ويشتغل بدون إنترنت بعد أول مرة.</p>'
        + '<button class="btn btn-primary btn-sm" onclick="App.installApp()">أضف للشاشة الرئيسية</button></div>';
    }
    h += '<div class="card"><h3 style="margin-bottom:10px">عن البيانات</h3>'
      + '<p class="small muted">عدد التسجيلات: '+E.arr(st().moods).length+' مزاج · '+E.arr(st().thoughts).length+' سجل أفكار · '+E.arr(st().assessments).length+' تقييم</p>'
      + '<button class="btn btn-ghost btn-sm" onclick="App.go(\'privacy\')">النسخ الاحتياطي والخصوصية</button></div>';
    return h;
  }
};

/* ================= عن التطبيق ================= */
SC.about = {
  title:'عن التطبيق',
  render:function(){
    var h = '<div class="card center"><img src="logo.png" style="width:112px;height:112px;object-fit:contain;margin-bottom:10px">'
      + '<h2 style="margin-bottom:2px">اتزان</h2>'
      + '<div class="muted small">الدعم النفسي والاضطراب الوجداني ثنائي القطب</div></div>';
    h += '<div class="card"><div class="hero"><img src="photo.jpg" alt="">'
      + '<div><div style="font-weight:700">أ. حسين أيمن محمد</div>'
      + '<div class="muted small">أخصائي نفسي إكلينيكي</div>'
      + '<div class="tiny">مدير مركز الكلمة للصحة النفسية والإرشاد النفسي والأسري</div></div></div>'
      + '<p style="margin-top:14px;line-height:1.95">هذا التطبيق أُعدّ ليكون مساحة عملية بين الجلسات: تثقيف نفسي مبني على الأدلة، وأدوات من العلاج المعرفي السلوكي والعلاج الجدلي السلوكي، ومتابعة يومية للمزاج والنوم والدواء، وخطة أمان شخصية. الغرض أن يكون بين يديك ما يساعدك على الاستقرار، وأن يكون ما تسجّله مادة مفيدة في متابعتك مع طبيبك.</p>'
      + '<p class="small muted">التطبيق أداة تثقيف ودعم ذاتي. لا يشخّص، ولا يصف دواءً، ولا يغيّر علاجًا، ولا يُغني عن الطبيب النفسي أو المعالج أو الدواء الموصوف.</p></div>';
    h += '<div class="card"><h3 style="margin-bottom:8px">مركز الكلمة للصحة النفسية والإرشاد النفسي والأسري</h3>'
      + '<div class="contact-block">'
      + '<div>للتواصل والاستفسار <span class="num">01159820489</span></div>'
      + '<div>فون او واتساب يرجي عدم الاتصال بنا إلا بعد أخذ موعد سابق من قبل الإدارة</div>'
      + '<div>واتساب فقط <span class="num">01091502208</span></div>'
      + '</div>'
      + '<div class="btn-row" style="margin-top:12px">'
      + '<button class="btn btn-primary btn-sm" onclick="App.whatsapp(\'01091502208\')">واتساب للحجز والاستفسار</button></div></div>';
    h += '<div class="card"><h3>الخصوصية</h3><p class="small">التطبيق يعمل بالكامل بدون إنترنت. لا يرسل أي بيانات إلى أي خادم، وكل ما تكتبه يبقى على جهازك، ويمكنك تصديره أو حذفه في أي وقت.</p>'
      + '<button class="btn btn-ghost btn-sm" onclick="App.go(\'privacy\')">إدارة بياناتي</button></div>';
    h += '<p class="tiny center" style="margin-top:16px">الإصدار 1.0 · إعداد أ. حسين أيمن محمد</p>';
    return h;
  }
};

/* ================= App API: تقييم ================= */
A.pickOpt = function(el){
  var q = el.dataset.q;
  document.querySelectorAll('[data-q="'+q+'"]').forEach(function(b){ b.classList.remove('on'); });
  el.classList.add('on');
};
A.submitAssess = function(type){
  var a = window.ASSESSMENTS.filter(function(x){ return x.id===type; })[0];
  var answers = [];
  for (var i=0;i<a.items.length;i++){
    var el = document.querySelector('[data-q="'+i+'"].on');
    if (!el){ E.toast('أجب عن جميع الأسئلة'); return; }
    answers.push(+el.dataset.v);
  }
  var score = answers.reduce(function(x,y){ return x+y; }, 0);
  var band = '', advice = '', criticalHit = false;

  if (a.special === 'mdq'){
    var first13 = answers.slice(0,13).reduce(function(x,y){ return x+y; },0);
    var coOccur = answers[13] === 1;
    var problem = answers[14] === 1;
    var positive = first13 >= 7 && coOccur && problem;
    score = first13;
    band = positive ? 'فحص إيجابي (يستحق التقييم)' : 'فحص سلبي';
    advice = positive
      ? 'أجوبتك تجمع عددًا من أعراض ارتفاع المزاج مع حدوثها في نفس الفترة وتسببها في مشكلات. هذا لا يعني تشخيصًا، لكنه سبب وجيه لعرض النتائج على طبيب نفسي متخصص لتقييم أدق.'
      : 'أجوبتك لا تستوفي معايير الفحص. هذا لا ينفي وجود مشكلة؛ إن كنت تعاني أعراضًا مزعجة، اعرضها على مختص بغض النظر عن النتيجة.';
  } else {
    var b = null;
    a.bands.forEach(function(x){ if (score >= x[0] && score <= x[1]) b = x; });
    band = b ? b[2] : '';
    advice = b ? b[3] : '';
    if (a.critical !== undefined && answers[a.critical] > 0) criticalHit = true;
  }
  var rec = { id:E.uid(), type:type, date:E.today(), score:score, band:band, advice:advice, answers:answers, criticalHit:criticalHit, max: (a.special==='mdq'?13: (a.options? (a.options.length-1)*a.items.length : 0)) };
  st().assessments.push(rec);
  E.saveNow();
  E.replace('assessResult', { id: rec.id });
};

/* ================= App API: أمان ================= */
function toggleIn(key, v){
  var s = st().safety;
  s[key] = E.arr(s[key]);
  var i = s[key].indexOf(v);
  if (i >= 0) s[key].splice(i,1); else s[key].push(v);
  E.saveNow(); E.paint();
}
A.sSign = function(el,v){ toggleIn('warningSigns', v); };
A.sCope = function(el,v){ toggleIn('coping', v); };
A.sReason = function(el,v){ toggleIn('reasons', v); };
A.addPerson = function(kind){
  var nameEl = $(kind==='people'?'peName':'prName');
  var phoneEl = $(kind==='people'?'pePhone':'prPhone');
  var name = nameEl.value.trim(), phone = phoneEl.value.trim();
  if (!name && !phone){ E.toast('اكتب اسمًا أو رقمًا'); return; }
  st().safety[kind].push({ name: name||phone, phone: phone });
  E.saveNow(); E.paint();
};
A.delPerson = function(kind, i){
  st().safety[kind].splice(i,1);
  E.saveNow(); E.paint();
};
A.saveSafety = function(){
  var s = st().safety;
  s.emergency = $('sEmg').value.trim();
  s.makeSafe = $('sSafe').value.trim();
  E.saveNow(); E.toast('تم حفظ الخطة'); E.back();
};
A.dial = function(num){
  if (!num) return;
  var clean = String(num).replace(/[^\d+]/g,'');
  try{
    if (E.N && E.N.dial){ E.N.dial(clean); return; }
  }catch(e){}
  try{ window.location.href = 'tel:' + clean; }catch(e){ E.toast('لا يمكن الاتصال من هنا'); }
};
A.whatsapp = function(num){
  var clean = String(num).replace(/[^\d]/g,'');
  var intl = clean.charAt(0)==='0' ? '20'+clean.slice(1) : clean;
  var url = 'https://wa.me/' + intl;
  try{
    if (E.N && E.N.openUrl){ E.N.openUrl(url); return; }
  }catch(e){}
  try{ window.open(url,'_blank'); }catch(e){}
};

/* ================= App API: خصوصية ================= */
A.exportBackup = function(){
  var data = JSON.stringify({ app:'etzan', v:1, exportedAt:new Date().toISOString(), data:st() }, null, 1);
  var name = 'etzan-backup-' + E.today() + '.json';
  try{
    if (E.N && E.N.exportBackup){
      var r = E.N.exportBackup(name, data);
      if (r) { E.toast('تم حفظ النسخة'); E.modal('<h3>تم إنشاء النسخة الاحتياطية</h3><p class="small">'+esc(r)+'</p>'
        + '<div class="btn-row"><button class="btn btn-primary" onclick="App.closeModal()">تمام</button></div>'); return; }
    }
  }catch(e){}
  try{
    var blob = new Blob([data], {type:'application/json'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    E.toast('تم تنزيل النسخة');
  }catch(e){ E.toast('تعذر إنشاء النسخة'); }
};
A.importBackup = function(){
  try{
    if (E.N && E.N.importBackup){ E.N.importBackup(); return; }
  }catch(e){}
  var inp = document.createElement('input');
  inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = function(){
    var f = inp.files[0]; if (!f) return;
    var fr = new FileReader();
    fr.onload = function(){ window.__onImport(String(fr.result)); };
    fr.readAsText(f);
  };
  inp.click();
};
window.__onImport = function(text){
  try{
    var o = JSON.parse(text);
    var d = o && o.data ? o.data : o;
    if (!d || !d.moods){ E.toast('الملف غير صالح'); return; }
    E.S = d;
    E.saveNow();
    E.toast('تمت الاستعادة');
    setTimeout(function(){ try{ location.reload(); }catch(e){} }, 500);
  }catch(e){ E.toast('تعذر قراءة الملف'); }
};
A.confirmWipe = function(){
  E.modal('<h3>حذف كل البيانات؟</h3><p class="small muted">سيُحذف كل ما سجّلته: المزاج، الأفكار، التقييمات، الخطة الأمنية. لا يمكن التراجع.</p>'
    + '<div class="btn-row"><button class="btn btn-ghost" onclick="App.closeModal()">إلغاء</button>'
    + '<button class="btn btn-danger" onclick="App.doWipe()">حذف نهائي</button></div>');
};
A.doWipe = function(){
  E.closeModal();
  try{ E.rawClear(); }catch(e){}
  try{ if (E.N && E.N.clearPin) E.N.clearPin(); }catch(e){}
  E.S = E.blank();
  E.saveNow();
  E.toast('تم حذف البيانات');
  setTimeout(function(){ try{ location.reload(); }catch(e){} }, 600);
};

/* ================= App API: إعدادات ================= */
A.setTheme = function(t){ st().settings.theme = t; E.saveNow(); E.applyTheme(); E.paint(); };
A.setFs = function(n){ st().settings.fs = n; E.saveNow(); E.applyTheme(); E.paint(); };
A.testVoice = function(){ E.speak('هذا اختبار للصوت. إن سمعت هذه الجملة، فالقراءة الصوتية تعمل على جهازك.'); };
A.closeCrash = function(){
  try{ if (E.N && E.N.clearCrash) E.N.clearCrash(); }catch(e){}
  E.closeModal();
};

function hashPin(p){
  var h = 2166136261;
  for (var i=0;i<p.length;i++){ h ^= p.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h>>>0).toString(16)) + '-' + p.length;
}
A.askPin = function(){
  E.modal('<h3>رمز القفل</h3><p class="small muted">اختر ٤ إلى ٦ أرقام. لا تنسه؛ لا يمكن استعادته.</p>'
    + '<input id="pinNew" type="password" inputmode="numeric" maxlength="6" class="pin-input" placeholder="••••">'
    + '<input id="pinNew2" type="password" inputmode="numeric" maxlength="6" class="pin-input" placeholder="أعد الرمز">'
    + '<div class="btn-row"><button class="btn btn-ghost" onclick="App.closeModal()">إلغاء</button>'
    + '<button class="btn btn-primary" onclick="App.setPin()">حفظ</button></div>');
};
A.setPin = function(){
  var a = $('pinNew').value, b = $('pinNew2').value;
  if (!/^\d{4,6}$/.test(a)){ E.toast('الرمز من ٤ إلى ٦ أرقام'); return; }
  if (a !== b){ E.toast('الرمزان غير متطابقين'); return; }
  var ok = false;
  try{ if (E.N && E.N.setPin){ ok = E.N.setPin(a) ? true : false; } }catch(e){}
  st().settings.pin = ok ? 'native' : hashPin(a);
  E.saveNow(); E.closeModal(); E.toast('تم تفعيل القفل'); E.paint();
};
A.removePin = function(){
  try{ if (E.N && E.N.clearPin) E.N.clearPin(); }catch(e){}
  st().settings.pin = null;
  E.saveNow(); E.toast('تم إلغاء القفل'); E.paint();
};


/* ================= بيانات توضيحية (للعرض فقط) ================= */
function pad2(n){ return n < 10 ? '0' + n : '' + n; }
function ds(d){ return d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate()); }

function buildDemo(){
  var today = new Date();
  var moods = [], i, d, wave;
  for (i = 29; i >= 0; i--){
    d = new Date(today.getTime() - i * 86400000);
    if (i === 3 || i === 4) continue;
    wave = 4 + Math.sin(i / 4.2) * 1.6 + (i < 8 ? 0.6 : 0);
    moods.push({
      id: 'demo-m' + i, date: ds(d), ts: d.getTime(), demo: true,
      mood: Math.max(1, Math.min(7, Math.round(wave))),
      energy: Math.max(1, Math.min(5, Math.round(wave - 0.5))),
      anxiety: Math.max(1, Math.min(5, Math.round(6 - wave))),
      irritability: 3,
      sleep: Math.max(3.5, Math.min(10, 7.4 - Math.sin(i / 3) * 2.1)),
      notes: ''
    });
  }
  return {
    moods: moods,
    thoughts: [{ id:'demo-t1', date: ds(today), ts: Date.now(), demo:true,
      situation:'تأخرت عن موعد مهم وانتقدني أحدهم أمام الآخرين.',
      thought:'أنا فاشل ومحدش هيقبلني كده.', before:8, after:4,
      distortions:['label','allornothing'],
      for:'تأخرت فعلًا ولم أعتذر في اللحظة.',
      against:'وصلت متأخرًا ١٠ دقائق فقط، وقدمت اعتذارًا واضحًا بعدها، ولدي مواقف كثيرة التزمت فيها.',
      balanced:'تأخري كان خطأ صغيرًا وليس دليلًا على فشلي، وأستطيع أن أعتذر وأصحح.' }],
    feelings: [{ id:'demo-f1', date: ds(today), demo:true, name:'إحباط', intensity:6, trigger:'تعليق في العمل', help:'مشيت ١٥ دقيقة وكلمت شخصًا أثق به.' }],
    gratitude: [{ id:'demo-g1', date: ds(today), demo:true, items:['قدرت أنام بدري','كلمت صاحبي','خلصت مهمة كنت مأجلها'] }],
    assessments: [
      { id:'demo-a1', type:'phq9', date: ds(new Date(today.getTime()-14*86400000)), demo:true, score:11, band:'أعراض متوسطة', advice:'الأفضل مراجعة طبيبك أو معالجك، ومراجعة خطة العلاج.', answers:[1,2,1,2,1,1,1,1,1], max:27 },
      { id:'demo-a2', type:'phq9', date: ds(today), demo:true, score:7, band:'أعراض خفيفة', advice:'راقب المزاج يوميًا، وحافظ على النوم والحركة والتواصل.', answers:[1,1,1,1,1,1,1,0,0], max:27 }
    ],
    exercise: [{ id:'demo-e1', date: ds(today), demo:true, type:'مشي', mins:25 }],
    meds: [{ id:'demo-md1', name:'ليثيوم', dose:'٣٠٠ مجم', times:['09:00','21:00'], remind:false, active:true, demo:true },
           { id:'demo-md2', name:'لاموتريجين', dose:'٥٠ مجم', times:['21:00'], remind:false, active:true, demo:true }],
    medToday: ['demo-md1','demo-md2'],
    appointments: [{ id:'demo-ap1', title:'متابعة الطبيب النفسي', date: ds(new Date(today.getTime()+3*86400000)), time:'11:30', who:'', notes:'مراجعة النوم ونتائج المزاج' }],
    warningSigns: ['قلة النوم بساعتين أو أكثر','سرعة كلامي وحديثي','عصبية غير معتادة'],
    coping: ['تنفس بطيء ٤-٦ لعشر دورات','مشي قصير خارج المنزل'],
    reasons: ['عائلتي','أن أرى نفسي أفضل']
  };
}

A.demoLoad = function(){
  var s = E.S;
  var hasReal = E.arr(s.moods).length || E.arr(s.thoughts).length || E.arr(s.feelings).length || E.arr(s.assessments).length;
  if (hasReal){
    E.modal('<h3>تحميل بيانات توضيحية؟</h3><p class="small muted">عندك تسجيلات حقيقية بالفعل. البيانات التوضيحية بتتضاف مؤقتًا فوقها، ولما تمسحها بترجع بياناتك زي ما هي.</p>'
      + '<div class="btn-row"><button class="btn btn-ghost" onclick="App.closeModal()">إلغاء</button>'
      + '<button class="btn btn-primary" onclick="App.demoApply()">حمّل</button></div>');
    return;
  }
  A.demoApply();
};

A.demoApply = function(){
  var s = E.S;
  try { s.demoPrev = JSON.stringify(s); } catch(e){ s.demoPrev = null; }
  var d = buildDemo();
  s.moods = E.arr(s.moods).concat(d.moods);
  s.thoughts = E.arr(s.thoughts).concat(d.thoughts);
  s.feelings = E.arr(s.feelings).concat(d.feelings);
  s.gratitude = E.arr(s.gratitude).concat(d.gratitude);
  s.assessments = E.arr(s.assessments).concat(d.assessments);
  s.stability.exercise = E.arr(s.stability.exercise).concat(d.exercise);
  s.stability.appointments = E.arr(s.stability.appointments).concat(d.appointments);
  if (!E.arr(s.meds).length){ s.meds = d.meds; s.medTaken[E.today()] = d.medToday; }
  s.daily[E.today()] = s.daily[E.today()] || {};
  s.daily[E.today()].meds = true;
  s.daily[E.today()].sleep = true;
  s.daily[E.today()].meal = true;
  if (!E.arr(s.stability.warningSigns).length) s.stability.warningSigns = d.warningSigns;
  if (!E.arr(s.safety.coping).length) s.safety.coping = d.coping;
  if (!E.arr(s.safety.reasons).length) s.safety.reasons = d.reasons;
  s.demo = true;
  E.saveNow(); E.closeModal(); E.paint();
  E.toast('تم تحميل بيانات توضيحية');
};

A.demoClear = function(){
  var s = E.S;
  try{
    if (s.demoPrev){
      var prev = JSON.parse(s.demoPrev);
      prev.demo = false; prev.demoPrev = null;
      E.S = prev;
    } else {
      var b = E.blank();
      b.settings = s.settings;
      b.demo = false;
      E.S = b;
    }
  }catch(e){ E.S.demo = false; }
  E.saveNow(); E.paint();
  E.toast('اتمسحت البيانات التوضيحية');
};

/* ================= التشغيل ================= */
function boot(){
  E.applyTheme();
  var sp = $('splash'), lock = $('lock'), app = $('app');
  var s = E.S;

  function startApp(){
    sp.classList.add('hidden');
    if (s.settings.pin){ lock.classList.remove('hidden'); setTimeout(function(){ var i=$('lockPin'); if(i) i.focus(); }, 250); }
    else { app.classList.remove('hidden'); E.paint(); }
  }
  $('splashStart').onclick = function(){
    try{ if (E.N && E.N.requestNotif) E.N.requestNotif(); }catch(e){}
    startApp();
  };
  if (s.settings.seen) startApp();

  $('lockBtn').onclick = function(){
    var v = $('lockPin').value;
    var ok = false;
    if (s.settings.pin === 'native'){
      try{ ok = E.N && E.N.checkPin ? !!E.N.checkPin(v) : false; }catch(e){ ok = false; }
    } else {
      ok = (hashPin(v) === s.settings.pin);
    }
    if (ok){
      lock.classList.add('hidden');
      $('app').classList.remove('hidden');
      E.paint();
    } else {
      $('lockErr').classList.remove('hidden');
      $('lockPin').value = '';
    }
  };
  $('lockPin').addEventListener('keydown', function(e){ if (e.key === 'Enter') $('lockBtn').click(); });

  document.querySelectorAll('.tab').forEach(function(b){
    b.addEventListener('click', function(){ E.stopSpeak(); E.tab(b.dataset.tab); });
  });
  $('backBtn').onclick = function(){ E.back(); };
  $('ttsBtn').onclick = function(){
    var art = document.querySelector('.article');
    var txt = art ? art.innerText : '';
    if (txt) E.speak(txt); else E.toast('لا يوجد نص للقراءة هنا');
  };
  $('modalWrap').addEventListener('click', function(e){ if (e.target.id === 'modalWrap') E.closeModal(); });

  /* android back */
  window.AppBack = function(){
    if (!$('modalWrap').classList.contains('hidden')){ E.closeModal(); return true; }
    if (E.back()) return true;
    return false;
  };
  /* native import callback */
  window.EZImport = function(text){ window.__onImport(text); };
  /* show the last native crash, if any, so a failure is never silent */
  try{
    if (E.N && E.N.lastCrash){
      var crash = E.N.lastCrash();
      if (crash && crash.length > 5){
        setTimeout(function(){
          E.modal('<h3>آخر عطل</h3><p class="small">سُجّل هذا الخطأ في تشغيل سابق للتطبيق. إن تكرر، أرسل هذه الرسالة للمعد.</p>'
            + '<pre style="direction:ltr;text-align:left;font-size:.6em;background:var(--surface-2);padding:10px;border-radius:10px;overflow:auto;max-height:38vh;white-space:pre-wrap">'+esc(String(crash).slice(0,1800))+'</pre>'
            + '<div class="btn-row"><button class="btn btn-primary" onclick="App.closeCrash()">إغلاق</button></div>');
        }, 900);
      }
    }
  }catch(e){}
  /* mark seen */
  s.settings.seen = true;
  E.save();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
