/* ===== اتزان — شاشات: الأدوات، CBT، DBT، الدعم ===== */
(function(){
'use strict';
var E = window.EZ, $ = E.$, esc = E.esc, SC = E.SCREENS;
var A = window.App = window.App || {};
function st(){ return E.S; }

/* ================= مركز الأدوات ================= */
SC.tools = {
  title:'أدوات الدعم',
  render:function(){
    var h = '<div class="card"><h3 style="margin-bottom:4px">ماذا تحتاج الآن؟</h3>'
      + '<p class="muted small" style="margin-bottom:0">اختر أداة واحدة فقط. لا تفعل كل شيء في يوم واحد.</p></div>';
    h += '<div class="section-title">عند الضيق أو القلق</div><div class="grid2">';
    var a = [
      ['breathing','تمرين تنفس','تهدئة سريعة','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v4l2 2'],
      ['grounding','تأريض ٥-٤-٣-٢-١','العودة إلى اللحظة','M12 3l3 6 6 .9-4.5 4.3 1 6-5.5-3-5.5 3 1-6L3 9.9 9 9z'],
      ['dbt','مهارات DBT','تحمّل الضيق والانفعال','M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'],
      ['audio','المكتبة الصوتية','استرخاء مسموع','M4 10v4h3l4 4V6L7 10z']
    ];
    a.forEach(function(q){ h += tile(q); });
    h += '</div><div class="section-title">الأفكار والمشاعر</div><div class="grid2">';
    var b = [
      ['thoughtNew','سجل الأفكار','تسجيل فكرة وإعادة بنائها','M4 5h16v11H8l-4 3z'],
      ['cbt','برنامج CBT','التشوهات والمواقف والضغوط','M4 5h16v11H8l-4 3z'],
      ['feelings','دفتر المشاعر','سمّ شعورك بدقة','M12 21s-7-4.5-7-10a7 7 0 0 1 14 0c0 5.5-7 10-7 10z'],
      ['cards','بطاقات التذكير','عبارات تحملها معك','M5 4h14v16H5zM9 9h6M9 13h6']
    ];
    b.forEach(function(q){ h += tile(q); });
    h += '</div><div class="section-title">الروتين والاستقرار</div><div class="grid2">';
    var c = [
      ['stability','خطة الاستقرار','نوم، روتين، مواعيد','M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'],
      ['pmr','إرخاء عضلي','استرخاء متدرّج','M4 12h16M6 8h12M8 16h8'],
      ['gratitude','سجل الامتنان','ثلاثة أشياء يوميًا','M12 21s-7-4.5-7-10a7 7 0 0 1 14 0c0 5.5-7 10-7 10z'],
      ['safety','الخطة الأمنية','لأوقات الخطر','M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7z']
    ];
    c.forEach(function(q){ h += tile(q); });
    h += '</div>';
    return h;
  }
};
function tile(q){
  return '<button class="tile" onclick="App.go(\''+q[0]+'\')"><div class="t-ico"><svg viewBox="0 0 24 24"><path d="'+q[3]+'"/></svg></div>'
    + '<div class="t-name">'+q[1]+'</div><div class="t-sub">'+q[2]+'</div></button>';
}

/* ================= CBT ================= */
SC.cbt = {
  title:'برنامج CBT',
  render:function(){
    var s = st();
    var h = '<div class="card teal"><h3 style="color:#fff;margin-bottom:4px">العلاج المعرفي السلوكي</h3>'
      + '<p style="color:#D8F0EC;font-size:.92em;margin-bottom:0">الفكرة ليست «تفكيرًا إيجابيًا»، بل فحصًا دقيقًا: ما الدليل؟ وما التفسير الأقرب للواقع؟</p></div>';
    var items = [
      ['thoughtNew','سجل الأفكار التلقائية','موقف ← فكرة ← شعور ← دليل ← فكرة متوازنة', E.arr(s.thoughts).length+' سجل'],
      ['distortions','التشوهات المعرفية','١٢ تشوهًا شائعًا بأمثلة وبدائل', ''],
      ['situationNew','سجل المواقف والسلوك','موقف ← شعور ← سلوك ← بديل', E.arr(s.situations).length+' سجل'],
      ['stressPlan','خطة التعامل مع الضغوط','ما تحت سيطرتي وما لا', ''],
      ['cards','بطاقات المواجهة','عبارات قصيرة تقرأها عند الحاجة', '']
    ];
    h += '<div class="card" style="padding:4px 16px">';
    items.forEach(function(x){
      h += '<button class="item" onclick="App.go(\''+x[0]+'\')"><div class="item-body">'
        + '<div class="item-title">'+x[1]+'</div><div class="item-sub">'+x[2]+'</div></div>'
        + (x[3]?'<span class="badge">'+x[3]+'</span>':'')
        + '<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>';
    });
    h += '</div>';
    if (E.arr(s.thoughts).length){
      h += '<div class="section-title">آخر السجلات</div>';
      E.arr(s.thoughts).slice().reverse().slice(0,5).forEach(function(t){
        h += '<div class="card tight"><div class="row between"><div class="grow">'
          + '<div style="font-weight:600;font-size:.95em">'+esc(String(t.situation).slice(0,60))+'</div>'
          + '<div class="tiny">'+esc(E.fmtD(t.date))+' · الشدة قبل '+t.before+' بعد '+t.after+'</div></div>'
          + '<button class="btn btn-sm btn-ghost" onclick="App.go(\'thoughtView\',{id:\''+t.id+'\'})">عرض</button></div></div>';
      });
    }
    return h;
  }
};

SC.thoughtNew = {
  title:'سجل الأفكار',
  render:function(){
    var dis = window.CBT_DISTORTIONS;
    var h = '<div class="card"><h3 style="margin-bottom:6px">موقف واحد، خطوة بخطوة</h3>'
      + '<p class="muted small" style="margin-bottom:0">لا تحتاج أن تكتب كل شيء بإتقان. المهم أن تفصل بين ما حدث، وما فكّرت فيه، وما شعرت به.</p></div>';
    h += '<div class="card">'
      + '<label class="field"><span class="lbl">١. الموقف: ما الذي حدث بالضبط؟</span><textarea id="tSit" placeholder="وقائع فقط، بلا تفسير..."></textarea></label>'
      + '<label class="field"><span class="lbl">٢. الفكرة التلقائية: ماذا قلت لنفسك؟</span><textarea id="tThought" placeholder="مثال: «أنا فاشل، ومش هينفع أكمّل»"></textarea></label>'
      + '<label class="field"><span class="lbl">٣. الشعور وشدته (١-١٠)</span><div class="range-wrap">'
      + '<input id="tBefore" type="range" min="1" max="10" value="7" oninput="App.upd(\'tBefore\',\'tBeforeVal\')"><span class="range-val" id="tBeforeVal">7</span></div></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">٤. التشوهات المعرفية (اختر ما ينطبق)</span><div class="chips" id="tDis">';
    dis.forEach(function(d){ h += '<button class="chip" data-id="'+d.id+'" onclick="App.toggleChip(this)">'+esc(d.name.split('(')[0].trim())+'</button>'; });
    h += '</div></label></div>';
    h += '<div class="card">'
      + '<label class="field"><span class="lbl">٥. أدلة تدعم الفكرة</span><textarea id="tFor" placeholder="ما الأدلة الحقيقية؟ (وقائع لا مشاعر)"></textarea></label>'
      + '<label class="field"><span class="lbl">٦. أدلة ضد الفكرة</span><textarea id="tAgainst" placeholder="ما الذي يقول العكس؟ مواقف، إنجازات، تفسيرات أخرى"></textarea></label>'
      + '<label class="field"><span class="lbl">٧. فكرة متوازنة</span><textarea id="tBal" placeholder="جملة تصف الواقع دون تهويل أو تهوين..."></textarea></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">٨. الشعور بعد المراجعة (١-١٠)</span><div class="range-wrap">'
      + '<input id="tAfter" type="range" min="1" max="10" value="5" oninput="App.upd(\'tAfter\',\'tAfterVal\')"><span class="range-val" id="tAfterVal">5</span></div></label>'
      + '</div>';
    h += '<button class="btn btn-primary btn-block" onclick="App.saveThought()">حفظ السجل</button>';
    return h;
  }
};

SC.thoughtView = {
  title:'سجل فكرة',
  tts:true,
  render:function(p){
    var t = E.arr(st().thoughts).filter(function(x){ return x.id===p.id; })[0];
    if (!t) return '<div class="card">غير موجود.</div>';
    var names = E.arr(t.distortions).map(function(id){
      var d = window.CBT_DISTORTIONS.filter(function(x){ return x.id===id; })[0];
      return d ? d.name : id;
    });
    var h = '<div class="card"><div class="tiny">'+esc(E.fmtD(t.date))+'</div>'
      + '<div class="row" style="margin-top:6px;gap:14px">'
      + '<div class="stat" style="flex:1"><div class="v">'+t.before+'</div><div class="k">قبل</div></div>'
      + '<div class="stat" style="flex:1"><div class="v" style="color:var(--teal)">'+t.after+'</div><div class="k">بعد</div></div>'
      + '</div></div>';
    h += '<div class="card"><h3>الموقف</h3><p>'+esc(t.situation)+'</p></div>';
    h += '<div class="card"><h3>الفكرة التلقائية</h3><p>'+esc(t.thought)+'</p>';
    if (names.length){ h += '<div class="chips" style="margin-top:8px">'+names.map(function(n){ return '<span class="badge">'+esc(n)+'</span>'; }).join('')+'</div>'; }
    h += '</div>';
    h += '<div class="card"><h3>الأدلة</h3><div class="kv"><span>تدعم الفكرة</span></div><p class="small">'+esc(t.for||'—')+'</p>'
      + '<div class="kv"><span>ضد الفكرة</span></div><p class="small">'+esc(t.against||'—')+'</p></div>';
    h += '<div class="card teal"><h3 style="color:#fff">الفكرة المتوازنة</h3><p style="color:#fff">'+esc(t.balanced||'—')+'</p></div>';
    h += '<div class="card"><button class="btn btn-ghost btn-block btn-sm" onclick="App.speakThought(\''+t.id+'\')">اسمع السجل</button>'
      + '<button class="btn btn-danger btn-block btn-sm" style="margin-top:8px" onclick="App.delThought(\''+t.id+'\')">حذف السجل</button></div>';
    return h;
  }
};

SC.distortions = {
  title:'التشوهات المعرفية',
  render:function(){
    var h = '<div class="card"><p class="muted small" style="margin:0">التشوه المعرفي ليس كذبًا، بل عادة تفكير تضخّم الألم. مجرد تسميته تقلّل من قوته.</p></div>';
    window.CBT_DISTORTIONS.forEach(function(d){
      h += '<div class="card"><button class="item" style="padding:0;border:0" onclick="App.go(\'distortion\',{id:\''+d.id+'\'})">'
        + '<div class="item-body"><div class="item-title">'+esc(d.name)+'</div><div class="item-sub">'+esc(d.desc)+'</div></div>'
        + '<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button></div>';
    });
    return h;
  }
};
SC.distortion = {
  title:'تشوه معرفي',
  render:function(p){
    var d = window.CBT_DISTORTIONS.filter(function(x){ return x.id===p.id; })[0];
    if (!d) return '<div class="card">غير موجود.</div>';
    return '<div class="card"><h2>'+esc(d.name)+'</h2><p class="muted">'+esc(d.desc)+'</p></div>'
      + '<div class="card"><h3>مثال</h3><p class="quote">'+esc(d.ex)+'</p></div>'
      + '<div class="card teal"><h3 style="color:#fff">سؤال يعيد التوازن</h3><p style="color:#fff">'+esc(d.alt)+'</p></div>'
      + '<button class="btn btn-primary btn-block" onclick="App.go(\'thoughtNew\')">جرّبه في سجل أفكار</button>';
  }
};

SC.situationNew = {
  title:'سجل المواقف',
  render:function(){
    var s = st();
    var h = '<div class="card"><h3 style="margin-bottom:4px">موقف ← شعور ← سلوك</h3><p class="muted small" style="margin-bottom:0">نفس الموقف يمكن أن ينتج سلوكًا مختلفًا لو تغيّر تفسيره.</p></div>';
    h += '<div class="card">'
      + '<label class="field"><span class="lbl">الموقف</span><textarea id="sSit" placeholder="ما الذي حدث؟"></textarea></label>'
      + '<label class="field"><span class="lbl">الشعور</span><input id="sFeel" type="text" placeholder="مثال: إحباط، خوف، غضب"></label>'
      + '<label class="field"><span class="lbl">ما فعلته</span><textarea id="sBeh" placeholder="السلوك الفعلي..."></textarea></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">بديل أنسب</span><textarea id="sAlt" placeholder="ما الذي كان يمكن فعله بشكل أفضل؟"></textarea></label>'
      + '</div><button class="btn btn-primary btn-block" onclick="App.saveSituation()">حفظ</button>';
    var list = E.arr(s.situations).slice().reverse();
    if (list.length){
      h += '<div class="section-title">السجلات السابقة</div>';
      list.slice(0,20).forEach(function(x){
        h += '<div class="card tight"><div class="tiny">'+esc(E.fmtD(x.date))+'</div>'
          + '<div style="font-weight:600;font-size:.95em;margin:2px 0">'+esc(x.situation)+'</div>'
          + '<div class="muted small">شعور: '+esc(x.feeling||'—')+'</div>'
          + '<div class="muted small">فعلت: '+esc(x.behavior||'—')+'</div>'
          + (x.alt?'<div class="small" style="color:var(--teal);margin-top:4px">بديل: '+esc(x.alt)+'</div>':'')+'</div>';
      });
    }
    return h;
  }
};

SC.stressPlan = {
  title:'خطة الضغوط',
  render:function(){
    var p = (st().stability.stressPlan) || {};
    return '<div class="card"><h3 style="margin-bottom:4px">افصل ما تملكه عمّا لا تملكه</h3>'
      + '<p class="muted small" style="margin-bottom:0">معظم الإرهاق يأتي من محاولة التحكم في أشياء خارج سيطرتنا.</p></div>'
      + '<div class="card">'
      + '<label class="field"><span class="lbl">أكبر ضغط عندي الآن</span><textarea id="pStress" placeholder="اكتبه بجملة واحدة">'+esc(p.stress||'')+'</textarea></label>'
      + '<label class="field"><span class="lbl">تحت سيطرتي</span><textarea id="pIn" placeholder="ما يمكنني فعله فعلًا">'+esc(p.inCtrl||'')+'</textarea></label>'
      + '<label class="field"><span class="lbl">خارج سيطرتي</span><textarea id="pOut" placeholder="ما لا أستطيع تغييره الآن">'+esc(p.outCtrl||'')+'</textarea></label>'
      + '<label class="field"><span class="lbl">خطوتي الصغيرة اليوم</span><textarea id="pStep" placeholder="خطوة واحدة يمكن إنجازها في ١٠ دقائق">'+esc(p.step||'')+'</textarea></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">من أطلب منه المساعدة</span><input id="pWho" type="text" value="'+esc(p.who||'')+'"></label>'
      + '</div><button class="btn btn-primary btn-block" onclick="App.saveStress()">حفظ الخطة</button>'
      + '<div class="callout">في الضغط الحاد: توقف عن القرارات الكبيرة، حافظ على النوم، وقلّل الكافيين. الضغط مع قلة النوم هو الخليط الأخطر للمزاج.</div>';
  }
};

SC.cards = {
  title:'بطاقات التذكير',
  render:function(){
    var custom = E.arr(st().cards);
    var h = '<div class="card"><h3 style="margin-bottom:4px">عبارات تحملها معك</h3>'
      + '<p class="muted small" style="margin-bottom:0">اقرأ واحدة منها عندما تشتد الأفكار.</p></div>';
    h += '<div class="card tight"><div class="row" style="gap:8px"><input id="cardNew" type="text" placeholder="أضف عبارتك..." style="flex:1"><button class="btn btn-primary btn-sm" onclick="App.addCard()">إضافة</button></div></div>';
    var all = custom.concat(window.DEFAULT_CARDS.map(function(t){ return {id:'d'+t.length, text:t, custom:false}; }));
    all.forEach(function(c){
      h += '<div class="card'+(c.custom?'':' plain')+'" style="border-inline-start:4px solid var(--teal)"><div class="row between">'
        + '<div class="grow" style="font-size:1.02em;line-height:1.8">'+esc(c.text)+'</div>'
        + (c.custom?'<button class="icon-btn" onclick="App.delCard(\''+c.id+'\')"><svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg></button>':'')
        + '</div></div>';
    });
    return h;
  }
};

/* ================= DBT ================= */
var MODS = {mindfulness:'اليقظة الذهنية', distress:'تحمّل الضيق', emotion:'تنظيم الانفعالات', interpersonal:'الفاعلية في العلاقات'};
SC.dbt = {
  title:'مهارات DBT',
  render:function(){
    var h = '<div class="card teal"><h3 style="color:#fff;margin-bottom:4px">العلاج الجدلي السلوكي</h3>'
      + '<p style="color:#D8F0EC;font-size:.92em;margin-bottom:0">مهارات عملية للتعامل مع الانفعالات الحادة، والاندفاع، والعلاقات — دون أن تُنكر ما تشعر به.</p></div>';
    Object.keys(MODS).forEach(function(k){
      var n = window.DBT_SKILLS.filter(function(s){ return s.module===k; }).length;
      h += '<button class="card" style="width:100%;text-align:start;display:block" onclick="App.go(\'dbtModule\',{m:\''+k+'\'})">'
        + '<div class="row between"><div><div style="font-weight:700">'+MODS[k]+'</div>'
        + '<div class="muted small">'+n+' مهارة</div></div>'
        + '<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></div></button>';
    });
    h += '<div class="section-title">تمارين مباشرة</div><div class="grid2">'
      + tile(['breathing','تمرين تنفس','موجّه بخطوات','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v4l2 2'])
      + tile(['pmr','إرخاء عضلي','استرخاء متدرّج','M4 12h16M6 8h12M8 16h8'])
      + '</div>';
    return h;
  }
};
SC.dbtModule = {
  title:function(p){ return MODS[p.m] || 'DBT'; },
  render:function(p){
    var list = window.DBT_SKILLS.filter(function(s){ return s.module===p.m; });
    var h = '';
    list.forEach(function(s){
      h += '<button class="card" style="width:100%;text-align:start;display:block" onclick="App.go(\'skill\',{id:\''+s.id+'\'})">'
        + '<div style="font-weight:700">'+esc(s.title)+'</div><div class="muted small">'+esc(s.sub)+'</div></button>';
    });
    return h;
  }
};
SC.skill = {
  title:function(p){ var s = window.DBT_SKILLS.filter(function(x){ return x.id===p.id; })[0]; return s?s.title:'مهارة'; },
  tts:true,
  render:function(p){
    var s = window.DBT_SKILLS.filter(function(x){ return x.id===p.id; })[0];
    if (!s) return '<div class="card">غير موجود.</div>';
    var h = '<div class="card"><div class="tiny">'+esc(MODS[s.module])+'</div><h2 style="margin:4px 0 2px">'+esc(s.title)+'</h2>'
      + '<div class="muted small">'+esc(s.sub)+'</div></div>';
    h += '<div class="card"><h3>الخطوات</h3><ol style="padding-inline-start:1.1em">';
    s.steps.forEach(function(x){ h += '<li style="margin-bottom:10px;line-height:1.8">'+esc(x)+'</li>'; });
    h += '</ol></div>';
    if (s.note) h += '<div class="callout">'+esc(s.note)+'</div>';
    h += '<button class="btn btn-ghost btn-block btn-sm" onclick="App.speakSkill(\''+s.id+'\')">اسمع المهارة</button>';
    return h;
  }
};

/* ================= التنفس ================= */
SC.breathing = {
  title:'تمرين تنفس',
  render:function(p){
    if (p.id){
      var b = window.BREATHING.filter(function(x){ return x.id===p.id; })[0] || window.BREATHING[0];
      return '<div class="card"><h3 style="margin-bottom:2px">'+esc(b.name)+'</h3><div class="muted small">'+esc(b.sub)+'</div></div>'
        + '<div class="card"><div class="breathe-wrap">'
        + '<div class="breathe-circle" id="bCircle">استعد</div>'
        + '<div class="breathe-count" id="bCount">0</div>'
        + '<div class="tiny" id="bPhase">دورة ٠ من '+b.cycles+'</div>'
        + '<div class="btn-row" style="margin-top:16px;width:100%">'
        + '<button class="btn btn-primary" style="flex:1" onclick="App.startBreath(\''+b.id+'\')">ابدأ</button>'
        + '<button class="btn btn-ghost" style="flex:1" onclick="App.stopBreath()">إيقاف</button></div>'
        + '</div></div>'
        + '<div class="callout">تنفّس من الأنف بهدوء، ومن الفم في الزفير. لا تصل إلى حد الدوخة؛ إن شعرت بضيق توقف وعُد إلى تنفسك الطبيعي.</div>';
    }
    var h = '<div class="card"><h3 style="margin-bottom:4px">اختر نمطًا</h3><p class="muted small" style="margin-bottom:0">دقيقتان كافيتان لخفض التوتر الحاد.</p></div>';
    window.BREATHING.forEach(function(b){
      h += '<button class="card" style="width:100%;text-align:start;display:block" onclick="App.go(\'breathing\',{id:\''+b.id+'\'})">'
        + '<div style="font-weight:700">'+esc(b.name)+'</div><div class="muted small">'+esc(b.sub)+'</div></button>';
    });
    h += '<div class="callout">التنفس لا يعالج السبب، لكنه ينزل بك من ذروة الانفعال إلى درجة يمكنك فيها التفكير.</div>';
    return h;
  }
};

/* ================= الإرخاء العضلي ================= */
var pmrIdx = 0;
SC.pmr = {
  title:'إرخاء عضلي',
  render:function(){
    var steps = window.PMR_STEPS;
    if (pmrIdx >= steps.length){
      return '<div class="card teal center"><h3 style="color:#fff">أكملت التمرين</h3>'
        + '<p style="color:#D8F0EC">خذ نفسًا عميقًا، ولاحظ الفرق في جسمك.</p></div>'
        + '<button class="btn btn-primary btn-block" onclick="App.pmrReset()">إعادة التمرين</button>';
    }
    var s = steps[pmrIdx];
    var pct = Math.round(pmrIdx/steps.length*100);
    return '<div class="card"><div class="row between"><div class="tiny">خطوة '+(pmrIdx+1)+' من '+steps.length+'</div>'
      + '<span class="badge">'+pct+'٪</span></div>'
      + '<div class="bar" style="margin:8px 0 16px"><i style="width:'+pct+'%"></i></div>'
      + '<h2 style="margin-bottom:8px">'+esc(s.m)+'</h2>'
      + '<p style="font-size:1.05em;line-height:1.9">'+esc(s.how)+'</p></div>'
      + '<div class="btn-row"><button class="btn btn-primary" style="flex:1" onclick="App.pmrNext()">تم، التالي</button>'
      + '<button class="btn btn-ghost" onclick="App.pmrReset()">من البداية</button></div>'
      + '<div class="callout">شدّ بدرجة مريحة فقط، بلا ألم. الهدف ملاحظة الفرق بين الشد والارتخاء.</div>';
  }
};

/* ================= الدعم ================= */
SC.support = { title:'أدوات الدعم', render:function(){ return SC.tools.render(); } };

var gIdx = 0;
SC.grounding = {
  title:'تأريض ٥-٤-٣-٢-١',
  render:function(){
    var steps = window.GROUNDING;
    if (gIdx >= steps.length){
      return '<div class="card teal center"><h3 style="color:#fff">عدت إلى اللحظة</h3><p style="color:#D8F0EC">خذ نفسًا، واشرب ماء، ولاحظ أنك هنا الآن.</p></div>'
        + '<button class="btn btn-primary btn-block" onclick="App.gReset()">مرة أخرى</button>';
    }
    var s = steps[gIdx];
    return '<div class="card"><div class="tiny">خطوة '+(gIdx+1)+' من '+steps.length+'</div>'
      + '<h2 style="margin:8px 0;font-size:1.6em">'+s.n+' — '+esc(s.sense)+'</h2>'
      + '<p class="muted">'+esc(s.hint)+'</p></div>'
      + '<button class="btn btn-primary btn-block" onclick="App.gNext()">تم</button>'
      + '<div class="callout">التأريض مفيد عند الانفصال أو الهلع أو الأفكار المتسارعة. لا تحاول أن يكون مثاليًا، فقط لاحظ.</div>';
  }
};

SC.gratitude = {
  title:'سجل الامتنان',
  render:function(){
    var s = st();
    var h = '<div class="card"><h3 style="margin-bottom:4px">ثلاثة أشياء اليوم</h3>'
      + '<p class="muted small" style="margin-bottom:0">ليس تجاهلًا للألم، بل تدريب الانتباه على ما هو موجود أيضًا.</p></div>';
    h += '<div class="card">'
      + '<label class="field"><span class="lbl">١</span><input id="g1" type="text"></label>'
      + '<label class="field"><span class="lbl">٢</span><input id="g2" type="text"></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">٣</span><input id="g3" type="text"></label>'
      + '</div><button class="btn btn-primary btn-block" onclick="App.saveGrat()">حفظ</button>';
    var list = E.arr(s.gratitude).slice().reverse();
    if (list.length){
      h += '<div class="section-title">السجل</div>';
      list.slice(0,14).forEach(function(g){
        h += '<div class="card tight"><div class="tiny">'+esc(E.fmtD(g.date))+'</div>'
          + '<ul style="margin:6px 0 0;padding-inline-start:1.1em">'+g.items.map(function(i){ return '<li>'+esc(i)+'</li>'; }).join('')+'</ul></div>';
      });
    }
    return h;
  }
};

SC.feelings = {
  title:'دفتر المشاعر',
  render:function(){
    var s = st();
    var h = '<div class="card"><h3 style="margin-bottom:4px">سمّ الشعور بدقة</h3>'
      + '<p class="muted small" style="margin-bottom:0">«سيء» ليست شعورًا. التسمية الدقيقة تقلّل شدته.</p></div>';
    h += '<div class="card">'
      + '<label class="field"><span class="lbl">الشعور</span><input id="flName" type="text" placeholder="مثال: إحباط، خجل، وحدة، قلق"></label>'
      + '<label class="field"><span class="lbl">شدته (١-١٠)</span><div class="range-wrap"><input id="flInt" type="range" min="1" max="10" value="5" oninput="App.upd(\'flInt\',\'flIntVal\')"><span class="range-val" id="flIntVal">5</span></div></label>'
      + '<label class="field"><span class="lbl">ما أطلقه</span><input id="flTrig" type="text" placeholder="موقف أو فكرة"></label>'
      + '<label class="field" style="margin-bottom:0"><span class="lbl">ما ساعدني</span><textarea id="flHelp" placeholder="ما فعلته وساعد، ولو قليلًا"></textarea></label>'
      + '</div><button class="btn btn-primary btn-block" onclick="App.saveFeeling()">حفظ</button>';
    var list = E.arr(s.feelings).slice().reverse();
    if (list.length){
      h += '<div class="section-title">السجل</div>';
      list.slice(0,20).forEach(function(f){
        h += '<div class="card tight"><div class="row between"><div class="grow">'
          + '<div style="font-weight:600">'+esc(f.name)+' <span class="badge">'+f.intensity+'/10</span></div>'
          + '<div class="tiny">'+esc(E.fmtD(f.date))+(f.trigger?' · '+esc(f.trigger):'')+'</div>'
          + (f.help?'<div class="small muted" style="margin-top:4px">ساعدني: '+esc(f.help)+'</div>':'')
          + '</div><button class="icon-btn" onclick="App.delFeeling(\''+f.id+'\')"><svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg></button></div></div>';
      });
    }
    return h;
  }
};

SC.audio = {
  title:'المكتبة الصوتية',
  render:function(){
    var h = '<div class="card"><h3 style="margin-bottom:4px">تمارين مسموعة</h3>'
      + '<p class="muted small" style="margin-bottom:0">تُقرأ بصوت الجهاز، وتعمل بدون إنترنت.</p></div>';
    window.SOUND_SCRIPTS.forEach(function(a){
      h += '<button class="card" style="width:100%;text-align:start;display:block" onclick="App.go(\'audioPlay\',{id:\''+a.id+'\'})">'
        + '<div class="row between"><div><div style="font-weight:700">'+esc(a.title)+'</div>'
        + '<div class="muted small">'+esc(a.sub)+'</div></div>'
        + '<svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:none;stroke:var(--teal);stroke-width:2"><path d="M8 5l11 7-11 7z"/></svg></div></button>';
    });
    h += '<div class="callout">إن لم يعمل الصوت، تأكد من تثبيت صوت عربي في إعدادات الجهاز (النص إلى كلام). التمارين مكتوبة كاملة، ويمكنك قراءتها.</div>';
    return h;
  }
};
SC.audioPlay = {
  title:function(p){ var a = window.SOUND_SCRIPTS.filter(function(x){ return x.id===p.id; })[0]; return a?a.title:'صوت'; },
  render:function(p){
    var a = window.SOUND_SCRIPTS.filter(function(x){ return x.id===p.id; })[0];
    if (!a) return '<div class="card">غير موجود.</div>';
    var paras = a.text.split('\n').filter(function(x){ return x.trim(); }).map(function(x){ return '<p>'+esc(x)+'</p>'; }).join('');
    return '<div class="card"><h3 style="margin-bottom:2px">'+esc(a.title)+'</h3><div class="muted small">'+esc(a.sub)+'</div>'
      + '<div class="btn-row" style="margin-top:14px"><button class="btn btn-primary" style="flex:1" onclick="App.playAudio(\''+a.id+'\')">اسمع</button>'
      + '<button class="btn btn-ghost" style="flex:1" onclick="App.stopSpeak()">إيقاف</button></div></div>'
      + '<div class="card article">'+paras+'</div>';
  }
};

/* ================= App API: CBT/DBT ================= */
A.toggleChip = function(el){
  el.classList.toggle('on');
};
A.saveThought = function(){
  var s = E.S;
  var dis = [];
  document.querySelectorAll('#tDis .chip.on').forEach(function(c){ dis.push(c.dataset.id); });
  var rec = {
    id: E.uid(), date: E.today(), ts: Date.now(),
    situation: $('tSit').value.trim(), thought: $('tThought').value.trim(),
    before: +$('tBefore').value, after: +$('tAfter').value,
    distortions: dis, for: $('tFor').value.trim(), against: $('tAgainst').value.trim(),
    balanced: $('tBal').value.trim()
  };
  if (!rec.situation && !rec.thought){ E.toast('اكتب الموقف أو الفكرة أولًا'); return; }
  s.thoughts.push(rec); E.saveNow(); E.toast('تم حفظ السجل');
  E.replace('thoughtView', {id: rec.id});
};
A.speakThought = function(id){
  var t = E.arr(E.S.thoughts).filter(function(x){ return x.id===id; })[0];
  if (!t) return;
  E.speak('الموقف: '+t.situation+'. الفكرة: '+t.thought+'. الفكرة المتوازنة: '+t.balanced);
};
A.delThought = function(id){
  var s = E.S; s.thoughts = s.thoughts.filter(function(x){ return x.id!==id; });
  E.saveNow(); E.back(); E.toast('تم الحذف');
};
A.saveSituation = function(){
  var s = E.S;
  var rec = { id:E.uid(), date:E.today(), situation:$('sSit').value.trim(), feeling:$('sFeel').value.trim(),
    behavior:$('sBeh').value.trim(), alt:$('sAlt').value.trim() };
  if (!rec.situation){ E.toast('اكتب الموقف أولًا'); return; }
  s.situations.push(rec); E.saveNow(); E.paint(); E.toast('تم الحفظ');
};
A.saveStress = function(){
  var s = E.S;
  s.stability.stressPlan = { stress:$('pStress').value, inCtrl:$('pIn').value, outCtrl:$('pOut').value, step:$('pStep').value, who:$('pWho').value };
  E.saveNow(); E.toast('تم حفظ الخطة');
};
A.addCard = function(){
  var v = $('cardNew').value.trim(); if (!v) return;
  E.S.cards.push({ id:E.uid(), text:v, custom:true });
  E.saveNow(); E.paint();
};
A.delCard = function(id){
  E.S.cards = E.S.cards.filter(function(c){ return c.id!==id; });
  E.saveNow(); E.paint();
};
A.speakSkill = function(id){
  var s = window.DBT_SKILLS.filter(function(x){ return x.id===id; })[0];
  if (!s) return;
  E.speak(s.title+'. '+s.sub+'. '+s.steps.join('. ')+'. '+(s.note||''));
};

/* breathing engine */
var brTimer = null, brRunning = false;
A.startBreath = function(id){
  A.stopBreath();
  var b = window.BREATHING.filter(function(x){ return x.id===id; })[0];
  if (!b) return;
  var phases = [];
  if (b.inhale) phases.push({n:'شهيق', d:b.inhale, cls:'in'});
  if (b.hold1) phases.push({n:'احبس', d:b.hold1, cls:'in'});
  if (b.exhale) phases.push({n:'زفير', d:b.exhale, cls:''});
  if (b.hold2) phases.push({n:'احبس', d:b.hold2, cls:''});
  var pi = 0, left = phases[0].d, cyc = 0;
  brRunning = true;
  var circle = $('bCircle'), count = $('bCount'), ph = $('bPhase');
  function apply(){
    if (!document.getElementById('bCircle')){ clearInterval(brTimer); brTimer = null; brRunning = false; return; }
    circle = $('bCircle'); count = $('bCount'); ph = $('bPhase');
    if (!circle) { clearInterval(brTimer); brTimer=null; brRunning=false; return; }
    circle.textContent = phases[pi].n;
    circle.classList.toggle('in', phases[pi].cls === 'in');
    circle.style.transitionDuration = phases[pi].d + 's';
    count.textContent = left;
    ph.textContent = 'دورة ' + cyc + ' من ' + b.cycles;
  }
  apply();
  brTimer = setInterval(function(){
    left--;
    if (left <= 0){
      pi++;
      if (pi >= phases.length){ pi = 0; cyc++; }
      if (cyc >= b.cycles){
        A.stopBreath();
        var c2 = $('bCircle'); if (c2){ c2.textContent = 'تم'; c2.classList.remove('in'); }
        var ct = $('bCount'); if (ct) ct.textContent = '✓';
        var p2 = $('bPhase'); if (p2) p2.textContent = 'أكملت ' + b.cycles + ' دورات';
        E.S.skills.breathing = (E.S.skills.breathing||0)+1; E.saveNow();
        E.toast('أحسنت، أكملت التمرين');
        return;
      }
      left = phases[pi].d;
      if (brRunning) apply();
      return;
    }
    if (brRunning) apply();
  }, 1000);
};
A.stopBreath = function(){
  brRunning = false;
  if (brTimer){ clearInterval(brTimer); brTimer = null; }
};

A.pmrNext = function(){ pmrIdx++; if (pmrIdx >= window.PMR_STEPS.length){ E.S.skills.pmr=(E.S.skills.pmr||0)+1; E.saveNow(); } E.paint(); };
A.pmrReset = function(){ pmrIdx = 0; E.paint(); };
A.gNext = function(){ gIdx++; if (gIdx >= window.GROUNDING.length){ E.S.skills.grounding=(E.S.skills.grounding||0)+1; E.saveNow(); } E.paint(); };
A.gReset = function(){ gIdx = 0; E.paint(); };

A.saveGrat = function(){
  var items = [$('g1').value.trim(), $('g2').value.trim(), $('g3').value.trim()].filter(Boolean);
  if (!items.length){ E.toast('اكتب شيئًا واحدًا على الأقل'); return; }
  E.S.gratitude.push({ id:E.uid(), date:E.today(), items:items });
  E.saveNow(); E.paint(); E.toast('تم الحفظ');
};
A.saveFeeling = function(){
  var name = $('flName').value.trim();
  if (!name){ E.toast('اكتب الشعور'); return; }
  E.S.feelings.push({ id:E.uid(), date:E.today(), name:name, intensity:+$('flInt').value, trigger:$('flTrig').value.trim(), help:$('flHelp').value.trim() });
  E.saveNow(); E.paint(); E.toast('تم الحفظ');
};
A.delFeeling = function(id){
  E.S.feelings = E.S.feelings.filter(function(f){ return f.id!==id; });
  E.saveNow(); E.paint();
};
A.playAudio = function(id){
  var a = window.SOUND_SCRIPTS.filter(function(x){ return x.id===id; })[0];
  if (!a) return;
  if (E.speak(a.text)){
    E.S.skills.audio = (E.S.skills.audio||0)+1; E.saveNow();
    E.toast('جاري التشغيل');
  }
};
A.stopSpeak = function(){ E.stopSpeak(); E.toast('تم الإيقاف'); };
})();
