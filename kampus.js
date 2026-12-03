/* УНИВЕР · Кампус факультета дизайна и брендинга. Подключается на Тильде одним блоком. */
(function(){
var m=document.getElementById('ucdk-mount');
if(!m){m=document.createElement('div');m.id='ucdk-mount';var s=document.currentScript;(s&&s.parentNode||document.body).insertBefore(m,s||null);}
m.innerHTML="\n\n<div id=\"ucd-k\"><section class=\"k-view k-start\" data-view=\"start\"><div class=\"k-start-in\"><div class=\"k-kicker\">University of Conceptual Design</div><h1 class=\"k-h1 vs\">Факультет дизайна<br>и брендинга</h1><div class=\"k-orn\"><i></i><b>◆</b><i></i></div><figure class=\"k-plate\"><img data-img=\"start\" alt=\"Главный корпус университета\"></figure><p class=\"k-lead\">Девять кафедр, один маршрут. Проходите по порядку, в своём темпе: отмеченные задания сохраняются.</p><form class=\"k-login\" data-login hidden><div class=\"k-login-t\">Вход для учениц</div><input class=\"k-in\" name=\"nick\" placeholder=\"Ваш ник\" autocomplete=\"username\" required><input class=\"k-in\" name=\"code\" placeholder=\"Код доступа\" autocomplete=\"current-password\" required><button class=\"k-btn\" type=\"submit\">Войти</button><div class=\"k-login-msg\" data-login-msg></div></form><div class=\"k-who\" data-who hidden></div><button class=\"k-btn\" type=\"button\" data-enter>Войти в кампус<svg class=\"k-arr\" viewBox=\"0 0 40 12\" aria-hidden=\"true\"><path d=\"M0 6h38M33 1l5 5-5 5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/></svg></button><div class=\"k-continue\" data-continue></div></div></section><section class=\"k-view\" data-view=\"map\" hidden><header class=\"k-bar\"><button class=\"k-link\" type=\"button\" data-go=\"start\"><svg class=\"k-arr\" viewBox=\"0 0 40 12\" aria-hidden=\"true\"><path d=\"M40 6H2M7 1L2 6l5 5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/></svg>Главный корпус</button><div class=\"k-bar-t vs\">Карта кампуса</div><div class=\"k-prog\"><span class=\"k-prog-line\"><i data-total-bar></i></span><span data-total-txt></span></div></header><div class=\"k-scroll\"><div class=\"k-map\" data-map><img class=\"k-map-img\" data-img=\"map\" alt=\"Карта кампуса\"><div class=\"k-vign\"></div><div class=\"k-glows\" data-glows></div><div class=\"k-pins\" data-pins></div></div></div><div class=\"k-vmap\" data-vmap></div><p class=\"k-hint\">Нажмите на здание или табличку, чтобы войти на кафедру</p></section><section class=\"k-view k-dep\" data-view=\"dep\" hidden><header class=\"k-bar\"><button class=\"k-link\" type=\"button\" data-go=\"map\"><svg class=\"k-arr\" viewBox=\"0 0 40 12\" aria-hidden=\"true\"><path d=\"M40 6H2M7 1L2 6l5 5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/></svg>Карта кампуса</button><div class=\"k-bar-t vs\" data-dep-num></div><div class=\"k-prog\"><span class=\"k-prog-line\"><i data-dep-bar></i></span><span data-dep-txt></span></div></header><div class=\"k-bld\"><canvas class=\"k-bld-top\" data-bld-top></canvas><div class=\"k-wall\" data-wall><canvas class=\"k-wall-bg\" data-wall-bg></canvas><div class=\"k-wall-in\"><div class=\"k-wall-kicker\" data-dep-kicker></div><h2 class=\"k-h2 vs\" data-dep-title></h2><p class=\"k-wall-lead\" data-dep-lead></p><div class=\"k-sep\"><i></i><b>◆</b><i></i></div><ol class=\"k-steps\" data-steps></ol></div></div><canvas class=\"k-bld-bot\" data-bld-bot></canvas></div><nav class=\"k-nav\" data-nav></nav></section></div>\n\n<style> #ucd-k{--green:#283224;--green2:#222b1f;--brown:#5B4C3D;--milk:#EDEDED;--paper:#F4EFE8;--gold:#A58350;--gold2:#c9a86a;--ink:#2b2620;--serif:'VenskiSad','Venski Sad One','VenskiSad-One','Venski Sad',Georgia,serif;--sans:'Steppe',Arial,sans-serif;background:var(--green);color:var(--milk);font-family:var(--sans);font-size:16px;line-height:1.55;padding:clamp(10px,2vw,22px);-webkit-font-smoothing:antialiased;min-height:100vh;}#ucd-k .k-view{min-height:calc(100vh - 2*clamp(10px,2vw,22px))}#ucd-k *,#ucd-k *::before,#ucd-k *::after{box-sizing:border-box}#ucd-k [hidden]{display:none!important}#ucd-k button{font-family:inherit;cursor:pointer}#ucd-k .vs,#ucd-k .vsn{font-family:var(--serif);font-weight:400;-webkit-text-stroke:.6px currentColor}#ucd-k .vsn{font-style:normal;display:inline-block;line-height:1;transform:translate(-.03em,.1em)}#ucd-k .k-arr{width:34px;height:11px;flex:0 0 auto;vertical-align:middle}#ucd-k .k-view{border:1px solid rgba(165,131,80,.55);outline:1px solid rgba(165,131,80,.25);outline-offset:5px;padding:clamp(14px,3vw,40px);animation:kfade .45s ease}@keyframes kfade{from{opacity:0}to{opacity:1}}#ucd-k .k-kicker{font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--gold2);text-align:center}#ucd-k .k-h1{color:var(--milk);text-align:center;font-size:clamp(34px,5.4vw,64px);line-height:1.05;margin:14px 0 0}#ucd-k .k-lead{color:rgba(237,237,237,.82);max-width:560px;margin:20px auto;text-align:center}#ucd-k .k-orn,#ucd-k .k-sep{display:flex;align-items:center;justify-content:center;gap:12px;color:var(--gold);margin:16px 0 24px;font-size:10px}#ucd-k .k-orn i,#ucd-k .k-sep i{display:block;width:70px;height:1px;background:var(--gold)}#ucd-k .k-plate{margin:0 auto;max-width:560px}#ucd-k .k-plate img{display:block;width:100%;height:auto;filter:drop-shadow(0 26px 30px rgba(0,0,0,.35))}#ucd-k .k-start-in{text-align:center;max-width:760px;margin:0 auto;padding:10px 0 20px}#ucd-k .k-btn{display:inline-flex;align-items:center;gap:14px;background:var(--gold);color:var(--green);border:0;padding:15px 34px;font-size:14px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;transition:background .25s}#ucd-k .k-btn:hover{background:var(--gold2)}#ucd-k .k-btn--ghost{background:transparent;color:var(--gold2);border:1px solid var(--gold)}#ucd-k .k-link{background:none;border:0;color:var(--gold2);font-size:15px;padding:6px 0;display:inline-flex;align-items:center;gap:10px}#ucd-k .k-link:hover{color:var(--milk)}#ucd-k .k-continue{margin-top:14px}#ucd-k .k-continue button{background:none;border:0;color:var(--gold2);text-decoration:underline;text-underline-offset:4px;font-size:14px}#ucd-k .k-bar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;border-bottom:1px solid rgba(165,131,80,.35);padding-bottom:16px;margin-bottom:26px}#ucd-k .k-bar>.k-link{justify-self:start}#ucd-k .k-bar>.k-prog{justify-self:end}#ucd-k .k-bar-t{font-size:clamp(30px,3.2vw,42px);line-height:1.1;color:var(--milk);text-align:center}#ucd-k .k-prog{display:flex;align-items:center;gap:10px;font-size:13px;color:rgba(237,237,237,.75)}#ucd-k .k-prog-line{display:none}#ucd-k .k-prog-line i{display:block;height:100%;width:0;background:var(--gold);transition:width .6s}#ucd-k .k-scroll{overflow-x:auto;border:1px solid var(--gold);box-shadow:0 0 0 6px var(--green),0 0 0 7px rgba(165,131,80,.45),0 30px 70px rgba(0,0,0,.4)}#ucd-k .k-map{position:relative;width:100%;min-width:900px;aspect-ratio:4445/2481;background:var(--paper);overflow:hidden;container-type:inline-size}#ucd-k .k-map-img{position:absolute;inset:0;width:100%;height:100%;transition:filter .4s}#ucd-k .k-map.is-hover .k-map-img{filter:saturate(.8) brightness(.93)}#ucd-k .k-vign{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 8cqw 1cqw rgba(70,60,45,.18)}#ucd-k .k-glow{position:absolute;border-radius:50%;pointer-events:none;opacity:0;transform:translate(-50%,-50%);transition:opacity .35s;background:radial-gradient(closest-side,rgba(255,240,205,.8),rgba(255,240,205,.25) 60%,rgba(255,240,205,0));mix-blend-mode:screen}#ucd-k .k-glow.on{opacity:1}#ucd-k .k-hit{position:absolute;transform:translate(-50%,-50%);background:transparent;border:0;border-radius:30%}#ucd-k .k-tag{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:.9cqw;background:var(--paper);border:1px solid var(--gold);box-shadow:0 .25cqw .8cqw rgba(40,32,20,.25);padding:.35cqw .9cqw .35cqw .35cqw;white-space:nowrap;cursor:pointer;transition:transform .25s,box-shadow .25s;font-family:var(--sans)}#ucd-k .k-tag:hover,#ucd-k .k-tag.on{transform:translate(-50%,-50%) translateY(-.3cqw);box-shadow:0 .6cqw 1.4cqw rgba(40,32,20,.3)}#ucd-k .k-tag-n{width:2.5cqw;height:2.5cqw;border-radius:50%;background:var(--green);color:var(--gold2);border:1px solid var(--gold);display:flex;align-items:center;justify-content:center;font-size:1.55cqw}#ucd-k .k-tag-t{font-family:var(--serif);-webkit-text-stroke:.6px currentColor;color:var(--green);font-size:1.6cqw;line-height:1;display:inline-block;transform:translateY(.12em)}#ucd-k .k-tag.done .k-tag-n{background:var(--gold);color:var(--green)}#ucd-k .k-tag.cur{border-width:2px}#ucd-k .k-tag.cur .k-tag-n{animation:kpulse 2.2s ease-in-out infinite}#ucd-k .k-tag--gate{border-width:2px}#ucd-k .k-tag--gate .k-tag-n{background:var(--gold);color:var(--green)}@keyframes kpulse{0%,100%{box-shadow:0 0 0 0 rgba(201,168,106,.8)}50%{box-shadow:0 0 0 .7cqw rgba(201,168,106,0)}}#ucd-k .k-hint{display:block;text-align:center;width:100%;font-size:13px;line-height:1;color:rgba(237,237,237,.6);margin:calc(clamp(14px,3vw,40px) + 7px) 0 0}#ucd-k [data-view=map]{padding-bottom:clamp(14px,3vw,40px)}#ucd-k .k-bld{max-width:1120px;margin:0 auto;filter:drop-shadow(0 30px 40px rgba(0,0,0,.35))}#ucd-k .k-bld canvas{display:block;width:100%;height:auto}#ucd-k .k-bld .k-wall-bg{position:absolute;inset:0;width:100%;height:100%}#ucd-k .k-bld.is-loading{opacity:.4;transition:opacity .3s}#ucd-k .k-wall{position:relative;background-size:100% 100%;background-repeat:no-repeat;margin:-1px 0}#ucd-k .k-wall::before{content:'';position:absolute;top:0;bottom:0;left:10.5%;right:10.5%;pointer-events:none;opacity:.55;background:radial-gradient(40% 18% at 30% 12%,rgba(214,190,160,.35),transparent 70%),radial-gradient(35% 14% at 72% 46%,rgba(214,190,160,.3),transparent 70%),radial-gradient(45% 16% at 40% 82%,rgba(214,190,160,.3),transparent 70%)}#ucd-k .k-wall-in{position:relative}#ucd-k .k-wall-in{padding:24px 13.5% 44px;color:var(--ink)}#ucd-k .k-wall-kicker{text-align:center;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--brown);font-weight:600}#ucd-k .k-h2{text-align:center;color:var(--green);font-size:clamp(40px,5vw,64px);line-height:1.05;margin:10px 0 14px}#ucd-k .k-wall-lead{text-align:center;color:#5d5246;font-size:16px;line-height:1.6;margin:0 auto;max-width:560px}#ucd-k .k-sep{margin:26px 0 14px}#ucd-k .k-sep i{width:60px}#ucd-k .k-steps{list-style:none;padding:0;margin:0}#ucd-k .k-step{display:flex;gap:20px;padding:28px 4px;border-bottom:1px solid rgba(165,131,80,.45)}#ucd-k .k-step:last-child{border-bottom:0}#ucd-k .k-check{flex:0 0 42px;width:42px;height:42px;border-radius:50%;border:1.5px solid var(--gold);background:rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;line-height:1;margin-top:1px;transition:background .2s;padding:0}#ucd-k .k-check::after{content:attr(data-n);display:inline-block;color:var(--brown);font-family:var(--serif);-webkit-text-stroke:.6px currentColor;font-size:24px;line-height:1;transform:translate(-.03em,.1em)}#ucd-k .k-step.done .k-check{background:var(--green);border-color:var(--green)}#ucd-k .k-step.done .k-check::after{content:'✓';color:var(--gold2);font-family:var(--sans);-webkit-text-stroke:0;font-size:18px;transform:none}#ucd-k .k-step-b{flex:1;min-width:0}#ucd-k .k-step-t{font-family:var(--serif);-webkit-text-stroke:.5px currentColor;color:var(--green);font-size:32px;line-height:1.1}#ucd-k .k-step-task{color:#4e453b;font-size:15.5px;line-height:1.55;margin:8px 0 14px}#ucd-k .k-badges{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}#ucd-k .k-badge{font-size:12px;padding:3px 10px;border:1px solid rgba(165,131,80,.7);color:var(--brown)}#ucd-k .k-badge--r{background:var(--gold);color:#fff;border-color:var(--gold)}#ucd-k .k-acts{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center}#ucd-k .k-acts .k-btn{padding:9px 16px;font-size:13px;letter-spacing:.02em;text-transform:none;font-weight:500;background:var(--green);color:var(--milk)}#ucd-k .k-acts .k-btn:hover{background:#34412f}#ucd-k .k-acts .k-btn[aria-disabled=true]{cursor:default}#ucd-k .k-lect-t{background:none;border:0;color:var(--brown);font-size:14px;padding:4px 0;text-decoration:underline;text-underline-offset:3px}#ucd-k .k-lect{list-style:none;padding:14px 0 0;margin:0;font-size:14.5px;color:#4e453b}#ucd-k .k-lect li{padding:4px 0 4px 18px;position:relative}#ucd-k .k-lect a{color:inherit;text-decoration:underline;text-decoration-color:rgba(165,131,80,.6);text-underline-offset:3px}#ucd-k .k-lect a:hover{color:var(--green);text-decoration-color:var(--gold)}#ucd-k .k-lect li::before{content:'◆';position:absolute;left:0;top:5px;font-size:7px;color:var(--gold)}#ucd-k .k-step.final{background:rgba(165,131,80,.12);border:1px solid var(--gold);padding:26px 20px;margin-top:12px}#ucd-k .k-nav{display:flex;justify-content:space-between;gap:12px;margin:32px auto 0;max-width:1120px;flex-wrap:wrap}@media (max-width:700px){#ucd-k .k-bar{grid-template-columns:1fr auto}#ucd-k .k-bar-t{grid-column:1 / -1;grid-row:1;font-size:30px}#ucd-k .k-wall-in{padding-top:10px;padding-bottom:26px}#ucd-k .k-h2{font-size:34px}#ucd-k .k-wall-lead{font-size:13.5px;line-height:1.5}#ucd-k .k-step{gap:12px;padding:20px 0}#ucd-k .k-step-t{font-size:24px}#ucd-k .k-step-task{font-size:13.5px;margin:6px 0 10px}#ucd-k .k-check{flex-basis:32px;width:32px;height:32px}#ucd-k .k-check::after{font-size:19px}#ucd-k .k-acts .k-btn{font-size:12px;padding:8px 12px}#ucd-k .k-badge{font-size:11px}#ucd-k .k-prog-line{width:80px}#ucd-k .k-nav .k-btn{font-size:11px;padding:12px 16px;letter-spacing:.08em}}#ucd-k .k-vmap{display:none}\n@media (max-width:700px){\n#ucd-k .k-scroll{display:none}\n#ucd-k .k-hint{display:none}\n#ucd-k .k-vmap{display:block;padding:4px 0 10px}\n#ucd-k .v-row{display:flex;align-items:center;gap:12px;cursor:pointer;-webkit-tap-highlight-color:transparent}\n#ucd-k .v-row.r{flex-direction:row-reverse}\n#ucd-k .v-bld{flex:0 0 52%;position:relative}\n#ucd-k .v-bld canvas,#ucd-k .v-bld .v-img{display:block;width:100%;height:auto;filter:drop-shadow(0 14px 14px rgba(0,0,0,.35))}\n#ucd-k .v-tag{flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:8px}\n#ucd-k .v-row.r .v-tag{align-items:flex-end;text-align:right}\n#ucd-k .v-n{width:36px;height:36px;border-radius:50%;border:1.5px solid var(--gold);color:var(--gold2);display:flex;align-items:center;justify-content:center;font-family:var(--serif);-webkit-text-stroke:.6px currentColor;font-size:21px;line-height:1}\n#ucd-k .v-n span{display:inline-block;transform:translate(-.03em,.1em)}\n#ucd-k .v-row.done .v-n{background:var(--gold);color:var(--green)}\n#ucd-k .v-row.cur .v-n{animation:kpulse2 2.2s ease-in-out infinite}\n@keyframes kpulse2{0%,100%{box-shadow:0 0 0 0 rgba(201,168,106,.7)}50%{box-shadow:0 0 0 9px rgba(201,168,106,0)}}\n#ucd-k .v-t{font-family:var(--serif);-webkit-text-stroke:.6px currentColor;color:var(--milk);font-size:25px;line-height:1.05}\n#ucd-k .v-p{font-size:12.5px;color:rgba(237,237,237,.6)}\n#ucd-k .v-path{display:block;width:100%;height:64px;margin:2px 0}\n#ucd-k .v-path path{fill:none;stroke:var(--gold);stroke-width:2;stroke-dasharray:2 8;stroke-linecap:round}\n#ucd-k .v-gate .v-bld{flex-basis:52%}\n}\n#ucd-k .k-login{display:grid;gap:12px;max-width:340px;margin:8px auto 0}#ucd-k .k-login-t{font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:var(--gold2)}#ucd-k .k-in{width:100%;min-height:48px;padding:12px 14px;font:16px var(--sans);color:var(--milk);background:rgba(0,0,0,.18);border:1px solid rgba(165,131,80,.6);border-radius:0;outline:none}#ucd-k .k-in:focus{border-color:var(--gold2)}#ucd-k .k-in::placeholder{color:rgba(237,237,237,.45)}#ucd-k .k-login .k-btn{justify-content:center}#ucd-k .k-login-msg{min-height:20px;font-size:14px;color:#e2b47a}#ucd-k .k-who{font-size:14px;color:rgba(237,237,237,.7);margin:-4px 0 18px}#ucd-k .k-who button{background:none;border:0;color:var(--gold2);text-decoration:underline;text-underline-offset:3px;font-size:14px;padding:0 0 0 6px}#ucd-k .k-done{min-height:38px;padding:8px 14px;background:transparent;border:1px solid var(--gold);color:var(--brown);font:500 13px var(--sans);cursor:pointer}#ucd-k .k-done:hover{background:rgba(165,131,80,.15)}#ucd-k .k-done.on{background:var(--gold);color:#fff;border-color:var(--gold)}</style>\n\n";
})();
(function(){
var IMG = {
start:'https://ju-colt.github.io/ucd-kampus/img/01-universitet.webp',
map:'https://ju-colt.github.io/ucd-kampus/img/02-karta.webp',
fac:{
k1:{url:'https://ju-colt.github.io/ucd-kampus/img/03-strategiya.webp', t:575, b:526, pl:6.7, pr:8.11},
k2:{url:'https://ju-colt.github.io/ucd-kampus/img/04-osnovy.webp', t:408, b:501, pl:6.12, pr:5.44},
k3:{url:'https://ju-colt.github.io/ucd-kampus/img/05-instrumenty.webp', t:759, b:587, pl:10.21, pr:6.34},
k4:{url:'https://ju-colt.github.io/ucd-kampus/img/06-logotip.webp', t:723, b:451, pl:6.0, pr:6.0},
k5:{url:'https://ju-colt.github.io/ucd-kampus/img/07-dopechatka.webp', t:696, b:742, pl:6.28, pr:5.56},
k6:{url:'https://ju-colt.github.io/ucd-kampus/img/08-verstka.webp', t:802, b:600, pl:7.0, pr:13.04},
k7:{url:'https://ju-colt.github.io/ucd-kampus/img/09-viz-koncepciya.webp', t:645, b:713, pl:7.47, pr:6.63},
k8:{url:'https://ju-colt.github.io/ucd-kampus/img/10-prodvizhenie.webp', t:558, b:508, pl:6.3, pr:5.6},
k9:{url:'https://ju-colt.github.io/ucd-kampus/img/11-neiroseti.webp', t:763, b:734, pl:7.0, pr:5.69}
}
};
var FONTS = {
venski:'https://ju-colt.github.io/ucd-kampus/fonts/VenskiSad-One.ttf',
steppe:'https://ju-colt.github.io/ucd-kampus/fonts/Steppe-Regular.woff',
steppeMedium:'https://ju-colt.github.io/ucd-kampus/fonts/Steppe-Medium.woff',
steppeSemi:'https://ju-colt.github.io/ucd-kampus/fonts/Steppe-SemiBold.woff'
};
(function(){ var css='';
if(FONTS.venski) css+="@font-face{font-family:'VenskiSad';src:url('"+FONTS.venski+"');font-display:swap}";
if(FONTS.steppe) css+="@font-face{font-family:'Steppe';font-weight:400;src:url('"+FONTS.steppe+"');font-display:swap}";
if(FONTS.steppeMedium) css+="@font-face{font-family:'Steppe';font-weight:500;src:url('"+FONTS.steppeMedium+"');font-display:swap}";
if(FONTS.steppeSemi) css+="@font-face{font-family:'Steppe';font-weight:600;src:url('"+FONTS.steppeSemi+"');font-display:swap}";
if(css){var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);}
})();
var MW=1600, MH=893;
var BLD = {
k1:{tag:[1414,482],  box:[1150,300,1450,545]},
k2:{tag:[1405,189],  box:[1025,40,1450,335]},
k3:{tag:[787,113],   box:[590,35,735,200]},
k4:{tag:[764,423],   box:[630,130,985,465]},
k5:{tag:[144,259],   box:[95,70,470,330]},
k6:{tag:[296,431],   box:[335,190,570,530]},
k7:{tag:[193,686],   box:[120,505,350,700]},
k8:{tag:[585,804],   box:[425,530,745,780]},
k9:{tag:[958,768],   box:[825,550,1090,800]},
gate:{tag:[1340,782],box:[1265,600,1405,770]}
};
var DATA = [
{id:'k1', name:'Кафедра стратегии бренда', short:['Стратегия','бренда'], bld:'temple',
lead:'Бренд — это система, а не логотип. Исследуем аудиторию и конкурентов, собираем платформу бренда, характер, голос и название.',
steps:[
{t:'Введение в идентичность', task:'Разобрать идентичность знакомого бренда', type:'ai', btn:'Практика: разбор бренда', url:'', tool:'form:k1-1',
lect:['Введение в дизайн: от замысла к коммуникации','Айдентика: смысл, структура','Брендинг, айдентика и фирстиль','Динамическая идентичность','Структура визуальной айдентики','Практика анализа идентичности']},
{t:'Исследование и интервью', task:'Составить сценарий интервью с заказчиком и аудиторией', type:'ai', btn:'Конструктор интервью', url:'', tool:'form:k1-2',
lect:['Исследовательский подход в брендинге','Методы сбора информации перед началом проекта','Интервью: как услышать суть, а не просто слова']},
{t:'Целевая аудитория', task:'Описать сегменты аудитории и оцифровать их в таблице', type:'auto', btn:'Конструктор портрета ЦА', url:'', tool:'form:k1-3',
lect:['Анализ целевой аудитории: мотивы, сегменты, цели','Практика: анкеты, квизы и открытые данные','Оцифровка целевой аудитории']},
{t:'Анализ конкурентов', task:'Заполнить карту конкурентов и найти свободное место', type:'auto', btn:'Таблица конкурентов', url:'', tool:'form:k1-4',
lect:['Анализ конкурентов в брендинге']},
{t:'Платформа бренда', task:'Собрать миссию, ценности, позиционирование, УТП и точки контакта', type:'ai', btn:'Конструктор платформы бренда', url:'https://conceptual-university.tilda.ws/platforma-brenda',
lect:['Что такое экосистема бренда','Платформа бренда — назначение, структура, ценности','Разработка платформы бренда: шаг за шагом','Миссия, позиционирование и УТП','Архитектура бренда и точки контакта']},
{t:'Характер и голос бренда', task:'Выбрать роли бренда и описать tone of voice', type:'ai', btn:'Конструктор характера', url:'', tool:'form:k1-6',
lect:['Роли бренда: как выбрать характер','Tone of Voice — как оживить бренд через речь']},
{t:'Бриф, ТЗ и путь клиента', task:'Составить бриф, ТЗ и карту пути клиента', type:'ai', btn:'Конструктор брифа и CJM', url:'', tool:'form:k1-7',
lect:['Брифинг в брендинге и дизайне','Техническое задание','CJM — путь клиента']},
{t:'Рост и целостность', task:'Пройти чек-лист целостности и выбрать метрики бренда', type:'auto', btn:'Чек-лист целостности', url:'', tool:'check:k1-1',
lect:['Адаптивность и масштаб бренда','Метрики и KPI бренда','Целостность бренда']},
{t:'Нейминг', task:'Придумать варианты названия и отобрать лучшее по критериям', type:'auto ai', btn:'Конструктор нейминга', url:'', tool:'form:k1-9',
lect:['Роль и принципы создания названий','Подходы к концепциям названий','Ассоциации и метафоры','Культурный контекст и лингвистическая проверка','Юридическая проверка','Критерии оценки и отбора названия']},
{t:'Дескриптор и слоган', task:'Сформулировать дескриптор и слоган из платформы', type:'ai', btn:'Подсказки дескриптора и слогана', url:'', tool:'form:k1-10',
lect:['Дескриптор и слоган']},
{t:'Финальная работа кафедры', task:'Итоговая концепция бренда и мудборд', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['ДЗ: итоговая концепция и мудборд']}
]},
{id:'k2', name:'Кафедра основ дизайна', short:['Основы','дизайна'], bld:'library',
lead:'Учимся видеть и придумывать: концепции, мудборд, композиция, цвет и типографика — уже для своего бренда.',
steps:[
{t:'Визуальное мышление', task:'Три направления концепции и мудборд', type:'ai', btn:'Конструктор концепции', url:'', tool:'form:k2-1',
lect:['Генерация креативных концепций','Ассоциации и метафоры','Мудборд как инструмент визуализации','Композиция в дизайне','Как работать с референсами','Насмотренность']},
{t:'Цвет', task:'Подобрать палитру бренда — контраст проверится сам', type:'auto', btn:'Конструктор палитры', url:'', tool:'form:k2-2',
lect:['Теория цвета и психология цвета','Подбор палитры для проекта','Сервисы для работы с цветом']},
{t:'Типографика', task:'Подобрать шрифтовую пару под характер бренда', type:'auto ai', btn:'Конструктор шрифтовой пары', url:'', tool:'form:k2-3',
lect:['Типографика: основы и классификация','Принципы типографики','Способы оформления текстов','Креативная типографика','Модульная сетка в типографике','Оценка и подбор шрифтов']},
{t:'Тренажёры', task:'Игры на кернинг, иерархию и «найди ошибку»', type:'auto', btn:'Открыть тренажёры', url:'', tool:'game:k2-4',
lect:['Игры для практики типографики']},
{t:'Финальная работа кафедры', task:'Концепция, палитра и шрифты своего бренда', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['ДЗ кафедры']}
]},
{id:'k3', name:'Кафедра инструментария дизайнера', short:['Инструменты','дизайнера'], bld:'tower',
lead:'Figma — чтобы собирать структуру и мудборды, Illustrator — чтобы рисовать логотип и паттерны, Photoshop — чтобы подавать бренд на мокапах.',
steps:[
{t:'Figma', task:'Пройти уроки и повторить шаблон', type:'auto', btn:'Тест по Figma', url:'', tool:'quiz:k3-1',
lect:['Знакомство с Figma','Фреймы, текст, векторный редактор','Маски','Стили и компоненты','70 плагинов Figma']},
{t:'Photoshop', task:'Практика: баннер по заданию', type:'auto', btn:'Тест по Photoshop', url:'', tool:'quiz:k3-2',
lect:['Первые шаги и слои','Маски и смарт-объекты','Текст и кисти','Обтравочная маска','Практика: баннер']},
{t:'Illustrator', task:'Трансформация, комбинирование, цвет, эффекты', type:'auto', btn:'Тест по Illustrator', url:'', tool:'quiz:k3-3',
lect:['Ключевые понятия','Трансформация и выравнивание','Комбинирование объектов, Shape Builder','Цветовые модели, градиенты, паттерны','Эффекты и 3D','Сложная трансформация, перспектива']},
{t:'Контрольная', task:'Итоговое задание по программам', type:'rector', final:true, btn:'Сдать контрольную', url:'',
lect:['Контрольная по Illustrator','Итоговое задание Figma']}
]},
{id:'k4', name:'Кафедра логотипа и носителей бренда', short:['Логотип','и носители'], bld:'dome',
lead:'Главная практика факультета: логотип, логобук, константы, брендбук и защита проекта перед заказчиком.',
steps:[
{t:'Что такое хороший логотип', task:'Выбрать тип логотипа под свой бренд', type:'ai', btn:'Конструктор логотипа', url:'', tool:'form:k4-lg',
lect:['Оценка логотипа. Что такое хороший логотип?','Виды логотипов','Способы создания логотипа','Ошибки и просчёты в логотипах']},
{t:'Построение', task:'Собрать логотип на модульной сетке с охранным полем', type:'auto', btn:'Шаблоны сеток в Figma', url:'https://www.figma.com/design/vj1LqYDEa5x7tEvwzlXuaZ/?node-id=0-1',
lect:['Создание логотипа по модульным сеткам','Композиция в логотипе','Охранное поле','Создание симметрии','Шрифтовой логотип','Отрисовка эскиза']},
{t:'Проверка логотипа', task:'Пройти чек-лист логотипа перед сдачей', type:'auto', btn:'Проверить логотип', url:'', tool:'check:k4-1',
lect:['Чек-лист: полный цикл работы над логотипом','Этапы работы: от брифа до брендбука']},
{t:'Логобук', task:'Собрать логобук по шаблону', type:'auto', btn:'Шаблон логобука', url:'https://www.figma.com/design/vj1LqYDEa5x7tEvwzlXuaZ/?node-id=1-2',
lect:['Структура логобука','Шрифт как часть ДНК бренда']},
{t:'Константы и носители', task:'Выбрать константы фирменного стиля и паттерн', type:'auto ai', btn:'Конструктор констант', url:'', tool:'form:k4-const',
lect:['Визуальные константы бренда','Паттерны в айдентике','Виды констант (носителей)','Лицензии на графические материалы']},
{t:'Мокапы', task:'Подать бренд на мокапах', type:'auto', btn:'', url:'',
lect:['Создание модульной сетки','Мокапы: как использовать и создать с нуля']},
{t:'Брендбук и передача', task:'Собрать брендбук и пройти чек-лист передачи клиенту', type:'auto', btn:'Шаблон брендбука', url:'https://www.figma.com/design/vj1LqYDEa5x7tEvwzlXuaZ/?node-id=1-3',
lect:['Структура брендбука','Передача материалов клиенту']},
{t:'Кейс и защита', task:'Оформить кейс и защитить проект перед «заказчиком»', type:'ai', btn:'Симулятор защиты', url:'', tool:'quiz:k4-def',
lect:['Сбор материалов и структура кейса','Оформление кейса','Защита проекта перед клиентом','Как оценить свою работу самостоятельно']},
{t:'Финальная работа кафедры', task:'Логотип, логобук и брендбук', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['ДЗ кафедры']}
]},
{id:'k5', name:'Кафедра допечатной подготовки', short:['Допечатная','подготовка'], bld:'press',
lead:'Чтобы макет вышел из типографии таким, каким вы его задумали: печать, цвет, послепечатка и типовые ошибки.',
steps:[
{t:'Постановка задачи', task:'Тест по разделу', type:'auto', btn:'Пройти тест', url:'', tool:'quiz:k5-1',
lect:['Что такое допечатная подготовка','Способы печати','Брак в печати: кто отвечает']},
{t:'Технологии печати', task:'Тест по разделу', type:'auto', btn:'Пройти тест', url:'', tool:'quiz:k5-2',
lect:['Высокая печать','Плоская печать','Глубокая печать и тампография','Трафаретная печать','Цифровая печать']},
{t:'Цвет в полиграфии', task:'Тест по разделу', type:'auto', btn:'Пройти тест', url:'', tool:'quiz:k5-3',
lect:['RGB, CMYK и растр','Заказные цвета','Профили цвета','Печать по цвету','Памятные цвета']},
{t:'Послепечатные процессы', task:'Тест по разделу', type:'auto', btn:'Пройти тест', url:'', tool:'quiz:k5-4',
lect:['Резка','Вырубка и фигурная резка','Тиснение','Лакировка и ламинация','Брошюровка','Биговка и фальцовка']},
{t:'Типовые ситуации', task:'Проверить макет по чек-листу перед сдачей в типографию', type:'auto', btn:'Проверить макет', url:'', tool:'check:k5-5',
lect:['Сумма красок','Припуски под обрез','Разрешение в печати','Оверпринт и треппинг','Шрифты для печати','Форматы файлов и сдача в типографию','Подготовка под вырубку']},
{t:'Финальная работа кафедры', task:'Визитка, шрифтовой плакат и обложка, готовые к печати', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['Вёрстка визитки','Шрифтовой плакат','Вёрстка обложки','Сохранение вёрстки']}
]},
{id:'k6', name:'Кафедра вёрстки', short:['Вёрстка'], bld:'library',
lead:'InDesign от первого документа до книги: обложки, стили, брошюры, сетки и финальный PDF.',
steps:[
{t:'Знакомство с InDesign', task:'Тест по основам', type:'auto', btn:'Пройти тест', url:'', tool:'quiz:k6-1',
lect:['Форматы и типографские единицы','Графические и текстовые элементы','Добавление иллюстраций','Data Merge']},
{t:'Обложка', task:'Сверстать обложку по чек-листу', type:'auto', btn:'Чек-лист обложки', url:'', tool:'check:k6-2',
lect:['Формат обложки','Работа с текстом и обтеканием','Штрихкод','Практика']},
{t:'Стили и плакат', task:'Сверстать плакат стилями', type:'auto', btn:'Чек-лист плаката', url:'', tool:'check:k6-3',
lect:['Возможности стилей абзацев','Применение стилей','Элементы оформления','Практика: плакат']},
{t:'Брошюра', task:'Сверстать брошюру на модульной сетке', type:'auto', btn:'Чек-лист брошюры', url:'', tool:'check:k6-4',
lect:['Модульная сетка','Нумерация и приводная вёрстка','Списки, врезки, оглавление','Вгонка-выгонка']},
{t:'Вёрстка книги', task:'Подготовка, GREP, стили, сноски, финальный PDF', type:'auto', btn:'Проверить PDF', url:'', tool:'check:k6-5',
lect:['Постановка ТЗ и расчёт полей','Импорт текста и GREP','Стили глав, эпиграфов, буквиц','Колонтитулы и сноски','Оглавление и запись PDF']},
{t:'Финальная работа кафедры', task:'Брошюра или книга', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['Итоговое задание']}
]},
{id:'k7', name:'Кафедра визуальной концепции', short:['Визуальная','концепция'], bld:'temple',
lead:'Как упаковать профиль и ленту так, чтобы визуал продавал и говорил о том, что внутри.',
steps:[
{t:'Упаковка и цвет', task:'Разобрать упаковку и цвет своего профиля', type:'ai', btn:'Разбор упаковки', url:'', tool:'form:k7-pack',
lect:['Влияние упаковки на продажи','Цвет как основа визуальной концепции']},
{t:'Профиль', task:'Ник, аватар, описание и актуальное — без штампов', type:'ai', btn:'Конструктор шапки профиля', url:'', tool:'form:k7-head',
lect:['Никнейм и аватар','Описание профиля','Штампы, которые убивают ваши тексты','Актуальные истории']},
{t:'Лента', task:'Собрать сетку ленты по шаблону и проверить ритм', type:'auto', btn:'Шаблон сетки ленты', url:'',
lect:['Ритм и структура визуала ленты','Воздух в визуале']},
{t:'Сюжет и эстетика', task:'Выразить смысл бренда через визуал', type:'ai', btn:'Конструктор визуальной концепции', url:'', tool:'form:k7-viz',
lect:['Как выражать то, что внутри, через визуал','Планы, ракурсы и сюжет','Сюжет и эстетика']},
{t:'Финальная работа кафедры', task:'Визуальная концепция профиля', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['Создание визуальной концепции']}
]},
{id:'k8', name:'Кафедра продвижения', short:['Продвижение','и клиенты'], bld:'dome',
lead:'Как найти своих клиентов, назначить цену, написать оффер и КП и спокойно провести любой разговор.',
steps:[
{t:'Своя аудитория', task:'Описать свою ЦА и собрать её запросы', type:'ai', btn:'Конструктор портрета ЦА', url:'',
lect:['Определение целевой аудитории','Как взять запросы аудитории','Как выполнять ДЗ по ЦА']},
{t:'Деньги', task:'Рассчитать желаемый доход и стоимость своих услуг', type:'auto', btn:'Калькуляторы', url:'',
lect:['Декомпозиция финансовой цели','Из чего состоит стоимость','Калькулятор «сколько стоит час работы»']},
{t:'Оффер', task:'Собрать оффер по структуре', type:'ai', btn:'Конструктор оффера', url:'',
lect:['Где искать клиентов','Оффер','Структура оффера','Как выстроить поток из клиентов']},
{t:'Коммерческое предложение', task:'Составить КП', type:'ai', btn:'Конструктор КП', url:'',
lect:['Клиенты на всю жизнь','Клиенты, с которыми не стоит работать','Коммерческое предложение: структура']},
{t:'Разговор с клиентом', task:'Пройти переписку и созвон с «заказчиком»', type:'ai', btn:'Симулятор клиента', url:'',
lect:['Коммуникация с клиентами','Работа с возражениями','Продажа на созвоне','Уверенность в себе','Что делать в случае конфликта']},
{t:'Работа как система', task:'Составить свой регламент работы', type:'auto', btn:'Шаблон регламента', url:'',
lect:['Регламент: когда отвечать и писать голосовые','Как не выходить за дедлайны','Международный рынок','ИП или самозанятость']},
{t:'Финальная работа кафедры', task:'Оффер, КП и разбор симулятора', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['ДЗ кафедры']}
]},
{id:'k9', name:'Кафедра нейросетей', short:['Нейросети'], bld:'tower',
lead:'Нейросети как помощник дизайнера: генерация, мокапы и паттерны — в рамках дозволенного.',
steps:[
{t:'Генерация', task:'Тренажёр промтов: напишите — получите разбор', type:'ai', btn:'Тренажёр промтов', url:'',
lect:['Leonardo AI','Adobe Firefly','Нейросети и Photoshop']},
{t:'Мокапы', task:'Сгенерировать мокапы для своего бренда', type:'ai', btn:'Задание по мокапам', url:'',
lect:['Нейросети для генерации мокапов','Манипуляции с изображениями','Мокапы с предметами']},
{t:'Паттерны', task:'Сделать паттерн бренда', type:'ai', btn:'Задание по паттернам', url:'',
lect:['Паттерны из нейросетей','Векторные паттерны','Паттерны в Photoshop']},
{t:'Финальная работа кафедры', task:'Мокапы и паттерн своего бренда', type:'rector', final:true, btn:'Сдать работу', url:'',
lect:['ДЗ кафедры']}
]}
];
var ARL='<svg class="k-arr" viewBox="0 0 40 12" aria-hidden="true"><path d="M40 6H2M7 1L2 6l5 5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>', ARR='<svg class="k-arr" viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6h38M33 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
var LECT={"k3|Топ-20 горячих клавиш Photoshop": "https://www.notion.so/1ff57e9c4f26805ca9edcaa91b0af4a9", "k1|Введение в дизайн: от замысла к коммуникации": "https://www.notion.so/1a157e9c4f2681aa98c2cd361981227b", "k1|Айдентика: смысл, структура": "https://www.notion.so/1f857e9c4f26804aa1c7dadd82fb8b66", "k1|Брендинг, айдентика и фирстиль": "https://www.notion.so/20d57e9c4f2680a5a582d371f8484a11", "k1|Динамическая идентичность": "https://www.notion.so/1f857e9c4f268036873ff97d95f35a05", "k1|Структура визуальной айдентики": "https://www.notion.so/21257e9c4f2680949caefd1cb01c09d2", "k1|Практика анализа идентичности": "https://www.notion.so/1f857e9c4f26807889e8d9627a4d0c49", "k1|Исследовательский подход в брендинге": "https://www.notion.so/21557e9c4f26801b9f58c85eb380f801", "k1|Методы сбора информации перед началом проекта": "https://www.notion.so/21557e9c4f26801f9523f4985fe22c8f", "k1|Интервью: как услышать суть, а не просто слова": "https://www.notion.so/21857e9c4f2680a185b4e6a9fc821544", "k1|Анализ целевой аудитории: мотивы, сегменты, цели": "https://www.notion.so/1f857e9c4f2680bbb8f3fc300c516780", "k1|Практика: анкеты, квизы и открытые данные": "https://www.notion.so/21957e9c4f2680fa9385ffabe12b0efa", "k1|Оцифровка целевой аудитории": "https://www.notion.so/21f57e9c4f2680f3be5fd8c37115b004", "k1|Анализ конкурентов в брендинге": "https://www.notion.so/1f857e9c4f2680049310ddb0a106ee6e", "k1|Что такое экосистема бренда": "https://www.notion.so/20b57e9c4f2680c980bded4b34d5b473", "k1|Платформа бренда — назначение, структура, ценности": "https://www.notion.so/1f857e9c4f268080b2fdcfa77a2f00d8", "k1|Разработка платформы бренда: шаг за шагом": "https://www.notion.so/1f857e9c4f26804c8dc5cc489a3cbee8", "k1|Миссия, позиционирование и УТП": "https://www.notion.so/1f857e9c4f268085abd5f2844e76e2bf", "k1|Архитектура бренда и точки контакта": "https://www.notion.so/21957e9c4f268002a463eb6d791c464b", "k1|Роли бренда: как выбрать характер": "https://www.notion.so/1f857e9c4f2680e0aef8ef2e18d18db8", "k1|Tone of Voice — как оживить бренд через речь": "https://www.notion.so/1f857e9c4f268083b24ddf53ba77d533", "k1|Брифинг в брендинге и дизайне": "https://www.notion.so/21557e9c4f268003b301f36c68843781", "k1|Техническое задание": "https://www.notion.so/23157e9c4f2680c6a07cd1eb01d92332", "k1|CJM — путь клиента": "https://www.notion.so/1f857e9c4f2680a2bb11cf9ae6547696", "k1|Адаптивность и масштаб бренда": "https://www.notion.so/21957e9c4f2680be94c3cf8fd3651d03", "k1|Метрики и KPI бренда": "https://www.notion.so/21957e9c4f2680048c41e7ba9f24dfc3", "k1|Целостность бренда": "https://www.notion.so/21957e9c4f2680a29525f00fb1aa44dd", "k1|Роль и принципы создания названий": "https://www.notion.so/1f857e9c4f2680eab1ffdf2f5a2b87ad", "k1|Подходы к концепциям названий": "https://www.notion.so/23b57e9c4f26806c852ff592004b3165", "k1|Ассоциации и метафоры": "https://www.notion.so/23b57e9c4f2680f2bbccdc3a84401931", "k1|Культурный контекст и лингвистическая проверка": "https://www.notion.so/23757e9c4f2680aabd4ff461204b571f", "k1|Юридическая проверка": "https://www.notion.so/23757e9c4f2680b69230caa48d746148", "k1|Критерии оценки и отбора названия": "https://www.notion.so/1f857e9c4f2680139a38d47768a87802", "k1|Дескриптор и слоган": "https://www.notion.so/1f857e9c4f2680449b37ce84d8c71ab6", "k1|ДЗ: итоговая концепция и мудборд": "https://www.notion.so/1f857e9c4f2680e4b7e0e144a54d6e39", "k2|Генерация креативных концепций": "https://www.notion.so/23b57e9c4f2680c8ab05c49dfe829b5a", "k2|Ассоциации и метафоры": "https://www.notion.so/23b57e9c4f26802fbc38c6bf61a06a30", "k2|Мудборд как инструмент визуализации": "https://www.notion.so/24357e9c4f268082ac9fef269ec1f80c", "k2|Композиция в дизайне": "https://www.notion.so/1a157e9c4f2681b38b1cc400a6348d1f", "k2|Как работать с референсами": "https://www.notion.so/1a157e9c4f2681bd8907d602c7f6127b", "k2|Насмотренность": "https://www.notion.so/1a157e9c4f2681b78795c1cc147f7ce5", "k2|Теория цвета и психология цвета": "https://www.notion.so/1a157e9c4f2681fb9ce7e4fda80d28fb", "k2|Подбор палитры для проекта": "https://www.notion.so/1fb57e9c4f2680dfba76f1121354af22", "k2|Сервисы для работы с цветом": "https://www.notion.so/1fb57e9c4f268033b724ee7c404527a7", "k2|Типографика: основы и классификация": "https://www.notion.so/1a157e9c4f2681008c98cec735c954d7", "k2|Принципы типографики": "https://www.notion.so/1fb57e9c4f26807cba57cd2bff4c0829", "k2|Способы оформления текстов": "https://www.notion.so/24c57e9c4f2680849bc8ec3a9714e339", "k2|Креативная типографика": "https://www.notion.so/24e57e9c4f2680ff83acc3f4fb297246", "k2|Модульная сетка в типографике": "https://www.notion.so/24e57e9c4f268072851ce80bfa6eb4c7", "k2|Оценка и подбор шрифтов": "https://www.notion.so/25157e9c4f2680caa713cc8c9c3168fe", "k2|Игры для практики типографики": "https://www.notion.so/23f57e9c4f268092a9f2d44f89a2ab64", "k2|ДЗ кафедры": "https://www.notion.so/1fb57e9c4f2680c885e3eeb9fe4dd7e2", "k3|Знакомство с Figma": "https://www.notion.so/20657e9c4f268029acbcefba94d4cdc2", "k3|Фреймы, текст, векторный редактор": "https://www.notion.so/20657e9c4f26800e89a3d23daf0ff910", "k3|Маски": "https://www.notion.so/20657e9c4f2680af9effe0bc01c84e12", "k3|Стили и компоненты": "https://www.notion.so/20657e9c4f2680c98798d00a39694a75", "k3|70 плагинов Figma": "https://www.notion.so/25557e9c4f26801bb1e8f9d15d2ee7b4", "k3|Первые шаги и слои": "https://www.notion.so/1ff57e9c4f2680e6b235d821a9b67442", "k3|Маски и смарт-объекты": "https://www.notion.so/20057e9c4f2680cf860ce2376522519c", "k3|Текст и кисти": "https://www.notion.so/20057e9c4f2680cb8d98c3fd0f728cf1", "k3|Обтравочная маска": "https://www.notion.so/20057e9c4f26804c88d0e898349a4a52", "k3|Практика: баннер": "https://www.notion.so/20057e9c4f268095845dd02293a36cf8", "k3|Ключевые понятия": "https://www.notion.so/1a157e9c4f2681cf8c43efc438206323", "k3|Трансформация и выравнивание": "https://www.notion.so/1a157e9c4f26812382a4c34c31e6100d", "k3|Комбинирование объектов, Shape Builder": "https://www.notion.so/1a157e9c4f2681d78435dcd04d92b301", "k3|Цветовые модели, градиенты, паттерны": "https://www.notion.so/1a157e9c4f26812ea06cf5d957d5f433", "k3|Сложная трансформация, перспектива": "https://www.notion.so/1a157e9c4f2681279f6ddae60ce8ba2a", "k3|Контрольная по Illustrator": "https://www.notion.so/1a157e9c4f268159bb68d7a96bb90bdd", "k3|Итоговое задание Figma": "https://www.notion.so/20657e9c4f268093bb8be7e6c480ba07", "k4|Оценка логотипа. Что такое хороший логотип?": "https://www.notion.so/20057e9c4f2680df86b6e7d7a98330df", "k4|Виды логотипов": "https://www.notion.so/26657e9c4f26803186b7f4713c241f11", "k4|Способы создания логотипа": "https://www.notion.so/1a157e9c4f26814fa58bd88683a22789", "k4|Ошибки и просчёты в логотипах": "https://www.notion.so/1fa57e9c4f26809fa52be20ec766b5f9", "k4|Создание логотипа по модульным сеткам": "https://www.notion.so/1fa57e9c4f268072af6fc26bdca5e8c1", "k4|Композиция в логотипе": "https://www.notion.so/1fa57e9c4f2680b78dcbf6653fb58b13", "k4|Охранное поле": "https://www.notion.so/1fa57e9c4f26802bad4ddd4567ac0bf5", "k4|Создание симметрии": "https://www.notion.so/27c57e9c4f26804e8786dadd9d722352", "k4|Шрифтовой логотип": "https://www.notion.so/20057e9c4f268047bd71d15a6b0dac45", "k4|Отрисовка эскиза": "https://www.notion.so/20057e9c4f26804c9184f41c55388d64", "k4|Чек-лист: полный цикл работы над логотипом": "https://www.notion.so/28557e9c4f268043bd1ff212d183012f", "k4|Этапы работы: от брифа до брендбука": "https://www.notion.so/27a57e9c4f2680a4871bd1680732bf20", "k4|Структура логобука": "https://www.notion.so/1fc57e9c4f26806b8745ecde65a779ca", "k4|Шрифт как часть ДНК бренда": "https://www.notion.so/20057e9c4f2680a3aac0fb98788b8811", "k4|Визуальные константы бренда": "https://www.notion.so/28c57e9c4f2680a1bd8fee49e7925821", "k4|Паттерны в айдентике": "https://www.notion.so/29057e9c4f26808cb411d112a3243f7d", "k4|Виды констант (носителей)": "https://www.notion.so/1fc57e9c4f26803bacd2dad47bdf3f91", "k4|Лицензии на графические материалы": "https://www.notion.so/1fc57e9c4f2680b98bf2eaec1b658d11", "k4|ТЗ фотографу для фотостиля": "https://www.notion.so/1fc57e9c4f2680b1b82ed7c61981cb1a", "k4|Создание модульной сетки": "https://www.notion.so/1fc57e9c4f2680b88e9acee134d74734", "k4|Мокапы: как использовать и создать с нуля": "https://www.notion.so/1a157e9c4f268199a5f5c3e18083fb84", "k4|Структура брендбука": "https://www.notion.so/1fc57e9c4f2680709dc5ee4abec8a647", "k4|Передача материалов клиенту": "https://www.notion.so/1fc57e9c4f268083a849f286c8b993ec", "k4|Сбор материалов и структура кейса": "https://www.notion.so/20257e9c4f268006a8e6de3776d36194", "k4|Оформление кейса": "https://www.notion.so/2d957e9c4f2680c69377c9339f70f685", "k4|Защита проекта перед клиентом": "https://www.notion.so/1fc57e9c4f268068adfee8e11222c78a", "k4|Как оценить свою работу самостоятельно": "https://www.notion.so/1a157e9c4f26819e9406ff61081a569b", "k4|ДЗ кафедры": "https://www.notion.so/1fa57e9c4f2680bf867ee4f6a8c64b37", "k5|Что такое допечатная подготовка": "https://www.notion.so/1ff57e9c4f268021b0afea85502fa4a7", "k5|Способы печати": "https://www.notion.so/1ff57e9c4f2680bd972cc84c41666d0f", "k5|Брак в печати: кто отвечает": "https://www.notion.so/1ff57e9c4f2680d7924ff033ad4fb5c9", "k5|Высокая печать": "https://www.notion.so/1ff57e9c4f268027a925e3e1d923ab2b", "k5|Плоская печать": "https://www.notion.so/1ff57e9c4f2680a9a25ec174e8a1b3d5", "k5|Глубокая печать и тампография": "https://www.notion.so/1ff57e9c4f268061b3add8ebcdab10db", "k5|Трафаретная печать": "https://www.notion.so/1ff57e9c4f26807da678e11fa1fbb1a5", "k5|Цифровая печать": "https://www.notion.so/1ff57e9c4f26802d9cf5c5352541070d", "k5|RGB, CMYK и растр": "https://www.notion.so/1ff57e9c4f268032bf37c47de3085e11", "k5|Заказные цвета": "https://www.notion.so/1ff57e9c4f26806ab171ffb2d2731c94", "k5|Профили цвета": "https://www.notion.so/2b757e9c4f26806386cacc7b19f62c65", "k5|Печать по цвету": "https://www.notion.so/1ff57e9c4f2680a186bae4627a9a73d4", "k5|Памятные цвета": "https://www.notion.so/1ff57e9c4f26800d9c9ecf7e1132deb2", "k5|Резка": "https://www.notion.so/1ff57e9c4f26803ab7d6d1ec02dd01c2", "k5|Вырубка и фигурная резка": "https://www.notion.so/1ff57e9c4f2680d6a41fd871e7087dbc", "k5|Тиснение": "https://www.notion.so/1ff57e9c4f2680f5954fd82d39a8c2ff", "k5|Лакировка и ламинация": "https://www.notion.so/1ff57e9c4f26807d8d75d97f1b21b9b1", "k5|Брошюровка": "https://www.notion.so/1ff57e9c4f26808da186d55bf840d27b", "k5|Биговка и фальцовка": "https://www.notion.so/2bb57e9c4f26808aa7eedce55484f186", "k5|Сумма красок": "https://www.notion.so/1ff57e9c4f26808b914cc34834efa87b", "k5|Припуски под обрез": "https://www.notion.so/1ff57e9c4f268040a3e3d2bc6a948bb1", "k5|Разрешение в печати": "https://www.notion.so/1ff57e9c4f268055ba4bf0e48e9c08dc", "k5|Оверпринт и треппинг": "https://www.notion.so/1ff57e9c4f2680f6b88cc5d241a7ab77", "k5|Шрифты для печати": "https://www.notion.so/1ff57e9c4f2680f38e64f194cc0bbd35", "k5|Форматы файлов и сдача в типографию": "https://www.notion.so/1ff57e9c4f2680deadb4e99c8a81572b", "k5|Подготовка под вырубку": "https://www.notion.so/1ff57e9c4f268004a098eb84bf1b6fa9", "k5|Вёрстка визитки": "https://www.notion.so/1ff57e9c4f2680238543e31d71d1e5f1", "k5|Шрифтовой плакат": "https://www.notion.so/1ff57e9c4f2680758cb2ff2286025863", "k5|Вёрстка обложки": "https://www.notion.so/1ff57e9c4f2680afaba3fe8ee4845da0", "k5|Сохранение вёрстки": "https://www.notion.so/1ff57e9c4f26800db22ac6e8e6a9b325", "k6|Форматы и типографские единицы": "https://www.notion.so/1fe57e9c4f26804fa1b2fca1d609e855", "k6|Графические и текстовые элементы": "https://www.notion.so/1fe57e9c4f2680c198c9e91e950f78f1", "k6|Добавление иллюстраций": "https://www.notion.so/1fe57e9c4f2680acbce1c2543ee72c36", "k6|Data Merge": "https://www.notion.so/1fe57e9c4f2680c1842ee8dbe8e850d7", "k6|Формат обложки": "https://www.notion.so/1fe57e9c4f2680b7b340c398264b12b8", "k6|Работа с текстом и обтеканием": "https://www.notion.so/1fe57e9c4f2680aeb011d603f5b97af7", "k6|Штрихкод": "https://www.notion.so/1fe57e9c4f2680be9f54dc311622c5d0", "k6|Практика": "https://www.notion.so/1fe57e9c4f2680c9b899d28c38dbe14c", "k6|Возможности стилей абзацев": "https://www.notion.so/1fe57e9c4f2680009bf8c36e06886373", "k6|Применение стилей": "https://www.notion.so/1fe57e9c4f2680218b6edfb2051e3a6b", "k6|Элементы оформления": "https://www.notion.so/1fe57e9c4f268042a41ad15d5288d294", "k6|Практика: плакат": "https://www.notion.so/1fe57e9c4f26806f91c8e0582c768b72", "k6|Модульная сетка": "https://www.notion.so/1fe57e9c4f2680149017e42ac0469e70", "k6|Нумерация и приводная вёрстка": "https://www.notion.so/1fe57e9c4f26807e860cd88e69dc288e", "k6|Списки, врезки, оглавление": "https://www.notion.so/1fe57e9c4f26809aaf81cbc1e24e87cf", "k6|Вгонка-выгонка": "https://www.notion.so/1fe57e9c4f2680d884b5df0f35c7e3be", "k6|Постановка ТЗ и расчёт полей": "https://www.notion.so/1ff57e9c4f2680f3b199f716a8641f11", "k6|Импорт текста и GREP": "https://www.notion.so/1ff57e9c4f2680cbb6cac6b7ed787212", "k6|Стили глав, эпиграфов, буквиц": "https://www.notion.so/1ff57e9c4f26801693aecba557a9dae3", "k6|Колонтитулы и сноски": "https://www.notion.so/1ff57e9c4f26802698c1dcd732670faa", "k6|Оглавление и запись PDF": "https://www.notion.so/1ff57e9c4f2680038f05f7a3182859f4", "k6|Итоговое задание": "https://www.notion.so/1ff57e9c4f2680b4ba01d0ec8cae749f", "k7|Влияние упаковки на продажи": "https://www.notion.so/22257e9c4f2681368790d8a02bf4d449", "k7|Цвет как основа визуальной концепции": "https://www.notion.so/22257e9c4f2681469b4bc16158c736cf", "k7|Никнейм и аватар": "https://www.notion.so/22257e9c4f2680cdaf0cd611f7600809", "k7|Описание профиля": "https://www.notion.so/22257e9c4f2680bca055cfbf2fb2505e", "k7|Штампы, которые убивают ваши тексты": "https://www.notion.so/22257e9c4f2680038101deeb79883b16", "k7|Актуальные истории": "https://www.notion.so/22257e9c4f268077ae34fd29aadf602b", "k7|Ритм и структура визуала ленты": "https://www.notion.so/22257e9c4f268118ba6dfa087a7c2a86", "k7|Воздух в визуале": "https://www.notion.so/22257e9c4f2681078f90e23049ea1412", "k7|Как выражать то, что внутри, через визуал": "https://www.notion.so/22257e9c4f2681d480ebc706daa21306", "k7|Планы, ракурсы и сюжет": "https://www.notion.so/22257e9c4f2680c9831fe46bb54398a9", "k7|Сюжет и эстетика": "https://www.notion.so/2b757e9c4f2680bd810fe1a7947f7f2f", "k7|Создание визуальной концепции": "https://www.notion.so/22257e9c4f2680bbadf9f77977ec0e35", "k8|Определение целевой аудитории": "https://www.notion.so/1a157e9c4f268167bface5ba1024e5eb", "k8|Как взять запросы аудитории": "https://www.notion.so/1a157e9c4f26819884eacc0e8e573d31", "k8|Как выполнять ДЗ по ЦА": "https://www.notion.so/1a157e9c4f268151b420fd152c1730c4", "k8|Декомпозиция финансовой цели": "https://www.notion.so/1a157e9c4f268188af72d31e0fca4164", "k8|Из чего состоит стоимость": "https://www.notion.so/1a157e9c4f26816593afe29a2c127f7a", "k8|Калькулятор «сколько стоит час работы»": "https://www.notion.so/1a157e9c4f268142abe2cafda684e891", "k8|Где искать клиентов": "https://www.notion.so/1a157e9c4f26812c9da8f6a2e6d61072", "k8|Оффер": "https://www.notion.so/1a157e9c4f26813fb79ccf45447168c4", "k8|Структура оффера": "https://www.notion.so/1a157e9c4f26815cad0bf78a123be39a", "k8|Как выстроить поток из клиентов": "https://www.notion.so/1a157e9c4f2681f7823dfc835ec4c758", "k8|Клиенты на всю жизнь": "https://www.notion.so/fb66cef5c75c4885bcaac2d680d80e77", "k8|Клиенты, с которыми не стоит работать": "https://www.notion.so/1a157e9c4f26815f8a59c2ed5f74f518", "k8|Коммерческое предложение: структура": "https://www.notion.so/1a157e9c4f2681f1a476e69523f748b4", "k8|Коммуникация с клиентами": "https://www.notion.so/1a157e9c4f2681c4ac7aceec4eebc726", "k8|Работа с возражениями": "https://www.notion.so/1a157e9c4f2681ee98efcb0262818854", "k8|Продажа на созвоне": "https://www.notion.so/1a157e9c4f268120aab4e4115057dd24", "k8|Уверенность в себе": "https://www.notion.so/1a157e9c4f26818a8d67fbc28383130c", "k8|Что делать в случае конфликта": "https://www.notion.so/1a157e9c4f268136946af48080a14a92", "k8|Регламент: когда отвечать и писать голосовые": "https://www.notion.so/1a157e9c4f268148a9f2cbd72b017693", "k8|Как не выходить за дедлайны": "https://www.notion.so/1a157e9c4f26810bb59edde3af965675", "k8|Международный рынок": "https://www.notion.so/31457e9c4f268000be9bd899699eb963", "k8|ИП или самозанятость": "https://www.notion.so/1a157e9c4f268182a1a2d8e6b44c65f6", "k9|Leonardo AI": "https://www.notion.so/22257e9c4f2680ffb624c4d431391a05", "k9|Adobe Firefly": "https://www.notion.so/22257e9c4f2680b9a964faa85fad5eb3", "k9|Нейросети и Photoshop": "https://www.notion.so/22257e9c4f268081bf1cd8761b6ed13f", "k9|Нейросети для генерации мокапов": "https://www.notion.so/22257e9c4f2680aca7c6f416ff301d17", "k9|Манипуляции с изображениями": "https://www.notion.so/22257e9c4f2680faa3b7c8ee9b88d211", "k9|Мокапы с предметами": "https://www.notion.so/22257e9c4f2680cbaa68c54d1fe99d5e", "k9|Паттерны из нейросетей": "https://www.notion.so/22257e9c4f26803da13bde2791c190f7", "k9|Векторные паттерны": "https://www.notion.so/22257e9c4f26809abdf4d39688ffacf7", "k9|Паттерны в Photoshop": "https://www.notion.so/22257e9c4f268081a08fd726eb454462", "k3|Эффекты и 3D": "https://www.notion.so/1a157e9c4f26814aa42cd953b3f2c06c"};
var STORE='ucd-design-progress-v3';
var prog={}; try{prog=JSON.parse(localStorage.getItem(STORE))||{};}catch(e){}
/* ===== ВХОД: ссылка на Google-скрипт. Пусто — кампус открыт без входа ===== */
var API='https://script.google.com/macros/s/AKfycbyZ3YjBNaP_BGUpFhA0FK-uo6ts2Daaf1JB2ZA2CpClph3NJas_8SL1NUBlKbXryMO5SQ/exec';
var AUTH=null; try{AUTH=JSON.parse(localStorage.getItem('ucd-auth'))||null;}catch(e){}
var saveT=null;
function save(){ try{localStorage.setItem(STORE,JSON.stringify(prog));}catch(e){}
  if(API&&AUTH){ clearTimeout(saveT); saveT=setTimeout(function(){
    fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({nick:AUTH.nick,code:AUTH.code,prog:prog})}).catch(function(){}); },1200); } }
function pull(nick,code){
  return fetch(API+(API.indexOf('?')>-1?'&':'?')+'nick='+encodeURIComponent(nick)+'&code='+encodeURIComponent(code)).then(function(r){return r.json();});
}
function authUI(){
  var f=$('[data-login]'), w=$('[data-who]'), en=$('[data-enter]'), cont=$('[data-continue]');
  if(!API){ f.hidden=true; w.hidden=true; en.hidden=false; return; }
  if(AUTH){ f.hidden=true; en.hidden=false; cont.hidden=false; w.hidden=false; w.innerHTML='Вы вошли как <b>'+esc(AUTH.nick)+'</b><button type="button" data-logout>Выйти</button>';
    w.querySelector('[data-logout]').onclick=function(){ AUTH=null; try{localStorage.removeItem('ucd-auth');localStorage.removeItem(STORE);}catch(e){} prog={}; authUI(); drawStart(); }; }
  else { f.hidden=false; en.hidden=true; cont.hidden=true; w.hidden=true; }
}
function key(d,i){return d.id+'-'+i;}
function depDone(d){var n=0; d.steps.forEach(function(s,i){if(prog[key(d,i)])n++;}); return n;}
function total(){var t=0,n=0; DATA.forEach(function(d){t+=d.steps.length; n+=depDone(d);}); return [n,t];}
function current(){for(var i=0;i<DATA.length;i++){if(depDone(DATA[i])<DATA[i].steps.length)return i;} return -1;}
var root=document.getElementById('ucd-k'); try{document.documentElement.style.background='#283224';document.body.style.background='#283224';}catch(e){}
function $(s){return root.querySelector(s);} function $$(s){return Array.prototype.slice.call(root.querySelectorAll(s));}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function px(v,m){return (v/m*100).toFixed(3)+'%';}
$$('[data-img]').forEach(function(im){im.src=IMG[im.getAttribute('data-img')];});
function show(v){ try{sessionStorage.setItem('ucd-view',v==='dep'?'dep:'+curDep:v);}catch(e){} $$('[data-view]').forEach(function(s){s.hidden=s.getAttribute('data-view')!==v;});
var top=root.getBoundingClientRect().top+window.pageYOffset-10; if(window.pageYOffset>top) window.scrollTo({top:top,behavior:'smooth'}); }
$$('[data-go]').forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-go'); if(v==='map')drawMap(); else drawStart(); show(v);});});
$('[data-enter]').addEventListener('click',function(){drawMap(); show('map');});
function drawStart(){ var c=current(),t=total(),box=$('[data-continue]');
if(t[0]>0&&c>=0){box.innerHTML='<button type="button">Продолжить: '+esc(DATA[c].name)+' →</button>'; box.querySelector('button').onclick=function(){openDep(c);};} else box.innerHTML=''; }
var map=$('[data-map]');
function vMap(){
var box=$('[data-vmap]'); if(!box) return;
var B='https://ju-colt.github.io/ucd-kampus/img/m/';
var cur=current(), h='';
DATA.forEach(function(d,i){
var n=depDone(d), all=n===d.steps.length, r=i%2===1;
h+='<div class="v-row'+(r?' r':'')+(all?' done':'')+(i===cur?' cur':'')+'" data-v="'+i+'"><div class="v-bld"><img class="v-img" loading="lazy" src="'+B+d.id+'.webp" alt="'+esc(d.short.join(' '))+'"></div><div class="v-tag"><div class="v-n"><span>'+(all?'✓':(i+1))+'</span></div><div class="v-t">'+esc(d.short.join(' '))+'</div><div class="v-p">'+n+' из '+d.steps.length+'</div></div></div>';
h+='<svg class="v-path" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true"><path d="'+(r?'M26 0 C26 40 74 24 74 64':'M74 0 C74 40 26 24 26 64')+'" vector-effect="non-scaling-stroke"/></svg>';
});
h+='<div class="v-row v-gate'+(DATA.length%2?' r':'')+'" data-v="gate"><div class="v-bld"><img class="v-img" loading="lazy" src="'+B+'gate.webp" alt="Выпуск"></div><div class="v-tag"><div class="v-n" style="background:var(--gold);color:var(--green)"><span>★</span></div><div class="v-t">Выпуск</div><div class="v-p">после всех кафедр</div></div></div>';
box.innerHTML=h;
box.querySelectorAll('[data-v]').forEach(function(r){ r.addEventListener('click',function(){ var v=r.getAttribute('data-v'); if(v!=='gate') openDep(+v); }); });
}
function drawMap(){
var cur=current(), g='', h='', t='';
var items=DATA.map(function(d,i){return {id:d.id,i:i,d:d,label:d.short.join(' ')};});
items.push({id:'gate',i:'gate',label:'Выпуск'});
items.forEach(function(it){
var b=BLD[it.id], x=b.box, cx=(x[0]+x[2])/2, cy=(x[1]+x[3])/2, w=x[2]-x[0], hh=x[3]-x[1];
var done=it.d?depDone(it.d)===it.d.steps.length:false;
var cls='k-tag'+(done?' done':'')+(it.i===cur?' cur':'')+(it.id==='main'?' k-tag--main':'')+(it.id==='gate'?' k-tag--gate':'');
var n=it.d?(it.i+1):'★';
g+='<div class="k-glow" data-g="'+it.id+'" style="left:'+px(cx,MW)+';top:'+px(cy,MH)+';width:'+px(w*1.3,MW)+';height:'+px(hh*1.4,MH)+'"></div>';
h+='<button class="k-hit" type="button" data-h="'+it.id+'" aria-label="'+esc(it.label)+'" style="left:'+px(cx,MW)+';top:'+px(cy,MH)+';width:'+px(w*.85,MW)+';height:'+px(hh*.85,MH)+'"></button>';
t+='<button class="'+cls+'" type="button" data-t="'+it.id+'" style="left:'+px(b.tag[0],MW)+';top:'+px(b.tag[1],MH)+'"><span class="k-tag-n"><b class="vsn">'+n+'</b></span><span class="k-tag-t">'+esc(it.label)+'</span></button>';
});
$('[data-glows]').innerHTML=g; $('[data-pins]').innerHTML=h+t;
function act(id){ if(id==='main'){drawStart(); show('start'); return;} if(id==='gate'){return;} var i=DATA.findIndex(function(d){return d.id===id;}); openDep(i); }
$$('[data-h],[data-t]').forEach(function(el){
var id=el.getAttribute('data-h')||el.getAttribute('data-t');
el.addEventListener('mouseenter',function(){map.classList.add('is-hover'); $('[data-g="'+id+'"]').classList.add('on'); $('[data-t="'+id+'"]').classList.add('on');});
el.addEventListener('mouseleave',function(){map.classList.remove('is-hover'); $('[data-g="'+id+'"]').classList.remove('on'); $('[data-t="'+id+'"]').classList.remove('on');});
el.addEventListener('click',function(){act(id);});
});
vMap(); var tt=total(); $('[data-total-bar]').style.width=(tt[0]/tt[1]*100)+'%'; $('[data-total-txt]').textContent=tt[0]+' из '+tt[1]+' заданий';
}
var CHECK={auto:'Проверка: автоматически', ai:'Проверка: ИИ по конспекту', rector:'Проверяет ректор'};
var curDep=0;
var facCache={};
function drawFacade(f){
var bld=$('.k-bld'), ct=$('[data-bld-top]'), cw=$('[data-wall-bg]'), cb=$('[data-bld-bot]');
function paint(img){
var W=img.naturalWidth, H=img.naturalHeight;
ct.width=W; ct.height=f.t; ct.getContext('2d').drawImage(img,0,0,W,f.t,0,0,W,f.t);
cw.width=W; cw.height=8; cw.getContext('2d').drawImage(img,0,f.t+4,W,8,0,0,W,8);
cb.width=W; cb.height=f.b; cb.getContext('2d').drawImage(img,0,H-f.b,W,f.b,0,0,W,f.b);
bld.classList.remove('is-loading');
}
if(!f.url){ bld.classList.remove('is-loading'); ct.width=ct.height=cb.width=cb.height=0; return; }
if(facCache[f.url] && facCache[f.url].complete){ paint(facCache[f.url]); return; }
bld.classList.add('is-loading');
var img=facCache[f.url]||new Image(); facCache[f.url]=img;
img.onload=function(){ if(IMG.fac[DATA[curDep].id]===f) paint(img); };
if(!img.src) img.src=f.url;
}
var TOOLS_URL='https://ju-colt.github.io/ucd-kampus/tools.js', toolsWait=null;
function loadTools(cb){ if(window.UCDT){cb();return;} if(toolsWait){toolsWait.push(cb);return;} toolsWait=[cb];
  var sc=document.createElement('script'); sc.src=TOOLS_URL+'?v='+Math.floor(Date.now()/36e5);
  sc.onload=sc.onerror=function(){ var w=toolsWait; toolsWait=null; w.forEach(function(f){f();}); }; document.head.appendChild(sc); }
function openDep(i){curDep=i; drawDep(); show('dep'); var n=DATA[i+1]; if(n){var f2=IMG.fac[n.id]; if(f2.url&&!facCache[f2.url]){var im=new Image(); im.src=f2.url; facCache[f2.url]=im;}}}
function drawDep(){
var i=curDep, d=DATA[i], f=IMG.fac[d.id];
drawFacade(f); var wi=$('.k-wall-in'); wi.style.paddingLeft=(f.pl+3.5)+'%'; wi.style.paddingRight=(f.pr+3.5)+'%';
$('[data-dep-num]').textContent='Кафедра '+(i+1)+' из 9';
$('[data-dep-kicker]').textContent='Кафедра '+(i+1);
$('[data-dep-title]').textContent=d.short.join(' ');
$('[data-dep-lead]').textContent=d.lead;
$('[data-steps]').innerHTML=d.steps.map(function(s,j){
var done=!!prog[key(d,j)];
var badges=s.type.indexOf('rector')>-1?'<span class="k-badge k-badge--r">Проверяет ректор</span>':'';
var own=/conceptual-university\.tilda\.ws|ju-colt\.github\.io/.test(s.url||'');var btn=!s.btn?'':s.tool?'<button class="k-btn" type="button" data-tool="'+j+'">'+esc(s.btn)+'</button>':s.url?'<a class="k-btn" href="'+esc(s.url)+'"'+(own?' data-own':' target="_blank" rel="noopener"')+'>'+esc(s.btn)+'</a>':'<span class="k-btn" aria-disabled="true" title="Скоро откроется">'+esc(s.btn)+'</span>';
return '<li class="k-step'+(done?' done':'')+(s.final?' final':'')+'"><button class="k-check" type="button" data-c="'+j+'" data-n="'+(j+1)+'" aria-label="Отметить"></button>'+
'<div class="k-step-b"><div class="k-step-t">'+esc(s.t)+'</div><div class="k-step-task">'+esc(s.task)+'</div>'+(badges?'<div class="k-badges">'+badges+'</div>':'')+
'<div class="k-acts">'+btn+'<button class="k-done'+(done?' on':'')+'" type="button" data-c="'+j+'">'+(done?'✓ Выполнено':'Отметить выполненным')+'</button><button class="k-lect-t" type="button" data-lt="'+j+'">Лекции ('+s.lect.length+')</button></div>'+
'<ul class="k-lect" data-lc="'+j+'" hidden>'+s.lect.map(function(l){var u=LECT[d.id+'|'+l]; return '<li>'+(u?'<a href="'+u+'" target="_blank" rel="noopener">'+esc(l)+'</a>':esc(l))+'</li>';}).join('')+'</ul></div></li>';
}).join('');
$$('[data-c]').forEach(function(b){b.onclick=function(){var k=key(d,+b.getAttribute('data-c')); if(prog[k])delete prog[k]; else prog[k]=1; save(); drawDep();};});
$$('[data-lt]').forEach(function(b){b.onclick=function(){var l=$('[data-lc="'+b.getAttribute('data-lt')+'"]'); l.hidden=!l.hidden;};});
$$('[data-tool]').forEach(function(b){b.onclick=function(){var j=+b.getAttribute('data-tool'), s=d.steps[j]; b.classList.add('is-loading');
  loadTools(function(){ b.classList.remove('is-loading'); if(!window.UCDT) return;
    window.UCDT.open(s.tool,{root:$('#ucd-k')||document.getElementById('ucd-k'), kicker:'Кафедра '+(i+1)+' · '+d.short.join(' '), title:s.t, lect:function(n){return LECT[d.id+'|'+n];},
      onPass:function(){ prog[key(d,j)]=1; save(); }, onClose:function(){ drawDep(); }}); });};});
var n=depDone(d); $('[data-dep-bar]').style.width=(n/d.steps.length*100)+'%'; $('[data-dep-txt]').textContent=n+' из '+d.steps.length;
var nav=(i>0?'<button class="k-btn k-btn--ghost" type="button" data-nv="'+(i-1)+'">'+ARL+esc(DATA[i-1].short.join(' '))+'</button>':'<span></span>')+
(i<DATA.length-1?'<button class="k-btn" type="button" data-nv="'+(i+1)+'">Следующая кафедра: '+esc(DATA[i+1].short.join(' '))+ARR+'</button>':'<button class="k-btn" type="button" data-go2>К воротам выпуска'+ARR+'</button>');
$('[data-nav]').innerHTML=nav;
$$('[data-nv]').forEach(function(b){b.onclick=function(){openDep(+b.getAttribute('data-nv'));};});
var g2=$('[data-go2]'); if(g2) g2.onclick=function(){drawMap(); show('map');};
}

(function(){ var f=$('[data-login]'); if(!f) return;
  f.addEventListener('submit',function(ev){ ev.preventDefault(); var nick=f.nick.value.trim(), code=f.code.value.trim(), m=$('[data-login-msg]'); if(!nick||!code) return;
    m.textContent='Проверяем…';
    pull(nick,code).then(function(r){ if(!r.ok){ m.textContent=r.error||'Неверный ник или код'; return; }
      AUTH={nick:r.nick,code:code}; try{localStorage.setItem('ucd-auth',JSON.stringify(AUTH));}catch(e){}
      var srv=r.prog||{}; for(var k in prog){ if(prog[k]) srv[k]=1; } prog=srv; save(); m.textContent=''; authUI(); drawStart(); })
    .catch(function(){ m.textContent='Нет связи. Проверьте интернет и попробуйте ещё раз.'; });
  });
  if(API&&AUTH){ pull(AUTH.nick,AUTH.code).then(function(r){ if(!r.ok){ AUTH=null; try{localStorage.removeItem('ucd-auth');}catch(e){} authUI(); return; }
    var srv=r.prog||{}; for(var k in prog){ if(prog[k]) srv[k]=1; } prog=srv; try{localStorage.setItem(STORE,JSON.stringify(prog));}catch(e){} drawStart(); }).catch(function(){}); }
  authUI();
})();
drawStart();
(function(){ var v=null; try{v=sessionStorage.getItem('ucd-view');}catch(e){} if(!v) return;
  if(API&&!AUTH) return;
  if(v==='map'){ drawMap(); show('map'); }
  else if(v.indexOf('dep:')===0){ var i=+v.slice(4); if(DATA[i]) openDep(i); } })();
})();
