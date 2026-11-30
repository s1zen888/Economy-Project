/* ===== Состояние, хранилище и мультиязычность ===== */
const $=id=>document.getElementById(id);
let store={};try{store=JSON.parse(localStorage.getItem("kbs")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("kbs",JSON.stringify(store))}catch(e){}};

let cur=store.cur||"UZS";
let lang=["ru","en","uz"].includes(store.lang)?store.lang:"ru";

const I18N={
ru:{
  page_title:"Капитал Без Суеты — Финансовая грамотность для молодых",
  brand:"Капитал Без Суеты",
  nav_calc:"Калькуляторы",nav_learn:"Уроки",nav_quiz:"Квиз",nav_gloss:"Глоссарий",nav_team:"Создатели",
  theme_auto:"Авто",
  home_eyebrow:"Финансовая грамотность для молодых",
  home_title:"Опора под ногами —<br>без аскезы и тревоги",
  home_lead:"Платформа для студентов и молодых специалистов: простые расчёты, короткие уроки и честный разговор о деньгах. Не нужно отказываться от жизни — нужно появиться в ней с запасом прочности.",
  home_btn1:"Открыть калькуляторы",home_btn2:"Начать с урока",
  p1_t:"Подушка безопасности",p1_d:"3–6 месяцев обязательных расходов избавляют от паники при потере работы или внезапных тратах.",
  p2_t:"Учёт без самобичевания",p2_d:"Цифры нужны, чтобы видеть картину, а не чтобы себя ругать. Достаточно пяти минут в неделю.",
  p3_t:"Сложный процент",p3_d:"Время работает на вас: ранний старт с малыми суммами часто сильнее позднего с большими.",
  p4_t:"Защита от импульса",p4_d:"Правило паузы в 48 часов и отписка от рекламы снижают лишние траты без силы воли.",
  calc_title:"Тренажёры",
  calc_lead_pre:"Двигайте ползунки — результат пересчитывается сразу. Валюта переключается в шапке; расчёт идёт в сумах, курс для USD:",
  calc_lead_post:"сум за $1.",
  c1_title:"Сложный процент и накопления",c1_hint:"Например: 1 млн сум в месяц с первой зарплаты на вклад.",
  c1_s:"Стартовая сумма",c1_m:"Ежемесячный взнос",c1_y:"Срок",c1_r:"Годовая доходность",c1_inf:"Учёт годовой инфляции",c1_inf_off:"выкл",
  c1_out_t:"Итого",c1_out_o:"Свои вложения",c1_out_i:"Доход от процентов",
  c1_leg_o:"Свои вложения",c1_leg_i:"Доход от процентов",
  c1_disc:"Расчёт с ежемесячной капитализацией, без налогов. Это образовательная иллюстрация, а не обещание доходности.",
  c2_title:"Бюджет и подушка безопасности",c2_hint:"Например: стипендия + подработка или первая зарплата.",
  c2_inc:"Доход в месяц",c2_ess:"Обязательные траты (жильё, еда, проезд, связь)",c2_pct:"Откладывать на цели и инвестиции",
  c2_leg_e:"Обязательное",c2_leg_g:"Цели",c2_leg_f:"Свободное",
  c2_c3:"Подушка на 3 мес.",c2_c6:"Подушка на 6 мес.",
  learn_title:"Уроки",learn_lead:"Пять коротких модулей. Каждый — с примером из жизни и интерактивным чек-листом. Прогресс сохраняется в браузере.",
  quiz_title:"Проверь финансовые привычки",quiz_lead:"Шесть ситуаций из жизни. Здесь нет «двоек» — только разбор.",
  gloss_title:"Глоссарий",gloss_lead:"Термины без канцелярита.",gloss_ph:"Поиск: например, «инфляция»",gloss_empty:"Ничего не найдено. Попробуйте другое слово.",
  team_eyebrow:"Команда проекта",team_title:"Создатели платформы",
  team_lead:"Люди, которые придумали, спроектировали, проанализировали и собрали «Капитал Без Суеты».",
  role_lead_sub:"Руководство и концепция",role_lead_desc:"Координация команды, архитектура образовательного продукта, редактура и стратегия развития платформы.",
  role_dev_sub:"Разработка и логика",role_dev_desc:"Интерактивные тренажёры, графика, мультиязычность, интерфейс и техническая реализация проекта.",
  role_des_sub:"Визуал и UX",role_des_desc:"Спокойная цветовая система, типографика, композиция карточек и визуальная эстетика без информационного шума.",
  role_ana_sub:"Финансовая модель",role_ana_desc:"Формулы сложного процента, структура бюджета, реалистичные кейсы для студентов и проверка расчётов.",
  tech_badge:"Технический раздел",tech_title:"Поддержка, баг-репорты и предложения",
  tech_desc:"Нашли неточность в расчётах, ошибку в интерфейсе или хотите предложить идею для нового модуля? Напишите напрямую в Telegram.",
  tech_contact_label:"Контакт для связи",
  footer:"Материалы образовательные и не являются инвестиционной рекомендацией. Курсы и ставки в примерах условные.",
  /* Динамические строки */
  unit_bln:"млрд",unit_mln:"млн",unit_sum:"сум",
  yr_1:"год",yr_2_4:"года",yr_5:"лет",
  chart_tip:(yr,tot,own,intr)=>`Год <strong>${yr}</strong>: всего <strong>${tot}</strong> (вложено ${own}, проценты ${intr})`,
  inf_msg:(rate,yStr,real)=>`С учётом инфляции ${rate}% в год покупательная способность через ${yStr} составит примерно <b>${real}</b> в сегодняшних ценах.`,
  save_in:(m)=>`накопится за ${m} мес.`,save_need:"нужны отчисления на цели",
  b_warn:"Обязательные траты и цели вместе превышают доход. Попробуйте снизить долю накоплений на время или пересмотреть крупную статью — чаще всего это жильё или подписки.",
  b_high:"Обязательные траты занимают больше 60% дохода — запас прочности невелик. Начните хотя бы с 5–10% на подушку и ищите, где можно снизить постоянные платежи.",
  b_low_free:"Свободных денег мало: риск «сорваться». Заложите в бюджет «карманные» деньги без отчёта — это защищает весь план.",
  b_good:"Хорошая структура: база покрыта, цели финансируются, и на жизнь остаётся достаточно. Ориентир для ровного бюджета — около 50/20/30.",
  l_min:"мин",l_chk:"чек-лист",l_done:"Изучено",l_todo:"Не изучено",l_steps:(a,b)=>`Шаги: ${a}/${b}`,
  l_read:"мин чтения",l_ex:"Пример из жизни.",l_chk_h:(a,b)=>`Чек-лист действий (${a} из ${b})`,
  l_btn_unmark:"Снять отметку «Изучено»",l_btn_mark:"Отметить как изученное",l_btn_close:"Закрыть",
  q_step:(a,b)=>`Ситуация ${a} из ${b}`,q_restart:"Начать заново",q_next:"Дальше",q_res:"Показать результат",
  q_prof_eyebrow:"Ваш профиль",q_score:(a,b)=>`Результат: ${a} из ${b}`,
  q_rec:(t,tag,m)=>`<b>С чего начать прямо сейчас:</b> рекомендуем открыть урок «${t}» (${tag} · ${m} мин).`,
  q_go_lesson:"Открыть этот урок",q_again:"Пройти ещё раз"
},
en:{
  page_title:"Calm Capital — Financial Literacy for Young Adults",
  brand:"Calm Capital",
  nav_calc:"Calculators",nav_learn:"Lessons",nav_quiz:"Quiz",nav_gloss:"Glossary",nav_team:"Creators",
  theme_auto:"Auto",
  home_eyebrow:"Financial literacy for young adults",
  home_title:"Solid ground under your feet —<br>no austerity, no anxiety",
  home_lead:"A platform for students and young professionals: clear calculators, short lessons, and an honest look at money. You don't need to give up living — just show up with a margin of safety.",
  home_btn1:"Open calculators",home_btn2:"Start with a lesson",
  p1_t:"Emergency Fund",p1_d:"3–6 months of essential expenses protect you from panic during job loss or sudden emergencies.",
  p2_t:"Guilt-Free Tracking",p2_d:"Numbers exist to give you clarity, not to judge yourself. Five minutes a week is plenty.",
  p3_t:"Compound Interest",p3_d:"Time works in your favor: starting early with small amounts often beats starting late with big ones.",
  p4_t:"Impulse Protection",p4_d:"A 48-hour pause rule and muting promo spam cut unnecessary spending without relying on willpower.",
  calc_title:"Simulators",
  calc_lead_pre:"Move the sliders — results update instantly. Switch currency in the header; base math is in UZS, USD rate:",
  calc_lead_post:"UZS per $1.",
  c1_title:"Compound Interest & Savings",c1_hint:"Example: saving 1M UZS a month from your first paycheck.",
  c1_s:"Initial deposit",c1_m:"Monthly contribution",c1_y:"Duration",c1_r:"Annual return",c1_inf:"Annual inflation adjustment",c1_inf_off:"off",
  c1_out_t:"Total",c1_out_o:"Your contributions",c1_out_i:"Interest earned",
  c1_leg_o:"Your contributions",c1_leg_i:"Interest earned",
  c1_disc:"Calculated with monthly compounding, before taxes. Educational illustration only, not a guaranteed return.",
  c2_title:"Budget & Emergency Fund",c2_hint:"Example: stipend + side job or your first salary.",
  c2_inc:"Monthly income",c2_ess:"Essential expenses (rent, food, transit, phone)",c2_pct:"Save for goals & investing",
  c2_leg_e:"Essentials",c2_leg_g:"Goals",c2_leg_f:"Flexible",
  c2_c3:"3-month buffer",c2_c6:"6-month buffer",
  learn_title:"Lessons",learn_lead:"Five bite-sized modules. Each comes with a real-life example and an interactive checklist. Progress is saved in your browser.",
  quiz_title:"Check Your Money Habits",quiz_lead:"Six everyday situations. No failing grades — just practical breakdowns.",
  gloss_title:"Glossary",gloss_lead:"Finance terms in plain language.",gloss_ph:"Search: e.g., “inflation”",gloss_empty:"Nothing found. Try another keyword.",
  team_eyebrow:"Project Team",team_title:"Platform Creators",
  team_lead:"The people who conceived, designed, analyzed, and built Calm Capital.",
  role_lead_sub:"Leadership & Product Vision",role_lead_desc:"Team coordination, educational product architecture, editorial direction, and platform strategy.",
  role_dev_sub:"Engineering & Logic",role_dev_desc:"Interactive simulators, SVG charts, localization engine, UI interactions, and technical implementation.",
  role_des_sub:"Visuals & UX",role_des_desc:"Calm color system, typography, card composition, and clutter-free visual aesthetics.",
  role_ana_sub:"Financial Modeling",role_ana_desc:"Compound interest formulas, budget structure, realistic student cases, and calculation verification.",
  tech_badge:"Technical Section",tech_title:"Support, Bug Reports & Feedback",
  tech_desc:"Spotted a calculation issue, a UI bug, or want to suggest a new module? Reach out directly on Telegram.",
  tech_contact_label:"Direct contact",
  footer:"Educational content only; does not constitute investment advice. Exchange rates and returns in examples are illustrative.",
  unit_bln:"B",unit_mln:"M",unit_sum:"UZS",
  yr_1:"year",yr_2_4:"years",yr_5:"years",
  chart_tip:(yr,tot,own,intr)=>`Year <strong>${yr}</strong>: total <strong>${tot}</strong> (invested ${own}, interest ${intr})`,
  inf_msg:(rate,yStr,real)=>`Accounting for ${rate}% annual inflation, purchasing power after ${yStr} will be roughly <b>${real}</b> in today's money.`,
  save_in:(m)=>`ready in ${m} mo.`,save_need:"set a goal contribution > 0",
  b_warn:"Essentials and goals together exceed your income. Try lowering your savings rate temporarily or trimming a major fixed cost like housing or subscriptions.",
  b_high:"Essentials take over 60% of your income — your safety margin is thin. Start with even 5–10% for your buffer and look for fixed costs to optimize.",
  b_low_free:"Very little guilt-free spending left: high risk of burnout. Leave room for personal pocket money to keep the whole plan sustainable.",
  b_good:"Balanced structure: basics are covered, goals are funded, and you still have room to enjoy life. A steady benchmark is around 50/20/30.",
  l_min:"min",l_chk:"checklist",l_done:"Completed",l_todo:"Not started",l_steps:(a,b)=>`Steps: ${a}/${b}`,
  l_read:"min read",l_ex:"Real-life example.",l_chk_h:(a,b)=>`Action checklist (${a} of ${b})`,
  l_btn_unmark:"Unmark as completed",l_btn_mark:"Mark as completed",l_btn_close:"Close",
  q_step:(a,b)=>`Scenario ${a} of ${b}`,q_restart:"Start over",q_next:"Next",q_res:"See results",
  q_prof_eyebrow:"Your Profile",q_score:(a,b)=>`Score: ${a} of ${b}`,
  q_rec:(t,tag,m)=>`<b>Where to start right now:</b> we recommend opening the lesson “${t}” (${tag} · ${m} min).`,
  q_go_lesson:"Open this lesson",q_again:"Take quiz again"
},
uz:{
  page_title:"Shoshmasdan Kapital — Yoshlar uchun moliyaviy savodxonlik",
  brand:"Shoshmasdan Kapital",
  nav_calc:"Kalkulyatorlar",nav_learn:"Darslar",nav_quiz:"Kviz",nav_gloss:"Lug‘at",nav_team:"Mualliflar",
  theme_auto:"Avto",
  home_eyebrow:"Yoshlar uchun moliyaviy savodxonlik",
  home_title:"Oyoq ostidagi tayanch —<br>cheklov va xavotirsiz",
  home_lead:"Talabalar va yosh mutaxassislar uchun platforma: sodda hisob-kitoblar, qisqa darslar va pul haqida ochiq suhbat. Hayotdan voz kechish shart emas — unda xavfsizlik zaxirasi bilan harakat qilish muhim.",
  home_btn1:"Kalkulyatorlarni ochish",home_btn2:"Darsdan boshlash",
  p1_t:"Xavfsizlik yostiqchasi",p1_d:"3–6 oylik majburiy xarajatlar zaxirasi ish yo‘qotilganda yoki kutilmagan chiqimlarda vahimadan asraydi.",
  p2_t:"O‘zni ayblamay hisob yuritish",p2_d:"Raqamlar o‘zingizni koyish uchun emas, vaziyatni ko‘rish uchun kerak. Haftasiga besh daqiqa kifoya.",
  p3_t:"Murakkab foiz",p3_d:"Vaqt sizning foydangizga ishlaydi: kichik summa bilan erta boshlash ko‘pincha katta summa bilan kech boshlashdan kuchliroq.",
  p4_t:"Impulsiv xaridlardan himoya",p4_d:"48 soatlik pauza qoidasi va reklamalardan chiqish iroda kuchini qiynamasdan ortiqcha xarajatlarni kamaytiradi.",
  calc_title:"Trenajyorlar",
  calc_lead_pre:"Slayderlarni suring — natija darhol qayta hisoblanadi. Valyuta tepada almashadi; hisob so‘mda, USD kursi:",
  calc_lead_post:"so‘m ($1 uchun).",
  c1_title:"Murakkab foiz va jamg‘arma",c1_hint:"Masalan: birinchi maoshdan oyiga 1 mln so‘mdan omonatga qo‘yish.",
  c1_s:"Boshlang‘ich summa",c1_m:"Oylik badal",c1_y:"Muddat",c1_r:"Yillik daromadlilik",c1_inf:"Yillik inflyatsiya hisobi",c1_inf_off:"o‘chiq",
  c1_out_t:"Jami",c1_out_o:"O‘z mablag‘ingiz",c1_out_i:"Foizlardan daromad",
  c1_leg_o:"O‘z mablag‘ingiz",c1_leg_i:"Foizlardan daromad",
  c1_disc:"Oylik kapitallashuv bilan, soliqlarsiz hisoblangan. Bu ta’limiy misol bo‘lib, daromad kafolati emas.",
  c2_title:"Byudjet va xavfsizlik yostiqchasi",c2_hint:"Masalan: stipendiya + qo‘shimcha ish yoki birinchi maosh.",
  c2_inc:"Oylik daromad",c2_ess:"Majburiy xarajatlar (ijara, ovqat, yo‘l, aloqa)",c2_pct:"Maqsadlar va investitsiyaga ajratish",
  c2_leg_e:"Majburiy",c2_leg_g:"Maqsadlar",c2_leg_f:"Erkin",
  c2_c3:"3 oylik zaxira",c2_c6:"6 oylik zaxira",
  learn_title:"Darslar",learn_lead:"Beshta qisqa modul. Har birida hayotiy misol va interaktiv chek-list bor. Jarayon brauzerda saqlanadi.",
  quiz_title:"Moliyaviy odatlaringizni tekshiring",quiz_lead:"Hayotiy oltita vaziyat. Bu yerda «ikki» baho yo‘q — faqat tahlil.",
  gloss_title:"Lug‘at",gloss_lead:"Murakkab atamalar oddiy tilda.",gloss_ph:"Qidiruv: masalan, «inflyatsiya»",gloss_empty:"Hech narsa topilmadi. Boshqa so‘z kiritib ko‘ring.",
  team_eyebrow:"Loyiha jamoasi",team_title:"Platforma yaratuvchilari",
  team_lead:"«Shoshmasdan Kapital» platformasini o‘ylab topgan, loyihalagan, tahlil qilgan va yaratgan jamoa.",
  role_lead_sub:"Boshqaruv va konsepsiya",role_lead_desc:"Jamoani muvofiqlashtirish, ta’lim mahsuloti arxitekturasi, tahrir va platformani rivojlantirish strategiyasi.",
  role_dev_sub:"Dasturlash va mantiq",role_dev_desc:"Interaktiv trenajyorlar, grafiklar, ko‘p tillilik, interfeys va loyihaning texnik amalga oshirilishi.",
  role_des_sub:"Vizual va UX",role_des_desc:"Xotirjam ranglar tizimi, tipografika, kartochkalar kompozitsiyasi va ortiqcha shovqinsiz vizual estetika.",
  role_ana_sub:"Moliyaviy model",role_ana_desc:"Murakkab foiz formulalari, byudjet tuzilmasi, talabalar uchun hayotiy keyslar va hisob-kitoblar tekshiruvi.",
  tech_badge:"Texnik bo‘lim",tech_title:"Qo‘llab-quvvatlash, xatolar va takliflar",
  tech_desc:"Hisob-kitoblarda noaniqlik yoki interfeysda xato topdingizmi, yoki yangi modul uchun g‘oyangiz bormi? Telegram orqali to‘g‘ridan-to‘g‘ri yozing.",
  tech_contact_label:"Aloqa uchun kontakt",
  footer:"Materiallar faqat ta’limiy maqsadda berilgan va investitsiya tavsiyasi hisoblanmaydi. Misollardagi kurs va stavkalar shartli.",
  unit_bln:"mlrd",unit_mln:"mln",unit_sum:"so‘m",
  yr_1:"yil",yr_2_4:"yil",yr_5:"yil",
  chart_tip:(yr,tot,own,intr)=>`${yr}-yil: jami <strong>${tot}</strong> (kiritilgan ${own}, foizlar ${intr})`,
  inf_msg:(rate,yStr,real)=>`Yillik ${rate}% inflyatsiya hisobga olinsa, ${yStr}dan keyin jamg‘armaning xarid qobiliyati bugungi narxlarda taxminan <b>${real}</b> ga teng bo‘ladi.`,
  save_in:(m)=>`${m} oyda yig‘iladi`,save_need:"maqsadlarga ulush ajrating",
  b_warn:"Majburiy xarajatlar va maqsadlar birgalikda daromaddan oshib ketdi. Vaqtincha jamg‘arma ulushini kamaytiring yoki yirik xarajatni (ijara, obunalar) qayta ko‘rib chiqing.",
  b_high:"Majburiy xarajatlar daromadning 60% dan ko‘pini egallayapti — zaxira kichik. Zaxira uchun kamida 5–10% dan boshlang va doimiy to‘lovlarni kamaytirish yo‘lini izlang.",
  b_low_free:"Erkin mablag‘ juda kam: rejadan chiqib ketish xavfi bor. Hisobotsiz «cho‘ntak puli» qoldiring — bu butun rejani barqaror ushlaydi.",
  b_good:"Yaxshi tuzilma: asosiy xarajatlar yopilgan, maqsadlarga pul ajratilgan va o‘zingizga ham yetarli mablag‘ qolgan. Barqaror byudjet mo‘ljali — 50/20/30.",
  l_min:"daq",l_chk:"chek-list",l_done:"O‘rganildi",l_todo:"O‘rganilmagan",l_steps:(a,b)=>`Qadamlar: ${a}/${b}`,
  l_read:"daq o‘qish",l_ex:"Hayotiy misol.",l_chk_h:(a,b)=>`Harakatlar chek-listi (${b} tadan ${a})`,
  l_btn_unmark:"«O‘rganildi» belgisini olish",l_btn_mark:"O‘rganilgan deb belgilash",l_btn_close:"Yopish",
  q_step:(a,b)=>`${b} tadan ${a}-vaziyat`,q_restart:"Qaytadan boshlash",q_next:"Keyingisi",q_res:"Natijani ko‘rish",
  q_prof_eyebrow:"Sizning profilingiz",q_score:(a,b)=>`Natija: ${b} balldan ${a}`,
  q_rec:(t,tag,m)=>`<b>Hozir nimadan boshlash kerak:</b> «${t}» darsini ochishni tavsiya qilamiz (${tag} · ${m} daq).`,
  q_go_lesson:"Ushbu darsni ochish",q_again:"Qayta topshirish"
}
};

const tr=k=>I18N[lang][k]||I18N.ru[k]||k;
function yrWord(y){
  if(lang==="en")return y===1?tr("yr_1"):tr("yr_5");
  if(lang==="uz")return tr("yr_1");
  return (y%10==1&&y!=11)?tr("yr_1"):(y%10>1&&y%10<5&&(y<10||y>20)?tr("yr_2_4"):tr("yr_5"));
}

/* ===== Форматирование валют ===== */
const rate=()=>{
  const raw=$("rate").value.replace(/\D/g,"");
  return Math.max(1,+raw||12000);
};
const nf=n=>Math.round(n).toLocaleString("ru-RU");
function fmt(u){
  if(cur==="USD"){const v=u/rate();return "$"+(v>=100?nf(v):v.toLocaleString("ru-RU",{maximumFractionDigits:1}))}
  if(u>=1e9)return (u/1e9).toLocaleString("ru-RU",{maximumFractionDigits:2})+" "+tr("unit_bln");
  if(u>=1e6)return (u/1e6).toLocaleString("ru-RU",{maximumFractionDigits:2})+" "+tr("unit_mln");
  return nf(u)+" "+tr("unit_sum");
}
const money=t=>t.replace(/\[\[(\d+)\]\]/g,(_,n)=>"<b>"+fmt(+n)+"</b>");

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

/* ===== Переключение языка ===== */
function applyLang(){
  document.documentElement.lang=lang;
  document.title=tr("page_title");
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    el.textContent=tr(el.dataset.i18n);
  });
  $("homeTitle").innerHTML=tr("home_title");
  $("gs").placeholder=tr("gloss_ph");
  document.querySelectorAll("#lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang));
}
document.querySelectorAll("#lang button").forEach(b=>b.onclick=()=>{
  lang=b.dataset.l;store.lang=lang;save();
  applyLang();renderAll();quiz();
});

/* ===== Навигация ===== */
const views=["home","calc","learn","quiz","gloss","team"];
function show(){
  const h=location.hash.slice(1);
  const v=views.includes(h)?h:"home";
  views.forEach(x=>$(x).classList.toggle("on",x===v));
  document.querySelectorAll("#nav button").forEach(b=>{
    const on=b.dataset.v===v;
    b.classList.toggle("on",on);
    if(on)b.setAttribute("aria-current","page");
    else b.removeAttribute("aria-current");
  });
  window.scrollTo(0,0);
}
$("logoBtn").onclick=()=>{location.hash="home"};
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>{location.hash=b.dataset.v});
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{location.hash=b.dataset.go});
window.addEventListener("hashchange",show);
document.querySelectorAll("#cur button").forEach(b=>b.onclick=()=>{
  cur=b.dataset.c;store.cur=cur;save();
  document.querySelectorAll("#cur button").forEach(x=>x.classList.toggle("on",x===b));
  renderAll();
});
$("rate").oninput=()=>{
  $("rate").value=$("rate").value.replace(/\D/g,"");
  renderAll();
};

/* ===== Калькулятор сложного процента ===== */
let lastPts=[];
function setChartTip(i){
  const p=lastPts[i];
  if(!p)return;
  $("chartTip").innerHTML=tr("chart_tip")(i+1,fmt(p.tot),fmt(p.own),fmt(p.tot-p.own));
}
function calc1(){
  const s=+$("s").value,m=+$("m").value,y=+$("y").value,r=+$("r").value/100/12,inf=+$("inf").value/100;
  $("vS").textContent=fmt(s);$("vM").textContent=fmt(m);
  $("vY").textContent=y+" "+yrWord(y);
  $("vR").textContent=$("r").value+"%";
  $("vInf").textContent=inf>0?$("inf").value+"%":tr("c1_inf_off");
  let b=s,pts=[];
  for(let i=1;i<=y*12;i++){b=b*(1+r)+m;if(i%12==0)pts.push({own:s+m*i,tot:b})}
  lastPts=pts;
  const L=pts[pts.length-1];
  $("oT").textContent=fmt(L.tot);$("oO").textContent=fmt(L.own);$("oI").textContent=fmt(L.tot-L.own);
  const realBox=$("oReal");
  if(inf>0){
    const real=L.tot/Math.pow(1+inf,y);
    realBox.style.display="block";
    realBox.innerHTML=tr("inf_msg")($("inf").value,y+" "+yrWord(y),fmt(real));
  }else{
    realBox.style.display="none";
  }
  const W=640,H=250,px=52,pb=26,pt=14,max=L.tot||1,bw=(W-px-8)/pts.length;
  let g="";
  for(let k=0;k<=3;k++){const yy=pt+(H-pb-pt)*(1-k/3);g+=`<line x1="${px}" x2="${W-4}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${px-6}" y="${yy+4}" text-anchor="end">${fmt(max*k/3)}</text>`}
  pts.forEach((p,i)=>{
    const h1=(H-pb-pt)*p.own/max,h2=(H-pb-pt)*(p.tot-p.own)/max,x=px+i*bw+bw*.12,w=bw*.76,yb=H-pb;
    g+=`<g class="bar-col" data-idx="${i}" tabindex="0" role="button"><rect x="${x}" y="${yb-h1}" width="${w}" height="${h1}" fill="var(--em)" rx="2"></rect><rect x="${x}" y="${yb-h1-h2}" width="${w}" height="${h2}" fill="var(--am)" rx="2"></rect><rect x="${x}" y="${pt}" width="${w}" height="${H-pb-pt}" fill="transparent"></rect></g>`;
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
    $("t"+k).textContent=goal>0?tr("save_in")(Math.ceil(t/goal)):tr("save_need")});
  const n=$("bn");n.className="note";
  if(free<0){n.classList.add("warn");n.textContent=tr("b_warn")}
  else if(ess/inc>.6)n.textContent=tr("b_high")
  else if(free/inc<.15)n.textContent=tr("b_low_free")
  else n.textContent=tr("b_good")
}
["s","m","y","r","inf"].forEach(i=>$(i).oninput=calc1);["inc","ess","pct"].forEach(i=>$(i).oninput=calc2);

/* ===== Уроки (RU / EN / UZ) ===== */
const LESSONS={
ru:[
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
 ch:["Отпишитесь от рекламных рассылок и блогеров, после которых хочется купить","Введите правило паузы: 48 часов на покупку выше определённой суммы","Удалите сохранённые карты из маркетплейсов","Выделите бюджет на «приятные мелочи» — тогда срывов меньше","Разбирайте покупки спокойно, без самообвинений"]}
],
en:[
{t:"First Paycheck & Stress-Free Budgeting",tag:"Budget",min:6,
 intro:"Your first paycheck is a crossroads: it's easy to spend everything in two weeks or go into extreme austerity and burn out. The sweet spot is a simple allocation rule.",
 ex:"Dilnoza, 22, a junior analyst, takes home [[6000000]]. She splits it 50/20/30: [[3000000]] for essentials (room rent, food, transit), [[1200000]] for her buffer and goals, and [[1800000]] for guilt-free living. Three months later, she already has her first reserve.",
 ch:["Transfer your savings share to a separate account on payday","List only 5–7 recurring essential bills — skip tiny details","Set aside guilt-free pocket money with zero tracking required","Spend 5 minutes once a week comparing actual spending to your plan"]},
{t:"Emergency Fund: Where to Keep It & How Much",tag:"Savings",min:7,
 intro:"An emergency fund is insurance, not an investment. Its job is to stay accessible and not lose value too fast. Calculate its size from essential expenses, not total income.",
 ex:"Jasur, 24, spends [[3500000]] a month on essentials. His 3-month target is [[10500000]], and 6 months is [[21000000]]. He keeps it in a flexible savings deposit with top-up and withdrawal access: slightly lower yield, but same-day liquidity.",
 ch:["Calculate your monthly essential expenses and multiply by 3","Open a separate account unlinked from your everyday spending card","Pick a safe account with 1–2 day access to your cash","Building your buffer comes first — before any investing","If you're a student with no steady income, start with 1 month of essentials"]},
{t:"Loans, Installments & BNPL Traps",tag:"Debt",min:7,
 intro:"“Zero-interest” installments feel painless, yet they quietly eat up future paychecks. The key metric is your debt-to-income ratio: under 30% is manageable, and under 15–20% is comfortable.",
 ex:"Madina, 21, a student, bought a phone on a 12-month plan for [[9000000]] — [[750000]] a month. Then she added headphones and a laptop. On a [[4000000]] income, payments hit [[1900000]] — nearly half, leaving nothing for savings.",
 ch:["Add up all monthly installment payments, not just the biggest one","Keep total debt payments below 30% of your monthly income","Check the final total price and late-payment penalties","Ask yourself: would I buy this today if I had to pay cash upfront?","Never open a new installment plan before closing the current one"]},
{t:"Investing Basics & Inflation Explained Simply",tag:"Investing",min:8,
 intro:"Inflation is rising prices: over time, the same money buys less. Cash sitting idle quietly loses purchasing power. Investing helps counter inflation, though returns involve risk and are never guaranteed.",
 ex:"Kamola saves [[1000000]] a month. With 8% annual inflation and zero yield, her savings buy noticeably less after 5 years. She splits her money: emergency cash stays in a bank deposit, while long-term funds go into diversified assets rather than one “hot” tip.",
 ch:["Build your emergency fund before investing","Never invest money you will need within the next 2–3 years","Diversify: don't put everything into a single asset","Be skeptical of promises like “guaranteed +50% a month”","Consistent small contributions beat trying to time the market"]},
{t:"Spending Psychology: Impulse Buys & Social Media",tag:"Habits",min:6,
 intro:"Impulse buying isn't weak willpower — it's the result of engineered triggers: countdown timers, “only 2 left,” and curated influencer feeds. Changing your environment works better than fighting yourself.",
 ex:"Timur, 25, realized he was spending [[1500000]] a month on food delivery and marketplaces after late-night scrolling. He deleted shopping apps and introduced a 48-hour cart rule. Two-thirds of his urges vanished within two days.",
 ch:["Unsubscribe from promo emails and accounts that trigger shopping urges","Use a 48-hour cooling-off rule for purchases above a set limit","Remove saved payment cards from online marketplaces","Budget a small allowance for fun treats to prevent binge spending","Review past purchases calmly without self-blame"]}
],
uz:[
{t:"Birinchi maosh va stressiz byudjet",tag:"Byudjet",min:6,
 intro:"Birinchi maosh — ikki haftada hammasini sarflab yuborish yoki qattiq tejamkorlikka o‘tib charchab qolish oson bo‘lgan palla. Oltin o‘rtalik — oddiy taqsimot qoidasi.",
 ex:"22 yoshli kichik tahlilchi Dilnoza qo‘liga [[6000000]] oladi. U daromadni «50/20/30» bo‘yicha bo‘ladi: [[3000000]] — majburiy xarajatlar (ijara, ovqat, yo‘l), [[1200000]] — yostiqcha va maqsadlar, [[1800000]] — o‘zini ayblamay yashash uchun. Uch oyda unda ilk zaxira paydo bo‘ldi.",
 ch:["Maosh tushgan kuni darhol «o‘z ulushingizni» alohida hisobga o‘tkazing","Faqat 5–7 ta majburiy to‘lovni yozing — mayda-chuydalarsiz","Hisobot talab qilinmaydigan «cho‘ntak puli» ajrating","Haftasiga bir marta 5 daqiqa vaqt ajratib xarajatlarni reja bilan solishtiring"]},
{t:"Moliyaviy yostiqcha: qayerda saqlash va qanday hisoblash",tag:"Jamg‘arma",min:7,
 intro:"Yostiqcha — investitsiya emas, sug‘urta. Uning vazifasi qo‘l ostida bo‘lish va tez qadrsizlanmaslik. Miqdori daromaddan emas, majburiy xarajatlardan kelib chiqib hisoblanadi.",
 ex:"24 yoshli Jasur oyiga majburiy xarajatlarga [[3500000]] sarflaydi. 3 oylik maqsad — [[10500000]], 6 oylik — [[21000000]]. U pulni to‘ldirish va yechib olish imkoni bor jamg‘arma omonatida saqlaydi: foizi biroz pastroq, lekin pul o‘sha kuniyoq tayyor.",
 ch:["Bir oylik majburiy xarajatlarni hisoblang va 3 ga ko‘paytiring","Kundalik kartaga ulanmagan alohida hisob oching","Pulni 1–2 kunda olish mumkin bo‘lgan vositani tanlang","Yostiqchani to‘ldirish — har qanday investitsiyadan oldingi birinchi maqsad","Agar daromadsiz talaba bo‘lsangiz — bir oylik xarajat zaxirasidan boshlang"]},
{t:"Kreditlar, muddatli to‘lov va BNPL tuzoqlari",tag:"Qarzlar",min:7,
 intro:"«Ortiqcha to‘lovsiz» muddatli to‘lov qulay ko‘rinadi, lekin kelajakdagi daromadni sezdirmay yeb qo‘yadi. Asosiy ko‘rsatkich — qarz yuki: daromadning 30% gacha qismi xavfsiz, 15–20% gacha qulay hisoblanadi.",
 ex:"21 yoshli talaba Madina 12 oyga [[9000000]] ga smartfon oldi — oyiga [[750000]] dan. Keyin quloqchin va noutbuk qo‘shdi. [[4000000]] daromadda oylik to‘lovlar [[1900000]] ga yetdi — deyarli yarmi. Endi yostiqchaga pul ortmayapti.",
 ch:["Faqat yiriklarini emas, barcha oylik to‘lovlarni qo‘shib hisoblang","Kredit yuki daromadning 30% idan oshmasligi kerak","Yakuniy narx va kechikish jarimalarini diqqat bilan o‘qing","O‘zingizga savol bering: hozir naqd pulga ham shuni olarmidim?","Avvalgisi yopilmaguncha yangi muddatli to‘lov olmang"]},
{t:"Boshlang‘ich investitsiyalar va inflyatsiya oddiy tilda",tag:"Investitsiya",min:8,
 intro:"Inflyatsiya — narxlarning o‘sishi: vaqt o‘tishi bilan o‘sha pulga kamroq narsa sotib olish mumkin. Jamg‘arma daromadsiz yotsa, xarid qobiliyatini yo‘qotadi. Investitsiya bunga qarshi vosita, ammo daromad kafolatlanmagan.",
 ex:"Kamola oyiga [[1000000]] jamg‘aradi. Yillik 8% inflyatsiya va nol daromadda 5 yildan keyin uning puli sezilarli qadrsizlanadi. U mablag‘ni bo‘ladi: yostiqcha — omonatda, uzoq muddatli qism — bitta «qaynoq» g‘oyaga emas, diversifikatsiyalangan vositalarga.",
 ch:["Avval xavfsizlik yostiqchasi, keyin investitsiya","Yaqin 2–3 yilda kerak bo‘ladigan pulni investitsiyaga tikmang","Diversifikatsiya qiling: hamma pulni bitta aktivga qo‘ymang","«Oyiga +50% kafolatlangan» kabi va’dalarga shubha bilan qarang","Muntazam kichik badal bozor vaqtini topishga urinishdan yaxshiroq"]},
{t:"Xarajatlar psixologiyasi: impulsiv xaridlar va ijtimoiy tarmoqlar",tag:"Odatlar",min:6,
 intro:"Impulsiv xaridlar — iroda kuchsizligi emas, puxta o‘ylangan muhit natijasi: taymerli chegirmalar, «2 dona qoldi», chiroyli blogerlar. O‘zingiz bilan emas, triggerlar bilan kurashish foydaliroq.",
 ex:"25 yoshli Temur kechki skrollingdan keyin ovqat yetkazib berish va marketpleyslarga oyiga [[1500000]] sarflayotganini payqadi. U ilovalarni o‘chirdi va 48 soat qoidasini kiritdi: tovar savatda ikki sutka turadi. Istaklarning uchdan ikki qismi o‘z-o‘zidan yo‘qoldi.",
 ch:["Xarid qilish istagini uyg‘otadigan reklama va blogerlardan obunani bekor qiling","Ma’lum summadan yuqori xaridlar uchun 48 soatlik pauza qoidasini kiriting","Marketpleyslardan saqlangan bank kartalarini o‘chirib tashlang","Rejadan chiqib ketmaslik uchun «yoqimli mayda xaridlar»ga alohida byudjet ajrating","Xaridlarni o‘zingizni ayblamay, xotirjam tahlil qiling"]}
]
};

function getChkDone(i){
  const arr=store["c"+i]||[];
  return LESSONS[lang][i].ch.filter((_,j)=>arr[j]).length;
}
function lessons(){
  const list=LESSONS[lang];
  $("lessons").innerHTML=list.map((l,i)=>{
    const done=!!store["l"+i],cDone=getChkDone(i),cTot=l.ch.length;
    const badge=done?tr("l_done"):(cDone>0?tr("l_steps")(cDone,cTot):tr("l_todo"));
    return `<div class="card lesson" tabindex="0" role="button" data-i="${i}"><div class="meta"><span>${l.tag} · ${l.min} ${tr("l_min")} · ${tr("l_chk")} ${cDone}/${cTot}</span><span class="chip ${done?"":"no"}">${badge}</span></div><h3>${l.t}</h3><p class="hint" style="font-size:15px">${l.intro.slice(0,110)}…</p></div>`;
  }).join("");
  document.querySelectorAll(".lesson").forEach(c=>{const f=()=>openL(+c.dataset.i);c.onclick=f;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}});
  $("pb").style.width=list.filter((_,i)=>store["l"+i]).length/list.length*100+"%";
}
let open_=-1;
function openL(i){
  open_=i;const l=LESSONS[lang][i],d=!!store["l"+i],chk=store["c"+i]||[];
  $("dbody").innerHTML=`<div class="meta hint">${l.tag} · ${l.min} ${tr("l_read")}</div><h2>${l.t}</h2><p>${money(l.intro)}</p><div class="ex"><b>${tr("l_ex")}</b> ${money(l.ex)}</div><h3>${tr("l_chk_h")(getChkDone(i),l.ch.length)}</h3><div class="checklist">${l.ch.map((c,j)=>`<label class="chk-item ${chk[j]?"done":""}"><input type="checkbox" data-ci="${j}" ${chk[j]?"checked":""}><span>${c}</span></label>`).join("")}</div><div class="row" style="margin:20px 0 0"><button class="btn" id="done">${d?tr("l_btn_unmark"):tr("l_btn_mark")}</button><button class="btn ghost" id="cl">${tr("l_btn_close")}</button></div>`;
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

/* ===== Квиз (RU / EN / UZ) ===== */
const QUIZ_DATA={
ru:{
  profiles:{
    high:["Спокойный стратег","У вас уже сложились здоровые привычки: вы сначала думаете, потом платите. Следующий шаг — довести подушку до 6 месяцев и начать инвестировать небольшие суммы."],
    mid:["Осторожный эксперимент","Базовые инстинкты верные, но местами срываетесь на эмоции или перегибаете. Начните с автоматического перевода части дохода и правила паузы на покупки."],
    low:["Живу сегодняшним днём","Это нормально для начала пути. Сделайте один шаг: отдельный счёт и перевод 10% в день зарплаты. Через пару месяцев почувствуете разницу."]
  },
  items:[
    {lesson:0,q:"Пришла первая зарплата. Что делаете в первую очередь?",o:[["Покупаю то, о чём давно мечтал(а), остальное — потом",0,"Мечты важны, но без плана деньги закончатся раньше, чем начнётся следующий месяц."],["Сразу откладываю часть на отдельный счёт, остальное распределяю",2,"Принцип «заплати сначала себе» работает: накопления не зависят от силы воли."],["Откладываю почти всё, живу на минимуме",1,"Дисциплина похвальна, но жёсткая экономия быстро приводит к срыву."]]},
    {lesson:0,q:"Друзья зовут в дорогое кафе, а в бюджете на «развлечения» остаток небольшой.",o:[["Иду и не думаю о цене",0,"Единичный выход не страшен, но систематически это разрушает бюджет."],["Предлагаю другое место или иду, но беру недорогое",2,"Вы сохраняете и общение, и план."],["Отказываюсь и сижу дома",1,"Постоянная изоляция ради экономии — путь к выгоранию."]]},
    {lesson:2,q:"Магазин предлагает телефон в рассрочку на 24 месяца «без переплат».",o:[["Беру: платёж небольшой",0,"Малый платёж — не повод брать. Считайте общую нагрузку и вашу цель."],["Считаю, сколько составит платёж от дохода, и есть ли у меня подушка",2,"Правильно: рассрочка — это долг, и его надо вписывать в бюджет."],["Беру кредит на большее, чтобы взять модель получше",0,"Эмоциональный выбор — самая дорогая ловушка."]]},
    {lesson:1,q:"Вам внезапно нужно оплатить срочную поездку на [[3000000]].",o:[["Беру в долг или кредит",0,"Без подушки любая неожиданность превращается в долг."],["Снимаю из подушки безопасности и потом восполняю",2,"Для этого подушка и нужна."],["Продаю вещи или отменяю всё",1,"Выход есть, но подушка избавила бы от стресса."]]},
    {lesson:3,q:"Увидели рекламу «Инвестируй [[5000000]] — получай +30% в месяц».",o:[["Вкладываю: шанс упускать нельзя",0,"Обещания гарантированной высокой доходности — главный признак мошенничества."],["Проверяю лицензию и условия, скорее всего откажусь",2,"Скепсис — лучшая защита капитала."],["Прошу совета у друзей и жду отзывов в соцсетях",1,"Отзывы легко подделать. Проверяйте официальные источники."]]},
    {lesson:4,q:"Вечером в соцсетях видите вещь со скидкой «только сегодня».",o:[["Покупаю сразу, пока не закончилась",0,"Дефицит и таймер — приёмы, которые вызывают импульс."],["Откладываю решение на 48 часов",2,"Большинство желаний за это время проходит."],["Игнорирую всё и удаляю приложение",1,"Радикально, но для некоторых это работает."]]}
  ]
},
en:{
  profiles:{
    high:["Calm Strategist","You already have healthy money habits: you think before you spend. Next step — grow your emergency fund to 6 months and start investing modest amounts regularly."],
    mid:["Cautious Experimenter","Your core instincts are solid, though emotions or over-restriction occasionally get in the way. Start with an automatic payday transfer and a 48-hour pause rule."],
    low:["Living in the Moment","Totally normal at the start of your journey. Take one simple step: open a separate account and move 10% on payday. You'll feel the difference in two months."]
  },
  items:[
    {lesson:0,q:"Your first paycheck just arrived. What do you do first?",o:[["Buy what I've been dreaming about, then see what's left",0,"Wishes matter, but without a plan the money runs out before the month ends."],["Move a share to a separate savings account first, then budget the rest",2,"Paying yourself first works because saving doesn't rely on daily willpower."],["Save almost everything and live on bare minimum",1,"Discipline is great, but extreme restriction quickly leads to burnout."]]},
    {lesson:0,q:"Friends invite you to an expensive café, and your “fun” budget is running low.",o:[["Go anyway and ignore the prices",0,"One night out won't hurt, but making it a habit breaks your budget."],["Suggest a cheaper spot or go and order something modest",2,"You protect both your social life and your financial plan."],["Say no and stay home alone",1,"Constant isolation just to save money leads to frustration."]]},
    {lesson:2,q:"A store offers a phone on a 24-month “0% interest” installment plan.",o:[["Take it — the monthly payment looks tiny",0,"A small monthly payment isn't a reason to buy. Check total debt load and priorities."],["Calculate its share of my income and check if I have an emergency buffer",2,"Spot on: an installment plan is still debt and must fit your budget."],["Take a bigger loan to get the flagship model",0,"Emotional upgrading is one of the costliest traps."]]},
    {lesson:1,q:"You suddenly need to pay [[3000000]] for an urgent trip.",o:[["Borrow money or take a quick loan",0,"Without a buffer, every surprise turns into debt."],["Use my emergency fund and refill it afterward",2,"That is literally what an emergency fund is for."],["Sell personal items or cancel everything",1,"It works in a pinch, but a buffer would have saved you the stress."]]},
    {lesson:3,q:"You see an ad: “Invest [[5000000]] — get +30% every month!”",o:[["Jump in — can't miss this chance",0,"Guaranteed sky-high returns are the #1 red flag of a scam."],["Check official licensing and terms — and almost certainly walk away",2,"Healthy skepticism is your capital's best bodyguard."],["Ask friends and read social media comments",1,"Online reviews are easy to fake. Always verify official regulators."]]},
    {lesson:4,q:"Late at night on social media, you spot an item on a “today only” sale.",o:[["Buy immediately before the timer runs out",0,"Scarcity and countdown timers are engineered to trigger impulse buys."],["Wait 48 hours before deciding",2,"Most impulse urges fade away within two days."],["Ignore it and delete the shopping app",1,"Drastic, though removing triggers works well for many people."]]}
  ]
},
uz:{
  profiles:{
    high:["Xotirjam strateg","Sizda sog‘lom moliyaviy odatlar allaqachon shakllangan: avval o‘ylaysiz, keyin to‘laysiz. Keyingi qadam — yostiqchani 6 oygacha yetkazish va kichik summalardan investitsiyani boshlash."],
    mid:["Ehtiyotkor tajribachi","Asosiy instinktlaringiz to‘g‘ri, lekin ba’zan hissiyotga berilasiz yoki haddan tashqari siqilasiz. Maosh kuni avtomatik pul o‘tkazish va 48 soatlik pauza qoidasidan boshlang."],
    low:["Bugungi kun bilan yashovchi","Yo‘l boshida bu tabiiy holat. Bitta oddiy qadam tashlang: alohida hisob oching va maosh kuni 10% o‘tkazing. Ikki oydan keyin farqni sezasiz."]
  },
  items:[
    {lesson:0,q:"Birinchi maosh tushdi. Birinchi navbatda nima qilasiz?",o:[["Anchadan beri orzu qilgan narsamni olaman, qolganini keyin ko‘ramiz",0,"Orzular muhim, lekin rejasiz pul keyingi oygacha yetmay tugaydi."],["Darhol bir qismini alohida hisobga olib qo‘yaman, qolganini taqsimlayman",2,"«Avval o‘zingga to‘la» tamoyili ishlaydi: jamg‘arma iroda kuchiga bog‘liq bo‘lmaydi."],["Deyarli hammasini yig‘aman, eng minimumda yashayman",1,"Intizom yaxshi, lekin qattiq cheklov tez charchashga olib keladi."]]},
    {lesson:0,q:"Do‘stlaringiz qimmat kafega chaqiryapti, «ko‘ngilochar» byudjetda esa kam pul qolgan.",o:[["Boraman va narxlarga qaramayman",0,"Bir martalik chiqish qo‘rqinchli emas, lekin muntazam bo‘lsa byudjetni buzadi."],["Boshqa joy taklif qilaman yoki borib arzonroq narsa olaman",2,"Siz ham muloqotni, ham rejangizni saqlab qolasiz."],["Rad etaman va uyda o‘tiraman",1,"Tejash uchun doimiy yolg‘izlik tez zerikishga olib keladi."]]},
    {lesson:2,q:"Do‘kon telefonni 24 oyga «ortiqcha to‘lovsiz» muddatli to‘lovga taklif qilyapti.",o:[["Olaman: oylik to‘lovi kichkina ekan",0,"Kichik to‘lov olishga sabab emas. Umumiy qarz yuki va maqsadingizni hisoblang."],["To‘lov daromadimning necha foizini tashkil etishini va yostiqcham bor-yo‘qligini tekshiraman",2,"To‘g‘ri: muddatli to‘lov ham qarz va uni byudjetga sig‘dirish kerak."],["Yaxshiroq model olish uchun kattaroq kredit olaman",0,"Hissiy tanlov — eng qimmat tuzoq."]]},
    {lesson:1,q:"Sizga kutilmaganda shoshilinch safar uchun [[3000000]] to‘lash kerak bo‘lib qoldi.",o:[["Qarz yoki kredit olaman",0,"Yostiqchasiz har qanday kutilmagan holat qarzga aylanadi."],["Xavfsizlik yostiqchasidan olaman va keyin o‘rnini to‘ldiraman",2,"Yostiqcha aynan shuning uchun kerak."],["Narsalarimni sotaman yoki hammasini bekor qilaman",1,"Chiqish yo‘li bor, lekin yostiqcha sizni ortiqcha stressdan qutqarardi."]]},
    {lesson:3,q:"Reklama ko‘rdingiz: «[[5000000]] tik — oyiga +30% daromad ol!»",o:[["Tikaman: bunday imkoniyatni qo‘ldan boy berib bo‘lmaydi",0,"Kafolatlangan yuqori daromad va’dasi — firibgarlikning asosiy belgisi."],["Litsenziya va shartlarni tekshiraman, katta ehtimol bilan rad etaman",2,"Sog‘lom shubha — kapitalingizning eng yaxshi himoyasi."],["Do‘stlardan maslahat so‘rayman va izohlarni kutaman",1,"Izohlarni soxtalashtirish oson. Rasmiy manbalarni tekshiring."]]},
    {lesson:4,q:"Kechqurun ijtimoiy tarmoqlarda «faqat bugun» chegirmali narsani ko‘rib qoldingiz.",o:[["Tugab qolmasidan darhol sotib olaman",0,"Tanqislik va taymer — impuls uyg‘otadigan usullar."],["Qarorni 48 soatga kechiktiraman",2,"Istaklarning aksariyati ikki kun ichida o‘tib ketadi."],["E’tibor bermayman va ilovani o‘chirib tashlayman",1,"Keskin chora, lekin ko‘pchilik uchun yaxshi ishlaydi."]]}
  ]
}
};

let qi=0,qs=0,qAns=[];
function restartQuiz(){qi=0;qs=0;qAns=[];quiz()}
function quiz(){
  const b=$("qbox"),qd=QUIZ_DATA[lang],items=qd.items;
  if(qi>=items.length){
    const mx=items.length*2,p=qs/mx;
    const r=p>=.8?qd.profiles.high:p>=.45?qd.profiles.mid:qd.profiles.low;
    const weakIdx=qAns.findIndex(x=>x<2);
    const recLessonIdx=weakIdx>=0?items[weakIdx].lesson:3;
    const recLesson=LESSONS[lang][recLessonIdx];
    b.innerHTML=`<div class="card"><div class="eyebrow">${tr("q_prof_eyebrow")}</div><h2>${r[0]}</h2><p>${r[1]}</p><p class="hint">${tr("q_score")(qs,mx)}</p><div class="rec-box"><div>${tr("q_rec")(recLesson.t,recLesson.tag,recLesson.min)}</div><button class="btn sm" id="goLesson">${tr("q_go_lesson")}</button></div><div class="row" style="margin:18px 0 0"><button class="btn ghost" id="rs">${tr("q_again")}</button></div></div>`;
    $("goLesson").onclick=()=>{location.hash="learn";setTimeout(()=>openL(recLessonIdx),50)};
    $("rs").onclick=restartQuiz;return;
  }
  const q=items[qi];
  b.innerHTML=`<div class="q-head"><div class="qn">${tr("q_step")(qi+1,items.length)}</div>${qi>0?`<button class="btn ghost sm" id="qReset">${tr("q_restart")}</button>`:""}</div><h3 style="font-size:21px;margin:8px 0 16px">${money(q.q)}</h3>`+q.o.map((o,i)=>`<button class="opt" data-i="${i}">${o[0]}</button>`).join("")+`<div id="ex"></div>`;
  if($("qReset"))$("qReset").onclick=restartQuiz;
  b.querySelectorAll(".opt").forEach(btn=>btn.onclick=()=>{
    const o=q.o[+btn.dataset.i];qs+=o[1];qAns[qi]=o[1];
    b.querySelectorAll(".opt").forEach(x=>{x.disabled=true;const s=q.o[+x.dataset.i][1];if(x===btn||s==2)x.classList.add(s==2?"good":s==1?"mid":"bad")});
    $("ex").innerHTML=`<div class="note">${o[2]}</div><div class="row" style="margin:16px 0 0"><button class="btn" id="nx">${qi==items.length-1?tr("q_res"):tr("q_next")}</button><button class="btn ghost" id="qReset2">${tr("q_restart")}</button></div>`;
    $("nx").onclick=()=>{qi++;quiz()};
    $("qReset2").onclick=restartQuiz;
  });
}

/* ===== Глоссарий (RU / EN / UZ) ===== */
const GLOSS_DATA={
ru:[["Инфляция","Рост цен со временем. Из-за неё на те же деньги можно купить всё меньше."],["Сложный процент","Проценты начисляются не только на вложенную сумму, но и на уже накопленные проценты. Чем дольше срок, тем сильнее эффект."],["Ликвидность","Насколько быстро актив можно превратить в деньги без потери в цене. Наличные и счёт — высоколиквидны, квартира — нет."],["Диверсификация","Распределение денег между разными активами, чтобы падение одного не обрушило всё."],["Кэшбэк","Возврат части потраченных денег. Выгоден, только если вы и так собирались купить — иначе это повод тратить больше."],["Кредитная нагрузка","Доля дохода, которая уходит на регулярные платежи по долгам. Выше 30% — тревожный сигнал."],["Подушка безопасности","Резерв на 3–6 месяцев обязательных расходов на случай потери дохода или срочной траты."],["Депозит (вклад)","Деньги, размещённые в банке под процент на определённый срок. Надёжный, но с ограниченной доходностью."],["BNPL","«Купи сейчас — плати потом». Рассрочка, которая подталкивает к покупкам сверх бюджета."],["Финансовая цель","Конкретная сумма и срок: «накопить [[12000000]] за 12 месяцев». Без числа и даты цель остаётся мечтой."]],
en:[["Inflation","The rise in prices over time, meaning the same amount of money gradually buys less."],["Compound Interest","Interest earned not only on your initial deposit, but also on previously accumulated interest. The longer the horizon, the stronger the effect."],["Liquidity","How quickly an asset can be converted into cash without losing value. Cash and savings accounts are highly liquid; real estate is not."],["Diversification","Spreading money across different assets so a drop in one doesn't sink your entire portfolio."],["Cashback","A partial refund on spending. Only helpful for planned purchases — otherwise it tempts you to overspend."],["Debt-to-Income Ratio","The share of your monthly income going toward debt payments. Anything above 30% is a warning sign."],["Emergency Fund","A cash reserve covering 3–6 months of essential expenses for job loss or sudden emergencies."],["Bank Deposit","Money placed in a bank at a set interest rate. Reliable and predictable, though with capped returns."],["BNPL","“Buy Now, Pay Later” — short-term installment plans that often encourage spending beyond your budget."],["Financial Goal","A specific amount and deadline: “save [[12000000]] in 12 months.” Without numbers and a date, a goal stays a wish."]],
uz:[["Inflyatsiya","Vaqt o‘tishi bilan narxlarning o‘sishi. Shu sababli bir xil miqdordagi pulga tobora kamroq narsa sotib olish mumkin."],["Murakkab foiz","Foizlar nafaqat kiritilgan asosiy summaga, balki avval yig‘ilgan foizlarga ham hisoblanadi. Muddat qancha uzoq bo‘lsa, samara shuncha kuchli."],["Likvidlik","Aktivni narxini yo‘qotmasdan qanchalik tez naqd pulga aylantirish mumkinligi. Naqd pul va hisob — yuqori likvidli, kvartira — yo‘q."],["Diversifikatsiya","Bitta aktivning pasayishi hamma mablag‘ni qulatmasligi uchun pulni turli aktivlar o‘rtasida taqsimlash."],["Keshbek","Sarflangan pulning bir qismini qaytarish. Faqat avvaldan rejalashtirilgan xaridlarda foydali — aks holda ko‘proq pul sarflashga undaydi."],["Kredit yuki","Daromadning muntazam qarz to‘lovlariga ketadigan ulushi. 30% dan yuqorisi — xavotirli belgi."],["Xavfsizlik yostiqchasi","Daromad yo‘qotilganda yoki shoshilinch xarajat chiqqanda 3–6 oylik majburiy xarajatlarni qoplaydigan zaxira."],["Depozit (omonat)","Ma’lum muddatga foiz evaziga bankka qo‘yilgan pul. Ishonchli, lekin daromadliligi cheklangan."],["BNPL","«Hozir ol — keyin to‘la». Byudjetdan tashqari xaridlarga undaydigan muddatli to‘lov tizimi."],["Moliyaviy maqsad","Aniq summa va muddat: «12 oyda [[12000000]] yig‘ish». Raqam va sanasiz maqsad shunchaki orzuligicha qoladi."]]
};

function gloss(){
  const q=$("gs").value.trim().toLowerCase(),list=GLOSS_DATA[lang];
  const f=list.filter(g=>(g[0]+g[1]).toLowerCase().includes(q));
  $("gl").innerHTML=f.length?f.map(g=>`<div class="card"><h3>${g[0]}</h3><p class="hint" style="font-size:15px;margin:0">${money(g[1])}</p></div>`).join(""):`<p class="hint">${tr("gloss_empty")}</p>`;
}
$("gs").oninput=gloss;

function renderAll(){
  document.querySelectorAll("#cur button").forEach(x=>x.classList.toggle("on",x.dataset.c===cur));
  calc1();calc2();lessons();gloss();
  if($("dlg").open&&open_>=0)openL(open_);
  quizRefresh();
}
function quizRefresh(){if(qi<QUIZ_DATA[lang].items.length&&!document.querySelector(".opt:disabled"))quiz()}

applyLang();show();renderAll();quiz();
