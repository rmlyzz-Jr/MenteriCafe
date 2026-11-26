(function () {
  var URL = 'https://script.google.com/macros/s/AKfycby05d26XpqHga8TSMOjJg6rdtsx80Ioq2YMgjRyxmfSFnQro6HlBp5l1l4729KPJN1y/exec';
  var qs = new URLSearchParams(location.search);
  window.APP_MODE  = qs.get('mode')  || '';
  window.APP_TABLE = qs.get('table') || '';

  var LOCAL = {
    getAttendanceWebAppUrl: function () {
      return Promise.resolve(location.origin + location.pathname);
    }
  };

  function serialize(a) {
    if (a && a.tagName === 'FORM') {
      var f = a.querySelector('input[type=file]');
      var o = { OrderID: (a.OrderID && a.OrderID.value) || '',
                ReplaceProof: (a.ReplaceProof && a.ReplaceProof.value) || '' };
      if (!f || !f.files.length) return Promise.resolve(o);
      return new Promise(function (res, rej) {
        var r = new FileReader();
        r.onload = function () {
          o.fileName = f.files[0].name;
          o.mimeType = f.files[0].type;
          o.base64 = String(r.result).split(',')[1];
          res(o);
        };
        r.onerror = rej;
        r.readAsDataURL(f.files[0]);
      });
    }
    return Promise.resolve(a);
  }

  function call(fn, args) {
    if (LOCAL[fn]) return LOCAL[fn].apply(null, args);
    return Promise.all(args.map(serialize)).then(function (a) {
      return fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ fn: fn, args: a })
      });
    }).then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error); return j.result; });
  }

  function make(ok, fail) {
    return new Proxy({}, { get: function (_, name) {
      if (name === 'withSuccessHandler') return function (f) { return make(f, fail); };
      if (name === 'withFailureHandler') return function (f) { return make(ok, f); };
      if (name === 'withUserObject')     return function () { return make(ok, fail); };
      return function () {
        call(name, [].slice.call(arguments))
          .then(function (r) { if (ok) ok(r); })
          .catch(function (e) { if (fail) fail(e); else console.error(e); });
      };
    }});
  }
  window.google = { script: { run: make(null, null) } };
})();
