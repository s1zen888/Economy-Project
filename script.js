/* ===== Состояние и форматирование ===== */
const $=id=>document.getElementById(id);
let cur="UZS";
const rate=()=>Math.max(1,+$("rate").value||12000);
const nf=n=>Math.round(n).toLocaleString("ru-RU");
function fmt(u){
  if(cur==="USD"){const v=u/rate();return "$"+(v>=100?nf(v):v.toLocaleString("ru-RU",{maximumFractionDigits:1}))}
  if(u>=1e9)return (u/1e9).toLocaleString("ru-RU",{maximumFractionDigits:2})+" млрд";
  if(u>=1e6)return (u/1e6).toLocaleString("ru-RU",{maximumFractionDigits:2})+" млн";
  return nf(u)+" сум";
}
const money=t=>t.replace(/\[\[(\d+)\]\]/g,(_,n)=>"<b>"+fmt(+n)+"</b>");
let store={};try{store=JSON.parse(localStorage.getItem("kbs")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("kbs",JSON.stringify(store))}catch(e){}};

/* ===== Тема оформления ===== */
function applyTheme(t){
  const theme=["auto","light","dark"].includes(t)?t:"auto";
  if(theme==="auto")document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme=theme;
  document.querySelectorAll("#theme button").forEach(b=>b.classList.toggle("on",b.dataset.t===theme));
}
document.querySelectorAll("#theme button").forEach(b=>b.onclick=()=>{
  store.theme=b.dataset.t;save();applyTheme(store.theme);
});
applyTheme(store.theme||"auto");

/* ===== Навигация ===== */
const views=["home","calc","learn","quiz","gloss"];
function show(){
  const v=views.includes(location.hash.slice(1))?location.hash.slice(1):"home";
  views.forEach(x=>$(x).classList.toggle("on",x===v));
  document.querySelectorAll("#nav button").forEach(b=>{
    const on=b.dataset.v===v;
    b.classList.toggle("on",on);
    if(on)b.setAttribute("aria-current","page");
    else b.removeAttribute("aria-current");
  });
  window.scrollTo(0,0);
}
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>{location.hash=b.dataset.v});
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{location.hash=b.dataset.go});
window.addEventListener("hashchange",show);
document.querySelectorAll("#cur button").forEach(b=>b.onclick=()=>{
  cur=b.dataset.c;document.querySelectorAll("#cur button").forEach(x=>x.classList.toggle("on",x===b));renderAll();
});
$("rate").oninput=renderAll;

/* ===== Калькулятор сложного процента ===== */
let lastPts=[];
function setChartTip(i){
  const p=lastPts[i];
  if(!p)return;
  $("chartTip").innerHTML=`Год <strong>${i+1}</strong>: всего <strong>${fmt(p.tot)}</strong> (вложено ${fmt(p.own)}, проценты ${fmt(p.tot-p.own)})`;
}
function calc1(){
  const s=+$("s").value,m=+$("m").value,y=+$("y").value,r=+$("r").value/100/12,inf=+$("inf").value/100;
  $("vS").textContent=fmt(s);$("vM").textContent=fmt(m);
  $("vY").textContent=y+" "+(y%10==1&&y!=11?"год":(y%10>1&&y%10<5&&(y<10||y>20)?"года":"лет"));
  $("vR").textContent=$("r").value+"%";
  $("vInf").textContent=inf>0?$("inf").value+"%":"выкл";
  let b=s,pts=[];
  for(let i=1;i<=y*12;i++){b=b*(1+r)+m;if(i%12==0)pts.push({own:s+m*i,tot:b})}
  lastPts=pts;
  const L=pts[pts.length-1];
  $("oT").textContent=fmt(L.tot);$("oO").textContent=fmt(L.own);$("oI").textContent=fmt(L.tot-L.own);
  const realBox=$("oReal");
  if(inf>0){
    const real=L.tot/Math.pow(1+inf,y);
    realBox.style.display="block";
    realBox.innerHTML=`С учётом инфляции ${$("inf").value}% в год покупательная способность через ${y} ${y%10==1&&y!=11?"год":(y%10>1&&y%10<5&&(y<10||y>20)?"года":"лет")} составит примерно <b>${fmt(real)}</b> в сегодняшних ценах.`;
  }else{
    realBox.style.display="none";
  }
  const W=640,H=250,px=48,pb=26,pt=14,max=L.tot||1,bw=(W-px-8)/pts.length;
  let g="";
  for(let k=0;k<=3;k++){const yy=pt+(H-pb-pt)*(1-k/3);g+=`<line x1="${px}" x2="${W-4}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${px-6}" y="${yy+4}" text-anchor="end">${fmt(max*k/3)}</text>`}
  pts.forEach((p,i)=>{
    const h1=(H-pb-pt)*p.own/max,h2=(H-pb-pt)*(p.tot-p.own)/max,x=px+i*bw+bw*.12,w=bw*.76,yb=H-pb;
    g+=`<g class="bar-col" data-idx="${i}" tabindex="0" role="button" aria-label="Год ${i+1}: всего ${fmt(p.tot)}"><rect x="${x}" y="${yb-h1}" width="${w}" height="${h1}" fill="var(--em)" rx="2"></rect><rect x="${x}" y="${yb-h1-h2}" width="${w}" height="${h2}" fill="var(--am)" rx="2"></rect><rect x="${x}" y="${pt}" width="${w}" height="${H-pb-pt}" fill="transparent"></rect></g>`;
    if(pts.length<=15||i%5==4||i==0)g+=`<text x="${x+w/2}" y="${H-8}" text-anchor="middle">${i+1}</text>`;
  });
  $("chart").innerHTML=g;
  setChartTip(pts.length-1);
  document.querySelectorAll("#chart .bar-col").forEach(el=>{
    const idx=+el.dataset.idx;
    el.onmouseenter=()=>setChartTip(idx);
    el.onclick=()=>setChartTip(idx);
    el.onfocus=()=>setChartTip(idx);
  });
}

/* ===== Бюджет ===== */
function calc2(){
  const inc=+$("inc").value,ess=+$("ess").value,p=+$("pct").value/100,goal=inc*p,free=inc-ess-goal;
  $("vI").textContent=fmt(inc);$("vE").textContent=fmt(ess);$("vP").textContent=Math.round(p*100)+"% ("+fmt(goal)+")";
  $("bE").textContent=fmt(ess);$("bG").textContent=fmt(goal);$("bF").textContent=fmt(Math.max(free,0));
  const sh=x=>Math.max(0,Math.min(100,x/inc*100))+"%";
  $("a1").style.width=sh(ess);$("a2").style.width=sh(Math.min(goal,Math.max(inc-ess,0)));$("a3").style.width=sh(Math.max(free,0));
  [3,6].forEach(k=>{const t=ess*k;$("c"+k).textContent=fmt(t);
    $("t"+k).textContent=goal>0?"накопится за "+Math.ceil(t/goal)+" мес.":"нужны отчисления на цели"});
  const n=$("bn");n.className="note";
  if(free<0){n.classList.add("warn");n.textContent="Обязательные траты и цели вместе превышают доход. Попробуйте снизить долю накоплений на время или пересмотреть крупную статью — чаще всего это жильё или подписки."}
  else if(ess/inc>.6)n.textContent="Обязательные траты занимают больше 60% дохода — запас прочности невелик. Начните хотя бы с 5–10% на подушку и ищите, где можно снизить постоянные платежи."
  else if(free/inc<.15)n.textContent="Свободных денег мало: риск «сорваться». Заложите в бюджет «карманные» деньги без отчёта — это защищает весь план."
  else n.textContent="Хорошая структура: база покрыта, цели финансируются, и на жизнь остаётся достаточно. Ориентир для ровного бюджета — около 50/20/30."
}
["s","m","y","r","inf"].forEach(i=>$(i).oninput=calc1);["inc","ess","pct"].forEach(i=>$(i).oninput=calc2);

/* ===== Уроки ===== */
const L=[
{t:"Первая зарплата и бюджет без стресса",tag:"Бюджет",min:6,
 intro:"Первая зарплата — момент, когда легко либо растратить всё за две недели, либо начать копить в режиме жёсткой экономии и выгореть. Золотая середина — простое правило распределения.",
 ex:"Дилноза, 22 года, джуниор-аналитик, получает [[6000000]] на руки. Она делит доход «50/20/30»: [[3000000]] — обязательное (аренда комнаты, еда, проезд), [[1200000]] — подушка и цели, [[1800000]] — на жизнь без чувства вины. Через три месяца у неё уже есть первый резерв.",
 ch:["В день зарплаты сразу переводите «свою долю» на отдельный счёт","Запишите 5–7 обязательных платежей — только их, без мелочей","Заложите «карманные» деньги, за которые не нужно отчитываться","Раз в неделю уделяйте 5 минут сверке трат с планом"]},
{t:"Финансовая подушка: где хранить и как рассчитать",tag:"Накопления",min:7,
 intro:"Подушка — это не инвестиция, а страховка. Её задача — быть под рукой и не обесцениваться слишком быстро. Размер считают от обязательных расходов, а не от дохода.",
 ex:"Жасур, 24 года, тратит на обязательное [[3500000]] в месяц. Цель на 3 месяца — [[10500000]], на 6 — [[21000000]]. Он держит деньги на сберегательном счёте или вкладе с возможностью пополнения и снятия: чуть меньше доходность, зато деньги доступны в тот же день.",
 ch:["Посчитайте обязательные расходы за месяц и умножьте на 3","Откройте отдельный счёт, не привязанный к повседневной карте","Выбирайте инструмент с доступом к деньгам за 1–2 дня","Пополнение подушки — первая цель, до любых инвестиций","Если студент без дохода — начните с одного месячного расхода"]},
{t:"Кредиты, рассрочки и BNPL-ловушки",tag:"Долги",min:7,
 intro:"Рассрочка «без переплат» удобна, но она незаметно съедает будущий доход. Главный показатель — кредитная нагрузка: сколько от дохода уходит на регулярные платежи. Безопасной считают долю до 30%, а комфортной — до 15–20%.",
 ex:"Мадина, 21 год, студентка, взяла смартфон в рассрочку за [[9000000]] на 12 месяцев — по [[750000]] в месяц. Потом добавила наушники и ноутбук. При доходе [[4000000]] платежи достигли [[1900000]] — почти половина. Теперь ей нечем пополнять подушку.",
 ch:["Складывайте все ежемесячные платежи — не только крупные","Кредитная нагрузка не должна превышать 30% дохода","Читайте итоговую стоимость и штрафы за просрочку","Спросите себя: купил бы я это, если бы платил сразу?","Не берите новую рассрочку, пока не закрыта предыдущая"]},
{t:"Базовые инвестиции и инфляция простыми словами",tag:"Инвестиции",min:8,
 intro:"Инфляция — это рост цен: на те же деньги со временем можно купить меньше. Если сбережения лежат без дохода, они тихо теряют покупательную способность. Инвестиции — способ с этим бороться, но с риском: доход не гарантирован.",
 ex:"Камола откладывает [[1000000]] в месяц. При инфляции 8% в год и нулевом доходе через 5 лет её накопления «весят» заметно меньше. Она делит деньги: подушка — на вкладе, долгосрочная часть — в диверсифицированных инструментах, а не в одной «горячей» идее.",
 ch:["Сначала подушка, потом инвестиции","Не вкладывайте деньги, которые понадобятся в ближайшие 2–3 года","Диверсифицируйте: не кладите все деньги в один актив","Сомневайтесь в обещаниях «гарантированно +50% в месяц»","Регулярный небольшой взнос лучше разовой попытки угадать момент"]},
{t:"Психология трат: импульсивные покупки и соцсети",tag:"Привычки",min:6,
 intro:"Импульсивные покупки — не слабость характера, а результат хорошо продуманной среды: скидки с таймером, «осталось 2 штуки», красивые блогеры. Бороться полезнее с триггерами, чем с самим собой.",
 ex:"Тимур, 25 лет, заметил, что тратит [[1500000]] в месяц на доставку еды и маркетплейсы после вечернего скроллинга. Он удалил приложения с телефона и ввёл правило 48 часов: товар лежит в корзине двое суток. Две трети желаний за это время просто исчезли.",
 ch:["Отпишитесь от рекламных рассылок и блогеров, после которых хочется купить","Введите правило паузы: 48 часов на покупку выше определённой суммы","Удалите сохранённые карты из маркетплейсов","Выделите бюджет на «приятные мелочи» — тогда срывов меньше","Разбирайте покупки спокойно, без самообвинений"]}];

function getChkDone(i){
  const arr=store["c"+i]||[];
  return L[i].ch.filter((_,j)=>arr[j]).length;
}
function lessons(){
  $("lessons").innerHTML=L.map((l,i)=>{
    const done=!!store["l"+i],cDone=getChkDone(i),cTot=l.ch.length;
    const badge=done?"Изучено":(cDone>0?`Шаги: ${cDone}/${cTot}`:"Не изучено");
    return `<div class="card lesson" tabindex="0" role="button" data-i="${i}"><div class="meta"><span>${l.tag} · ${l.min} мин · чек-лист ${cDone}/${cTot}</span><span class="chip ${done?"":"no"}">${badge}</span></div><h3>${l.t}</h3><p class="hint" style="font-size:15px">${l.intro.slice(0,110)}…</p></div>`;
  }).join("");
  document.querySelectorAll(".lesson").forEach(c=>{const f=()=>openL(+c.dataset.i);c.onclick=f;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}});
  $("pb").style.width=L.filter((_,i)=>store["l"+i]).length/L.length*100+"%";
}
let open_=-1;
function openL(i){
  open_=i;const l=L[i],d=!!store["l"+i],chk=store["c"+i]||[];
  $("dbody").innerHTML=`<div class="meta hint">${l.tag} · ${l.min} мин чтения</div><h2>${l.t}</h2><p>${money(l.intro)}</p><div class="ex"><b>Пример из жизни.</b> ${money(l.ex)}</div><h3>Чек-лист действий (${getChkDone(i)} из ${l.ch.length})</h3><div class="checklist">${l.ch.map((c,j)=>`<label class="chk-item ${chk[j]?"done":""}"><input type="checkbox" data-ci="${j}" ${chk[j]?"checked":""}><span>${c}</span></label>`).join("")}</div><div class="row" style="margin:20px 0 0"><button class="btn" id="done">${d?"Снять отметку «Изучено»":"Отметить как изученное"}</button><button class="btn ghost" id="cl">Закрыть</button></div>`;
  $("dbody").querySelectorAll("input[type=checkbox]").forEach(cb=>cb.onchange=()=>{
    if(!Array.isArray(store["c"+i]))store["c"+i]=[];
    store["c"+i][+cb.dataset.ci]=cb.checked;
    save();lessons();openL(i);
  });
  $("done").onclick=()=>{store["l"+i]=!store["l"+i];save();lessons();openL(i)};
  $("cl").onclick=()=>$("dlg").close();
  if(!$("dlg").open)$("dlg").showModal();
}
$("dlg").addEventListener("click",e=>{if(e.target===$("dlg"))$("dlg").close()});

/* ===== Квиз ===== */
const Q=[
{lesson:0,q:"Пришла первая зарплата. Что делаете в первую очередь?",o:[["Покупаю то, о чём давно мечтал(а), остальное — потом",0,"Мечты важны, но без плана деньги закончатся раньше, чем начнётся следующий месяц."],["Сразу откладываю часть на отдельный счёт, остальное распределяю",2,"Принцип «заплати сначала себе» работает: накопления не зависят от силы воли."],["Откладываю почти всё, живу на минимуме",1,"Дисциплина похвальна, но жёсткая экономия быстро приводит к срыву."]]},
{lesson:0,q:"Друзья зовут в дорогое кафе, а в бюджете на «развлечения» остаток небольшой.",o:[["Иду и не думаю о цене",0,"Единичный выход не страшен, но систематически это разрушает бюджет."],["Предлагаю другое место или иду, но беру недорогое",2,"Вы сохраняете и общение, и план."],["Отказываюсь и сижу дома",1,"Постоянная изоляция ради экономии — путь к выгоранию."]]},
{lesson:2,q:"Магазин предлагает телефон в рассрочку на 24 месяца «без переплат».",o:[["Беру: платёж небольшой",0,"Малый платёж — не повод брать. Считайте общую нагрузку и вашу цель."],["Считаю, сколько составит платёж от дохода, и есть ли у меня подушка",2,"Правильно: рассрочка — это долг, и его надо вписывать в бюджет."],["Беру кредит на большее, чтобы взять модель получше",0,"Эмоциональный выбор — самая дорогая ловушка."]]},
{lesson:1,q:"Вам внезапно нужно оплатить срочную поездку на [[3000000]].",o:[["Беру в долг или кредит",0,"Без подушки любая неожиданность превращается в долг."],["Снимаю из подушки безопасности и потом восполняю",2,"Для этого подушка и нужна."],["Продаю вещи или отменяю всё",1,"Выход есть, но подушка избавила бы от стресса."]]},
{lesson:3,q:"Увидели рекламу «Инвестируй [[5000000]] — получай +30% в месяц».",o:[["Вкладываю: шанс упускать нельзя",0,"Обещания гарантированной высокой доходности — главный признак мошенничества."],["Проверяю лицензию и условия, скорее всего откажусь",2,"Скепсис — лучшая защита капитала."],["Прошу совета у друзей и жду отзывов в соцсетях",1,"Отзывы легко подделать. Проверяйте официальные источники."]]},
{lesson:4,q:"Вечером в соцсетях видите вещь со скидкой «только сегодня».",o:[["Покупаю сразу, пока не закончилась",0,"Дефицит и таймер — приёмы, которые вызывают импульс."],["Откладываю решение на 48 часов",2,"Большинство желаний за это время проходит."],["Игнорирую всё и удаляю приложение",1,"Радикально, но для некоторых это работает."]]}];
let qi=0,qs=0,qAns=[];
function restartQuiz(){qi=0;qs=0;qAns=[];quiz()}
function quiz(){
  const b=$("qbox");
  if(qi>=Q.length){
    const mx=Q.length*2,p=qs/mx;
    const r=p>=.8?["Спокойный стратег","У вас уже сложились здоровые привычки: вы сначала думаете, потом платите. Следующий шаг — довести подушку до 6 месяцев и начать инвестировать небольшие суммы."]:p>=.45?["Осторожный эксперимент","Базовые инстинкты верные, но местами срываетесь на эмоции или перегибаете. Начните с автоматического перевода части дохода и правила паузы на покупки."]:["Живу сегодняшним днём","Это нормально для начала пути. Сделайте один шаг: отдельный счёт и перевод 10% в день зарплаты. Через пару месяцев почувствуете разницу."];
    const weakIdx=qAns.findIndex(x=>x<2);
    const recLessonIdx=weakIdx>=0?Q[weakIdx].lesson:3;
    const recLesson=L[recLessonIdx];
    b.innerHTML=`<div class="card"><div class="eyebrow">Ваш профиль</div><h2>${r[0]}</h2><p>${r[1]}</p><p class="hint">Результат: ${qs} из ${mx}</p><div class="rec-box"><div><b>С чего начать прямо сейчас:</b> рекомендуем открыть урок «${recLesson.t}» (${recLesson.tag} · ${recLesson.min} мин).</div><button class="btn sm" id="goLesson">Открыть этот урок</button></div><div class="row" style="margin:18px 0 0"><button class="btn ghost" id="rs">Пройти ещё раз</button></div></div>`;
    $("goLesson").onclick=()=>{location.hash="learn";setTimeout(()=>openL(recLessonIdx),50)};
    $("rs").onclick=restartQuiz;return;
  }
  const q=Q[qi];
  b.innerHTML=`<div class="q-head"><div class="qn">Ситуация ${qi+1} из ${Q.length}</div>${qi>0?'<button class="btn ghost sm" id="qReset">Начать заново</button>':""}</div><h3 style="font-size:21px;margin:8px 0 16px">${money(q.q)}</h3>`+q.o.map((o,i)=>`<button class="opt" data-i="${i}">${o[0]}</button>`).join("")+`<div id="ex"></div>`;
  if($("qReset"))$("qReset").onclick=restartQuiz;
  b.querySelectorAll(".opt").forEach(btn=>btn.onclick=()=>{
    const o=q.o[+btn.dataset.i];qs+=o[1];qAns[qi]=o[1];
    b.querySelectorAll(".opt").forEach(x=>{x.disabled=true;const s=q.o[+x.dataset.i][1];if(x===btn||s==2)x.classList.add(s==2?"good":s==1?"mid":"bad")});
    $("ex").innerHTML=`<div class="note">${o[2]}</div><div class="row" style="margin:16px 0 0"><button class="btn" id="nx">${qi==Q.length-1?"Показать результат":"Дальше"}</button><button class="btn ghost" id="qReset2">Начать заново</button></div>`;
    $("nx").onclick=()=>{qi++;quiz()};
    $("qReset2").onclick=restartQuiz;
  });
}

/* ===== Глоссарий ===== */
const G=[["Инфляция","Рост цен со временем. Из-за неё на те же деньги можно купить всё меньше."],["Сложный процент","Проценты начисляются не только на вложенную сумму, но и на уже накопленные проценты. Чем дольше срок, тем сильнее эффект."],["Ликвидность","Насколько быстро актив можно превратить в деньги без потери в цене. Наличные и счёт — высоколиквидны, квартира — нет."],["Диверсификация","Распределение денег между разными активами, чтобы падение одного не обрушило всё."],["Кэшбэк","Возврат части потраченных денег. Выгоден, только если вы и так собирались купить — иначе это повод тратить больше."],["Кредитная нагрузка","Доля дохода, которая уходит на регулярные платежи по долгам. Выше 30% — тревожный сигнал."],["Подушка безопасности","Резерв на 3–6 месяцев обязательных расходов на случай потери дохода или срочной траты."],["Депозит (вклад)","Деньги, размещённые в банке под процент на определённый срок. Надёжный, но с ограниченной доходностью."],["BNPL","«Купи сейчас — плати потом». Рассрочка, которая подталкивает к покупкам сверх бюджета."],["Финансовая цель","Конкретная сумма и срок: «накопить [[12000000]] за 12 месяцев». Без числа и даты цель остаётся мечтой."]];
function gloss(){
  const q=$("gs").value.trim().toLowerCase(),f=G.filter(g=>(g[0]+g[1]).toLowerCase().includes(q));
  $("gl").innerHTML=f.length?f.map(g=>`<div class="card"><h3>${g[0]}</h3><p class="hint" style="font-size:15px;margin:0">${money(g[1])}</p></div>`).join(""):`<p class="hint">Ничего не найдено. Попробуйте другое слово.</p>`;
}
$("gs").oninput=gloss;

function renderAll(){calc1();calc2();lessons();gloss();if($("dlg").open&&open_>=0)openL(open_);quizRefresh()}
function quizRefresh(){if(qi<Q.length&&!document.querySelector(".opt:disabled"))quiz()}
show();renderAll();quiz();
