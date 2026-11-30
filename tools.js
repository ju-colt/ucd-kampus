/* УНИВЕР · Кампус · инструменты кафедр: тесты, чек-листы, конструкторы.
   Подключается кампусом сам, отдельно в Тильду не вставляется. */
(function(){
if(window.UCDT) return;

/* ================= ДАННЫЕ: ТЕСТЫ ================= */
/* a — номер правильного ответа (с нуля); why — пояснение из лекции; l — лекция */
var QUIZ={
'k5-1':{title:'Постановка задачи', pass:.8, qs:[
{q:'Что такое допечатная подготовка?', o:['Придумывание концепции и идеи макета','Набор действий, которые делают готовый дизайн печатаемым','Настройка печатной машины перед тиражом','Резка, фальцовка и сборка тиража'], a:1,
 why:'На этапе допечатки мы не придумываем дизайн, а приводим файл к таким параметрам, чтобы типография напечатала его без сюрпризов.', l:'Что такое допечатная подготовка'},
{q:'Где в цепочке работы стоит допечатная подготовка?', o:['До исследования и концепции','Между дизайном макета и печатью','После печати, перед резкой','Параллельно с отделкой тиража'], a:1,
 why:'Цепочка: идея → дизайн и вёрстка → допечатная подготовка → печать → резка и отделка.', l:'Что такое допечатная подготовка'},
{q:'Вы отправили в типографию файл с ошибками. Что произойдёт?', o:['Типография обязана сама всё исправить','Типография вернёт файл или напечатает как есть, с дефектами','Ошибки исправит печатная машина','Типография сделает цветопробу бесплатно'], a:1,
 why:'Типография не обязана «чинить» ваш файл. Если допечатка сделана плохо, файл вернут или напечатают как есть.', l:'Что такое допечатная подготовка'},
{q:'В какой цветовой модели работает типография?', o:['RGB','CMYK','HEX','HSB'], a:1,
 why:'CMYK — модель печати. RGB — модель экранов: такие картинки ярче на мониторе, но для печати их переводят в CMYK.', l:'Что такое допечатная подготовка'},
{q:'Что такое вылет (bleed)?', o:['Отступ внутрь макета для текста и логотипа','Дополнительное поле за линией реза, обычно 2–3 мм','Белая рамка вокруг готового изделия','Метка, по которой режут тираж'], a:1,
 why:'В вылет уходит фон или изображение, чтобы при резке по краям не появились белые полосы.', l:'Что такое допечатная подготовка'},
{q:'Зачем нужно поле безопасности?', o:['Чтобы важные элементы — текст, логотип — не срезало при резке','Чтобы фон заходил за линию реза','Чтобы типография могла поставить свой логотип','Чтобы уменьшить расход краски'], a:0,
 why:'Поле безопасности — отступ от края, внутри которого должны стоять текст и логотип. Всё, что ближе к краю, может частично срезаться.', l:'Что такое допечатная подготовка'},
{q:'На какое разрешение изображений обычно ориентируются в стандартной полиграфии?', o:['72 ppi','150 ppi','300 ppi в финальном размере','1200 ppi'], a:2,
 why:'Для стандартной полиграфии ориентир — 300 ppi при финальном размере изображения. Маленькую картинку, растянутую в макете, напечатают мутной.', l:'Что такое допечатная подготовка'},
{q:'Нужно напечатать 50 визиток с разными именами. Какой способ подойдёт лучше всего?', o:['Офсет','Глубокая печать','Цифровая печать','Флексография'], a:2,
 why:'Цифровая печать идёт прямо из файла, без печатных форм: она выгодна на малых тиражах и позволяет персонализацию — разные имена, номера, QR-коды.', l:'Способы печати'},
{q:'Каталог тиражом 3000 экземпляров с фотографиями. Что обычно выбирают?', o:['Офсет','Ризографию','Шёлкографию','Широкоформатную струйную печать'], a:0,
 why:'Офсет даёт стабильный цвет и качественный растр и выгоден на средних и больших тиражах: каталоги, журналы, книги.', l:'Способы печати'},
{q:'С какими цветами лучше всего работает шёлкография?', o:['С плавными растровыми градиентами','С плашечными (spot) цветами','Только с чёрным','С любыми фотографиями без ограничений'], a:1,
 why:'Шёлкография любит плашечные цвета и спецкраски: металлик, флуор, лаки. Сложные растрированные градиенты — не её сильная сторона.', l:'Способы печати'},
{q:'Что из этого типография признает браком?', o:['«Мне не нравится, я представлял иначе»','Цвет не совпал, но его утверждали по монитору','Заказали 1000 экземпляров, получили 900','Лёгкий разнотон в пределах допусков'], a:2,
 why:'Брак — это объективное нарушение технологических норм или согласованных условий: например, меньше экземпляров, чем в договоре. Вкус, «согласование по экрану» и допуски технологии браком не считаются.', l:'Брак в печати'},
{q:'В утверждённом макете нашли опечатку уже в тираже. Кто отвечает?', o:['Типография','Печатник, который запускал машину','Тот, кто согласовывал текст макета','Никто, это допустимо'], a:2,
 why:'Если макет был утверждён заказчиком, опечатка — не брак типографии, а зона ответственности того, кто согласовывал контент.', l:'Брак в печати'},
{q:'Отсутствие вылетов привело к белым полосам по краям. Чья это ответственность?', o:['Типографии','Дизайнера','Заказчика','Поставщика бумаги'], a:1,
 why:'Любой брак из-за несоблюдения требований типографии к макету — RGB, нет вылетов, мелкий кегль, невстроенные шрифты — на дизайнере.', l:'Брак в печати'},
{q:'Как измеряют разницу между эталонным цветом и отпечатком?', o:['На глаз под любой лампой','Показателем ΔE с помощью спектрофотометра','Сравнивают с фото на телефоне','По количеству краски в машине'], a:1,
 why:'ΔE (дельта Е) показывает разницу числом, его считывает спектрофотометр. Ориентир для тиражей уровня «Стандарт» — ΔE не больше 5.', l:'Брак в печати'}
]}
};

/* ================= ОБЩЕЕ ================= */
var CSS="#ucd-k .t-ov{position:fixed;inset:0;z-index:9990;background:var(--green);overflow:auto;-webkit-overflow-scrolling:touch}"+
"#ucd-k .t-in{max-width:760px;margin:0 auto;padding:clamp(18px,4vw,48px) clamp(16px,4vw,32px) 64px}"+
"#ucd-k .t-top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:32px}"+
"#ucd-k .t-back{background:none;border:0;color:var(--gold2);font:inherit;font-size:15px;cursor:pointer;padding:8px 0;display:inline-flex;gap:10px;align-items:center}"+
"#ucd-k .t-back:hover{color:var(--milk)}"+
"#ucd-k .t-cnt{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:rgba(237,237,237,.7)}"+
"#ucd-k .t-kick{font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold2);margin-bottom:8px}"+
"#ucd-k .t-h{font-family:var(--serif);font-weight:400;font-size:clamp(34px,6vw,52px);line-height:1.15;margin:0 0 24px;-webkit-text-stroke:1.2px currentColor;paint-order:stroke fill;word-spacing:.35em;color:var(--milk)}"+
"#ucd-k .t-bar{height:2px;background:rgba(165,131,80,.3);margin-bottom:40px}#ucd-k .t-bar i{display:block;height:100%;background:var(--gold);transition:width .35s}"+
"#ucd-k .t-q{font-size:clamp(20px,3vw,24px);line-height:1.4;font-weight:400;margin:0 0 24px;color:var(--milk)}"+
"#ucd-k .t-opts{display:grid;gap:12px;margin:0 0 24px;padding:0;list-style:none}"+
"#ucd-k .t-opt{width:100%;text-align:left;background:rgba(237,237,237,.04);border:1px solid rgba(165,131,80,.55);color:var(--milk);font:inherit;font-size:17px;line-height:1.45;padding:16px 20px;cursor:pointer;display:flex;gap:16px;align-items:flex-start;transition:background .2s,border-color .2s}"+
"#ucd-k .t-opt:hover:not([disabled]){background:rgba(165,131,80,.14);border-color:var(--gold)}"+
"#ucd-k .t-opt b{font-weight:400;flex:0 0 26px;height:26px;border:1px solid var(--gold);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;color:var(--gold2);margin-top:1px}"+
"#ucd-k .t-opt[disabled]{cursor:default}"+
"#ucd-k .t-opt.ok{border-color:#8fb07a;background:rgba(143,176,122,.14)}#ucd-k .t-opt.ok b{background:#8fb07a;border-color:#8fb07a;color:var(--green)}"+
"#ucd-k .t-opt.no{border-color:#c98a6a;background:rgba(201,138,106,.12)}#ucd-k .t-opt.no b{background:#c98a6a;border-color:#c98a6a;color:var(--green)}"+
"#ucd-k .t-why{border-left:2px solid var(--gold);padding:4px 0 4px 18px;margin:0 0 32px;font-size:16px;line-height:1.55;color:rgba(237,237,237,.9)}"+
"#ucd-k .t-why strong{display:block;font-weight:500;margin-bottom:6px;color:var(--milk)}#ucd-k .t-why em{display:block;font-style:normal;color:var(--gold2);font-size:14px;margin-top:8px}"+
"#ucd-k .t-res{text-align:center;padding:24px 0}#ucd-k .t-score{font-family:var(--serif);font-size:clamp(64px,12vw,96px);line-height:1;color:var(--gold2);margin:8px 0 16px;-webkit-text-stroke:1.2px currentColor;paint-order:stroke fill}"+
"#ucd-k .t-res p{font-size:18px;max-width:520px;margin:0 auto 32px;color:rgba(237,237,237,.9)}"+
"#ucd-k .t-acts{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}"+
"#ucd-k .t-miss{text-align:left;margin:40px 0 0;padding:0;list-style:none;border-top:1px solid rgba(165,131,80,.45)}"+
"#ucd-k .t-miss li{padding:16px 0;border-bottom:1px solid rgba(165,131,80,.25);font-size:16px}#ucd-k .t-miss span{display:block;color:var(--gold2);font-size:14px;margin-top:4px}"+
"#ucd-k .t-miss h4{font-size:14px;letter-spacing:.14em;text-transform:uppercase;font-weight:500;color:var(--gold2);margin:24px 0 8px}"+
"@media(max-width:600px){#ucd-k .t-opt{font-size:16px;padding:14px 16px}#ucd-k .t-acts .k-btn{width:100%;justify-content:center}}";

function el(h){var d=document.createElement('div'); d.innerHTML=h; return d.firstChild;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function nb(s){return String(s).replace(/(^|[\s«(])([а-яёА-ЯЁ]{1,2})\s/g,'$1$2 ');}
var ABC='АБВГД';
function shuffle(a){a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;} return a;}
function plural(n,a,b,c){n=Math.abs(n)%100; var m=n%10; if(n>10&&n<20)return c; if(m>1&&m<5)return b; if(m==1)return a; return c;}

function overlay(ctx){
  var root=ctx.root||document.getElementById('ucd-k');
  if(!document.getElementById('ucdt-css')){var s=document.createElement('style'); s.id='ucdt-css'; s.textContent=CSS; document.head.appendChild(s);}
  var ov=el('<div class="t-ov" role="dialog" aria-modal="true"><div class="t-in"></div></div>');
  root.appendChild(ov); document.documentElement.style.overflow='hidden';
  function close(){ ov.remove(); document.documentElement.style.overflow=''; if(ctx.onClose) ctx.onClose(); }
  function onKey(e){ if(e.key==='Escape'){ document.removeEventListener('keydown',onKey); close(); } }
  document.addEventListener('keydown',onKey);
  return {box:ov.firstChild, ov:ov, close:function(){document.removeEventListener('keydown',onKey); close();}};
}
function top(o,ctx,right){
  return '<div class="t-top"><button class="t-back" type="button" data-x>←&nbsp;К кафедре</button><span class="t-cnt">'+(right||'')+'</span></div>'+
    '<div class="t-kick">'+esc(ctx.kicker||'')+'</div>';
}

/* ================= ТЕСТ ================= */
function quiz(id,ctx){
  var Q=QUIZ[id]; if(!Q) return false;
  var o=overlay(ctx), box=o.box, i=0, right=0, miss=[];
  var qs=Q.qs.map(function(q){ var idx=shuffle(q.o.map(function(_,k){return k;})); return {q:q.q,o:idx.map(function(k){return q.o[k];}),a:idx.indexOf(q.a),why:q.why,l:q.l}; });
  function bind(){ var x=box.querySelector('[data-x]'); if(x) x.onclick=o.close; }
  function step(){
    var q=qs[i];
    box.innerHTML=top(o,ctx,'Вопрос '+(i+1)+' из '+qs.length)+
      '<h2 class="t-h">'+esc(nb(Q.title))+'</h2><div class="t-bar"><i style="width:'+(i/qs.length*100)+'%"></i></div>'+
      '<p class="t-q">'+esc(nb(q.q))+'</p><ul class="t-opts">'+q.o.map(function(t,k){return '<li><button class="t-opt" type="button" data-k="'+k+'"><b>'+ABC[k]+'</b><span>'+esc(nb(t))+'</span></button></li>';}).join('')+'</ul><div data-after></div>';
    bind();
    [].forEach.call(box.querySelectorAll('[data-k]'),function(b){ b.onclick=function(){
      var k=+b.getAttribute('data-k'), ok=k===q.a;
      [].forEach.call(box.querySelectorAll('[data-k]'),function(x){ x.disabled=true; var kk=+x.getAttribute('data-k'); if(kk===q.a) x.classList.add('ok'); else if(kk===k) x.classList.add('no'); });
      if(ok) right++; else miss.push(q);
      var last=i===qs.length-1;
      box.querySelector('[data-after]').innerHTML='<div class="t-why"><strong>'+(ok?'Верно.':'Не совсем.')+'</strong>'+esc(nb(q.why))+(q.l?'<em>Лекция: «'+esc(q.l)+'»</em>':'')+'</div>'+
        '<button class="k-btn" type="button" data-next>'+(last?'Результат':'Следующий вопрос')+'</button>';
      var n=box.querySelector('[data-next]'); n.onclick=function(){ i++; if(i<qs.length) step(); else result(); o.ov.scrollTop=0; };
      n.focus({preventScroll:true});
    };});
  }
  function result(){
    var pct=right/qs.length, pass=pct>=Q.pass;
    if(pass&&ctx.onPass) ctx.onPass();
    var need=Math.ceil(Q.pass*qs.length);
    var lects={}; miss.forEach(function(q){ if(q.l) lects[q.l]=1; });
    box.innerHTML=top(o,ctx,'Результат')+'<h2 class="t-h">'+esc(nb(Q.title))+'</h2><div class="t-bar"><i style="width:100%"></i></div>'+
      '<div class="t-res"><div class="t-score">'+right+' / '+qs.length+'</div>'+
      (pass?'<p>Тест зачтён. Задание отмечено выполненным'+(miss.length?', а ниже вопросы, к которым стоит вернуться.':'.')+'</p>'
           :'<p>Для зачёта нужно '+need+' '+plural(need,'правильный ответ','правильных ответа','правильных ответов')+'. Перечитайте лекции ниже и пройдите тест ещё раз: вопросы и ответы перемешаются.</p>')+
      '<div class="t-acts">'+(pass?'<button class="k-btn" type="button" data-x2>Вернуться на кафедру</button><button class="k-btn k-btn--ghost" type="button" data-again>Пройти ещё раз</button>'
           :'<button class="k-btn" type="button" data-again>Пройти ещё раз</button><button class="k-btn k-btn--ghost" type="button" data-x2>Вернуться на кафедру</button>')+'</div>'+
      (miss.length?'<ul class="t-miss"><h4>Где были ошибки</h4>'+miss.map(function(q){return '<li>'+esc(nb(q.q))+'<span>Ответ: '+esc(nb(q.o[q.a]))+'</span></li>';}).join('')+'</ul>':'')+
      (!pass&&Object.keys(lects).length?'<ul class="t-miss"><h4>Что перечитать</h4>'+Object.keys(lects).map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul>':'')+
      '</div>';
    bind(); box.querySelector('[data-x2]').onclick=o.close;
    box.querySelector('[data-again]').onclick=function(){ o.close(); quiz(id,ctx); };
  }
  step(); return true;
}

window.UCDT={
  _q:QUIZ,
  has:function(id){ return !!QUIZ[id.replace(/^quiz:/,'')]; },
  open:function(id,ctx){ var p=id.split(':'); if(p[0]==='quiz') return quiz(p[1],ctx||{}); return false; }
};
})();
