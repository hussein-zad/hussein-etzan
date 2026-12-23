/* اتزان — طبقة الويب: تثبيت على الشاشة الرئيسية + عمل بدون إنترنت.
   لا يوجد أي طلب خارجي ولا أي تتبّع. */
(function () {
  'use strict';
  var A = window.App = window.App || {};
  var promptEvent = null;

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    promptEvent = e;
  });

  A.installApp = function () {
    if (promptEvent) { promptEvent.prompt(); promptEvent = null; return; }
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    var steps = isIOS
      ? 'من سفاري: زرار المشاركة ← «إضافة إلى الشاشة الرئيسية» ← إضافة.'
      : 'من كروم: النقط الثلاث أعلى اليمين ← «إضافة إلى الشاشة الرئيسية» ← تثبيت.';
    if (window.EZ && window.EZ.modal) {
      window.EZ.modal('<h3>أضف اتزان للشاشة الرئيسية</h3>'
        + '<p class="small">' + steps + '</p>'
        + '<p class="small muted">بعد كده هيفتح زي أي تطبيق، ويشتغل بدون إنترنت بعد أول مرة.</p>'
        + '<div class="btn-row"><button class="btn btn-primary" onclick="App.closeModal()">تمام</button></div>');
    }
  };
})();
