/* УНИВЕР · Кампус: вход по нику и коду, прогресс учениц.
   Лист «Ученицы»: A — Ник, B — Код доступа (заполняете вы).
   Лист «Прогресс» заполняется сам. */
var KAFEDRY = ['Стратегия','Основы','Инструменты','Логотип','Допечатка','Вёрстка','Виз. концепция','Продвижение','Нейросети'];
var SIZES = [11,5,4,9,6,6,5,7,4];

function sheets_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var st = ss.getSheetByName('Ученицы') || ss.insertSheet('Ученицы');
  if (st.getLastRow() === 0) st.appendRow(['Ник', 'Код доступа', 'Заметка']);
  var pr = ss.getSheetByName('Прогресс') || ss.insertSheet('Прогресс');
  if (pr.getLastRow() === 0) pr.appendRow(['Ник', 'Обновлено', 'Сейчас на кафедре', 'Всего заданий'].concat(KAFEDRY).concat(['Данные (не трогать)']));
  return {st: st, pr: pr};
}
function norm_(s) { return String(s || '').trim().toLowerCase().replace(/^@/, ''); }
function check_(nick, code) {
  var rows = sheets_().st.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (norm_(rows[i][0]) && norm_(rows[i][0]) === norm_(nick) && String(rows[i][1]).trim() === String(code).trim()) return String(rows[i][0]).trim();
  }
  return null;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e) {
  var p = e.parameter || {};
  var nick = check_(p.nick, p.code);
  if (!nick) return out_({ok: false, error: 'Неверный ник или код'});
  var rows = sheets_().pr.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (norm_(rows[i][0]) === norm_(nick)) {
      var data = {}; try { data = JSON.parse(rows[i][rows[0].length - 1] || '{}'); } catch (x) {}
      return out_({ok: true, nick: nick, prog: data});
    }
  }
  return out_({ok: true, nick: nick, prog: {}});
}

function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var b = JSON.parse(e.postData.contents || '{}');
    var nick = check_(b.nick, b.code);
    if (!nick) return out_({ok: false, error: 'Неверный ник или код'});
    var prog = b.prog || {};
    var counts = KAFEDRY.map(function (_, k) {
      var n = 0; for (var key in prog) if (prog[key] && key.indexOf('k' + (k + 1) + '-') === 0) n++; return n;
    });
    var cur = '—';
    for (var k = 0; k < SIZES.length; k++) { if (counts[k] < SIZES[k]) { cur = (k + 1) + '. ' + KAFEDRY[k]; break; } }
    if (cur === '—') cur = 'Все пройдены';
    var total = counts.reduce(function (a, c) { return a + c; }, 0);
    var row = [nick, new Date(), cur, total + ' из 57'].concat(counts.map(function (c, k) { return c + '/' + SIZES[k]; })).concat([JSON.stringify(prog)]);
    var pr = sheets_().pr, rows = pr.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (norm_(rows[i][0]) === norm_(nick)) { pr.getRange(i + 1, 1, 1, row.length).setValues([row]); return out_({ok: true}); }
    }
    pr.appendRow(row); return out_({ok: true});
  } finally { lock.releaseLock(); }
}

/* Запустите один раз вручную: создаст листы и попросит разрешения. */
function setup() { sheets_(); }
