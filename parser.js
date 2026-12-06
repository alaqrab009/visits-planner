/* قارئ ملفات الزيارات: يحوّل صفوف Excel أو Word إلى قائمة زيارات (أسبوع + يوم + موقع + ملاحظات) */
(function (root) {
  var AR = '٠١٢٣٤٥٦٧٨٩';

  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[٠-٩]/g, function (c) { return AR.indexOf(c); })
      .replace(/ /g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // W1 / W 1 / Week 1 / الأسبوع 1 / اسبوع1  (مع نص اختياري بعدها)
  var WK = /^(?:w|week|wk|الأسبوع|الاسبوع|أسبوع|اسبوع)\s*[-:#_]?\s*(\d{1,2})(?!\d)\s*[-–—:)\.]?\s*(.*)$/i;

  function weekPrefix(s) {
    var m = WK.exec(s);
    if (!m) return null;
    var n = +m[1];
    if (n < 1 || n > 52) return null;
    var rest = m[2] || '';
    if (/^\(?\s*\d+\s*(زيارات|زيارة|visits?)\s*\)?$/i.test(rest)) rest = '';
    return { n: n, rest: rest };
  }

  function dayIdx(s) {
    s = norm(s).toLowerCase();
    if (!s) return null;
    if (/احد|أحد|sun/.test(s)) return 0;
    if (/[اإ]ثنين|mon/.test(s)) return 1;
    if (/ثلاث|tue/.test(s)) return 2;
    if (/ربع|wed/.test(s)) return 3;
    if (/خميس|thu/.test(s)) return 4;
    if (/^[1-5]$/.test(s)) return +s - 1;
    return null;
  }

  var HDR = [
    ['week', /سبوع|^week$|^w$/i],
    ['day', /^(اليوم|يوم|day)$/i],
    ['date', /تاريخ|date/i],
    ['time', /وقت|ساعة|time/i],
    ['status', /حالة|status|إنجاز|انجاز/i],
    ['photos', /عدد الصور|صور التصريح|photos?|permits?/i],
    ['location', /^(location|full location|الموقع الكامل|الموقع|موقع|مكان|المكان|وصف المهمة|وصف|task description)$/i],
    ['result', /^(نتيجة|result|outcome)/i],
    ['staff', /عدد.*موظف|staff/i],
    ['crew', /عدد.*مقاول|contractors? count|crew/i],
    ['type', /نوع|type|category/i],
    ['contractor', /مقاول|contractor/i],
    ['consultant', /استشاري|إستشاري|consultant/i],
    ['notes', /ملاحظ|تفاصيل|note|remark|وصف/i],
    ['site', /موقع|زيارة|محطة|جهة|عنوان|مهمة|site|location|visit|title|task/i]
  ];

  function mapHeader(row) {
    var m = { week: -1, day: -1, date: -1, time: -1, status: -1, type: -1, contractor: -1, consultant: -1, photos: -1, staff: -1, crew: -1, result: -1, location: -1, notes: -1, site: -1, score: 0 };
    row.forEach(function (cell, i) {
      if (!cell || cell.length > 28 || /\d/.test(cell)) return;
      for (var k = 0; k < HDR.length; k++) {
        var key = HDR[k][0];
        if (m[key] === -1 && HDR[k][1].test(cell)) { m[key] = i; m.score++; break; }
      }
    });
    return m;
  }

  // أسطر ترويسة/تذييل الوثيقة (مثل: Week / Prepared By / Document Control) وليست زيارات
  var JUNK = /^(week|day|date|no\.?|prepared by|reviewed\s*(&|and)?\s*approved by|reviewed by|approved by|document control|business line|oa|form|revision|rev|page(\s*\d+(\s*of\s*\d+)?)?|إعداد|اعداد|مراجعة|اعتماد|رقم الصفحة|ضبط الوثائق)$/i;
  function isJunkRow(cells) {
    var f = cells.map(norm).filter(Boolean);
    return f.length > 0 && f.every(function (c) { return JUNK.test(c); });
  }

  function stripNum(s) {
    return s.replace(/^\s*(?:\d{1,2}\s*[-.)،:–]\s*|[•\-–*▪●]\s*)/, '').trim();
  }

  function typeOf(s) {
    s = norm(s).toLowerCase();
    if (/bbc|بي بي سي|سلوك/.test(s)) return 'bbc';
    if (/ورش|workshop/.test(s)) return 'workshop';
    if (/مقر|\bhq\b|head ?office/.test(s)) return 'hq';
    if (/مستودع|مخزن|warehouse/.test(s)) return 'warehouse';
    if (/سلام|safety/.test(s)) return 'safety';
    if (/مجدول|مجول|جول|tour|scheduled/.test(s)) return 'tour';
    return '';
  }

  function isDoneText(s) {
    return /^(تم|✓|✔|done|yes|نعم|منجز|مكتمل)/i.test(norm(s));
  }

  function parseRows(rawRows, sheetName) {
    var rows = rawRows.map(function (r) { return r.map(norm); }).filter(function (r) { return r.some(function (c) { return c; }) && !isJunkRow(r); });
    var out = [], cur = null, cnt = {}, seq = 0;

    var sn = weekPrefix(norm(sheetName || ''));
    if (sn && !sn.rest) cur = sn.n;

    function place(w, site, notes, dayHint, done, time, ex) {
      if (!site && !notes) return;
      if (!site) { site = notes; notes = ''; }
      if (!w || w < 1 || w > 52) return;
      cnt[w] = cnt[w] || 0;
      var d = (dayHint != null) ? dayHint : [2, 3, 4, 0, 1][Math.min(cnt[w], 4)];
      cnt[w]++;
      ex = ex || {};
      var rec = { week: w, day: d, site: site, location: ex.location || '', notes: notes || '', done: !!done, time: time || '', type: ex.type || '', contractor: ex.contractor || '', consultant: ex.consultant || '', result: ex.result || '', staff: ex.staff || '', crew: ex.crew || '' };
      if (ex.extra && Object.keys(ex.extra).length) rec.extra = ex.extra;
      out.push(rec);
    }

    var hdr = null, hi = -1;
    for (var i = 0; i < Math.min(rows.length, 30); i++) {
      var m = mapHeader(rows[i]);
      if (m.score >= 2 && (m.site >= 0 || m.week >= 0 || m.location >= 0)) { hdr = m; hi = i; break; }
    }

    var r, k;

    function plain(list) {
      for (var q = 0; q < list.length; q++) {
        var cells = list[q].filter(Boolean);
        if (!cells.length) continue;
        var p = weekPrefix(cells[0]);
        if (p) {
          cur = p.n;
          var rest = [p.rest].concat(cells.slice(1)).filter(Boolean);
          if (!rest.length) continue;
          if (rest.length >= 4) rest.forEach(function (x) { place(cur, stripNum(x), ''); });
          else place(cur, stripNum(rest[0]), rest.slice(1).join(' — '));
          continue;
        }
        if (cells.length > 1 && /^\d{1,2}$/.test(cells[0]) && +cells[0] <= 5) cells = cells.slice(1);
        var ww = cur;
        if (ww == null) { ww = Math.floor(seq / 5) + 1; seq++; }
        place(ww, stripNum(cells[0]), cells.slice(1).join(' — '));
      }
    }

    if (!hdr) { plain(rows); return out; }

    plain(rows.slice(0, hi));
    var mapped = {};
    ['week', 'day', 'date', 'time', 'status', 'type', 'contractor', 'consultant', 'photos', 'staff', 'crew', 'result', 'location', 'notes', 'site'].forEach(function (key) { if (hdr[key] >= 0) mapped[hdr[key]] = 1; });
    var hdrRow = rows[hi];
    for (k = hi + 1; k < rows.length; k++) {
      r = rows[k];
      if (mapHeader(r).score >= 2) continue; // رأس جدول مكرر
      var filled = r.filter(Boolean);
      if (filled.length === 1) {
        var only = weekPrefix(filled[0]);
        if (only && !only.rest) { cur = only.n; continue; }
      }
      var w = cur;
      if (hdr.week >= 0 && r[hdr.week]) {
        var wp = weekPrefix(r[hdr.week]);
        if (wp) w = wp.n;
        else if (/^\d{1,2}$/.test(r[hdr.week]) && +r[hdr.week] >= 1 && +r[hdr.week] <= 52) w = +r[hdr.week];
      }
      if (w == null) { w = Math.floor(seq / 5) + 1; seq++; } else { cur = w; }
      var site = hdr.site >= 0 ? r[hdr.site] : '', siteIdx = hdr.site;
      if (hdr.site < 0) {
        for (var c = 0; c < r.length; c++) {
          if (!mapped[c] && r[c]) { site = r[c]; siteIdx = c; break; }
        }
      }
      var extra = {};
      for (var ci = 0; ci < r.length; ci++) {
        if (!mapped[ci] && ci !== siteIdx && r[ci] && hdrRow[ci]) extra[hdrRow[ci]] = r[ci];
      }
      var loc = hdr.location >= 0 ? r[hdr.location] : '';
      if (!site && loc) site = loc;
      var notes = hdr.notes >= 0 ? r[hdr.notes] : '';
      var dh = hdr.day >= 0 ? dayIdx(r[hdr.day]) : null;
      var done = hdr.status >= 0 ? isDoneText(r[hdr.status]) : false;
      var tm = hdr.time >= 0 && /^\d{1,2}:\d{2}$/.test(r[hdr.time]) ? r[hdr.time].padStart(5, '0') : '';
      place(w, stripNum(site || ''), notes, dh, done, tm, {
        type: hdr.type >= 0 ? typeOf(r[hdr.type]) : '',
        contractor: hdr.contractor >= 0 ? r[hdr.contractor] : '',
        consultant: hdr.consultant >= 0 ? r[hdr.consultant] : '',
        extra: extra,
        result: hdr.result >= 0 ? resultOf(r[hdr.result]) : '',
        staff: hdr.staff >= 0 ? r[hdr.staff] : '',
        crew: hdr.crew >= 0 ? r[hdr.crew] : '',
        location: loc
      });
    }
    return out;
  }

  function resultOf(t) {
    t = String(t || '');
    if (/سلب|negative|\bneg\b|✗|⚠/i.test(t)) return 'neg';
    if (/إيجاب|ايجاب|positive|\bpos\b|✓|✅/i.test(t)) return 'pos';
    return '';
  }

  var api = { resultOf: resultOf, isJunkRow: isJunkRow, typeOf: typeOf, norm: norm, weekPrefix: weekPrefix, dayIdx: dayIdx, parseRows: parseRows };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.VisitParser = api;
})(typeof window !== 'undefined' ? window : globalThis);
