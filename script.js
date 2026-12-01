/* ===== Безопасность: экранирование HTML ===== */
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));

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
  nav_calc:"Калькуляторы",nav_learn:"Уроки",nav_quiz:"Квиз",nav_gloss:"Глоссарий",nav_reviews:"Отзывы",nav_team:"Создатели",
  theme_auto:"Авто",
  home_eyebrow:"Финансовая грамотность для молодых",
  home_title:"Опора под ногами —<br>без жёстких ограничений и тревоги",
  home_lead:"Платформа для студентов и молодых специалистов: понятные расчёты, короткие уроки и честный разговор о деньгах. Не нужно отказываться от радостей жизни — важно иметь запас прочности.",
  home_btn1:"Открыть калькуляторы",home_btn2:"Начать с урока",
  scroll_hint:"Листайте вниз, чтобы пройти все разделы",
  p1_t:"Подушка безопасности",p1_d:"Запас на 3–6 месяцев обязательных расходов спасает от паники при потере работы или срочных тратах.",
  p2_t:"Учёт без чувства вины",p2_d:"Цифры нужны, чтобы видеть реальную картину, а не ругать себя. Достаточно пяти минут в неделю.",
  p3_t:"Сложный процент",p3_d:"Время работает на вас: ранний старт с небольших сумм часто эффективнее позднего с крупными.",
  p4_t:"Защита от импульса",p4_d:"Пауза в 48 часов перед покупкой и отписка от рекламы сокращают лишние траты без борьбы с собой.",
  calc_title:"Тренажёры",
  calc_lead_pre:"Вписывайте любые суммы вручную или двигайте ползунки — расчёт обновится сразу. Валюта меняется в шапке; базовый расчёт в сумах, курс USD:",
  calc_lead_post:"сум за $1.",
  c1_title:"Сложный процент и накопления",c1_hint:"Например: откладывать 1 млн сум в месяц с первой зарплаты.",
  c1_s:"Стартовая сумма",c1_m:"Ежемесячный взнос",c1_y:"Срок",c1_r:"Годовая доходность",c1_inf:"Годовая инфляция",
  c1_out_t:"Итого",c1_out_o:"Свои вложения",c1_out_i:"Доход от процентов",
  c1_leg_o:"Свои вложения",c1_leg_i:"Доход от процентов",
  c1_disc:"Расчёт с ежемесячным начислением процентов, без налогов. Это учебный пример, а не гарантия дохода.",
  c2_title:"Бюджет и подушка безопасности",c2_hint:"Например: стипендия + подработка или первая зарплата.",
  c2_inc:"Доход в месяц",c2_ess:"Обязательные траты",c2_pct:"Доля на цели и накопления",
  c2_leg_e:"Обязательное",c2_leg_g:"Цели",c2_leg_f:"Свободное",
  c2_c3:"Подушка на 3 мес.",c2_c6:"Подушка на 6 мес.",
  c3_badge:"Планировщик цели",c3_title:"Обратный расчёт: сколько откладывать под вашу цель",
  c3_hint:"Укажите стоимость цели (ноутбук, обучение, подушка или поездка) и срок — покажем точный ежемесячный шаг с учётом дохода по вкладу и без него.",
  c3_target:"Сумма цели",c3_months:"Срок достижения",c3_mo_unit:"мес.",c3_rate:"Ставка вклада",
  c3_out_save:"Откладывать в месяц",c3_out_plain:"Без процентов (в копилку)",c3_out_bonus:"Проценты добавят",
  learn_title:"Уроки",learn_lead:"Пять коротких уроков. В каждом — пример из жизни и интерактивный список шагов. Прогресс сохраняется в браузере.",
  quiz_title:"Проверь финансовые привычки",quiz_lead:"Шесть ситуаций из жизни. Здесь нет «двоек» — только полезный разбор.",
  gloss_title:"Глоссарий",gloss_lead:"Финансовые термины простыми словами.",gloss_ph:"Поиск: например, «инфляция»",gloss_empty:"Ничего не найдено. Попробуйте другое слово.",
  rev_title:"Оценка и отзывы",rev_lead:"Оцените платформу и поделитесь впечатлением — ваш отзыв появится в общей ленте.",
  rev_form_title:"Оставить отзыв",rev_name_lbl:"Ваше имя",rev_name_ph:"Например, Азиз",
  rev_rate_lbl:"Оценка сайта",rev_text_lbl:"Комментарий",rev_text_ph:"Что понравилось или что стоит улучшить?",
  rev_btn:"Опубликовать отзыв",rev_err:"Заполните имя и комментарий.",rev_ok:"Спасибо! Отзыв добавлен.",
  rev_count:(n)=>`Всего отзывов: ${n}`,
  team_eyebrow:"Команда проекта",team_title:"Создатели платформы",
  team_lead:"Люди, которые придумали, спроектировали, проверили и собрали «Капитал Без Суеты».",
  role_lead_sub:"Руководство и концепция",role_lead_desc:"Координация команды, структура учебных материалов, редактура и развитие платформы.",
  role_dev_sub:"Разработка и логика",role_dev_desc:"Интерактивные калькуляторы, графики, перевод на три языка, анимации и техническая часть сайта.",
  role_des_sub:"Визуал и UX",role_des_desc:"Спокойная цветовая палитра, типографика, оформление карточек и удобство интерфейса.",
  role_ana_sub:"Финансовая модель",role_ana_desc:"Формулы расчётов, структура бюджета, жизненные примеры для студентов и проверка цифр.",
  tech_badge:"Технический раздел",tech_title:"Поддержка, баг-репорты и предложения",
  tech_desc:"Нашли ошибку в расчётах, баг в интерфейсе или хотите предложить идею для нового урока? Напишите напрямую в Telegram.",
  tech_contact_label:"Контакт для связи",
  footer:"Материалы носят учебный характер и не являются финансовой рекомендацией. Курсы и ставки в примерах условные.",
  unit_bln:"млрд",unit_mln:"млн",unit_sum:"сум",
  yr_1:"год",yr_2_4:"года",yr_5:"лет",
  chart_tip:(yr,tot,own,intr)=>`Год <strong>${yr}</strong>: всего <strong>${tot}</strong> (вложено ${own}, проценты ${intr})`,
  inf_msg:(rate,yStr,real)=>`С учётом инфляции ${rate}% в год покупательная способность через ${yStr} составит примерно <b>${real}</b> в сегодняшних ценах.`,
  save_in:(m)=>`накопится за ${m} мес.`,save_need:"укажите долю на цели > 0%",
  b_warn:"Обязательные траты и цели вместе превышают доход. Попробуйте временно снизить долю накоплений или сократить крупную статью расходов.",
  b_high:"Обязательные траты занимают больше 60% дохода — запас прочности небольшой. Начните хотя бы с 5–10% на подушку и проверьте постоянные платежи.",
  b_low_free:"Свободных денег остаётся мало — есть риск устать от экономии. Оставьте небольшую сумму на личные радости без отчёта.",
  b_good:"Хороший баланс: базовые расходы закрыты, цели пополняются, и на жизнь остаётся достаточно. Удобный ориентир — правило 50/20/30.",
  l_min:"мин",l_chk:"шаги",l_done:"Изучено",l_todo:"Не изучено",l_steps:(a,b)=>`Шаги: ${a}/${b}`,
  l_read:"мин чтения",l_ex:"Пример из жизни.",l_chk_h:(a,b)=>`Список шагов (${a} из ${b})`,
  l_btn_unmark:"Снять отметку «Изучено»",l_btn_mark:"Отметить как изученное",l_btn_close:"Закрыть",
  q_step:(a,b)=>`Ситуация ${a} из ${b}`,q_restart:"Начать заново",q_next:"Дальше",q_res:"Показать результат",
  q_prof_eyebrow:"Ваш профиль",q_score:(a,b)=>`Результат: ${a} из ${b}`,
  q_rec:(t,tag,m)=>`<b>С чего начать прямо сейчас:</b> рекомендуем открыть урок «${t}» (${tag} · ${m} мин).`,
  q_go_lesson:"Открыть этот урок",q_again:"Пройти ещё раз"
},
en:{
  page_title:"Calm Capital — Financial Literacy for Young Adults",
  brand:"Calm Capital",
  nav_calc:"Calculators",nav_learn:"Lessons",nav_quiz:"Quiz",nav_gloss:"Glossary",nav_reviews:"Reviews",nav_team:"Creators",
  theme_auto:"Auto",
  home_eyebrow:"Financial literacy for young adults",
  home_title:"Solid ground under your feet —<br>no strict deprivation, no anxiety",
  home_lead:"A platform for students and young professionals: clear calculators, short lessons, and an honest look at money. You don't need to give up life's joys — just build a safety margin.",
  home_btn1:"Open calculators",home_btn2:"Start with a lesson",
  scroll_hint:"Scroll down to explore all sections",
  p1_t:"Emergency Fund",p1_d:"Saving 3–6 months of essential bills protects you from panic during job loss or sudden expenses.",
  p2_t:"Guilt-Free Tracking",p2_d:"Numbers help you see the real picture, not judge yourself. Five minutes a week is plenty.",
  p3_t:"Compound Interest",p3_d:"Time works in your favor: starting early with small amounts often beats starting late with big ones.",
  p4_t:"Impulse Protection",p4_d:"A 48-hour pause before buying and muting promo ads cut extra spending without willpower battles.",
  calc_title:"Simulators",
  calc_lead_pre:"Type any amount directly or drag the sliders — results update right away. Switch currency in the header; base math is in UZS, USD rate:",
  calc_lead_post:"UZS per $1.",
  c1_title:"Compound Interest & Savings",c1_hint:"Example: saving 1M UZS a month from your first paycheck.",
  c1_s:"Initial deposit",c1_m:"Monthly contribution",c1_y:"Duration",c1_r:"Annual return",c1_inf:"Annual inflation",
  c1_out_t:"Total",c1_out_o:"Your contributions",c1_out_i:"Interest earned",
  c1_leg_o:"Your contributions",c1_leg_i:"Interest earned",
  c1_disc:"Calculated with monthly interest compounding, before taxes. Educational example only, not a guaranteed return.",
  c2_title:"Budget & Emergency Fund",c2_hint:"Example: stipend + side job or your first paycheck.",
  c2_inc:"Monthly income",c2_ess:"Essential expenses",c2_pct:"Share for goals & savings",
  c2_leg_e:"Essentials",c2_leg_g:"Goals",c2_leg_f:"Flexible",
  c2_c3:"3-month buffer",c2_c6:"6-month buffer",
  c3_badge:"Goal Planner",c3_title:"Reverse Calculator: How Much to Save for Your Goal",
  c3_hint:"Enter your target price (laptop, course, buffer, or trip) and timeline — see the exact monthly saving step with and without deposit interest.",
  c3_target:"Target amount",c3_months:"Timeline",c3_mo_unit:"mo.",c3_rate:"Deposit rate",
  c3_out_save:"Save per month",c3_out_plain:"Without interest (cash)",c3_out_bonus:"Interest adds",
  learn_title:"Lessons",learn_lead:"Five short lessons. Each includes a real-life example and an interactive step list. Progress is saved in your browser.",
  quiz_title:"Check Your Money Habits",quiz_lead:"Six everyday situations. No failing grades — just practical breakdowns.",
  gloss_title:"Glossary",gloss_lead:"Finance terms in plain, simple words.",gloss_ph:"Search: e.g., “inflation”",gloss_empty:"Nothing found. Try another keyword.",
  rev_title:"Ratings & Reviews",rev_lead:"Rate the platform and share your thoughts — your review appears right in the public feed.",
  rev_form_title:"Leave a review",rev_name_lbl:"Your name",rev_name_ph:"e.g., Aziz",
  rev_rate_lbl:"Site rating",rev_text_lbl:"Comment",rev_text_ph:"What did you like or what can we improve?",
  rev_btn:"Post review",rev_err:"Please enter your name and comment.",rev_ok:"Thank you! Review published.",
  rev_count:(n)=>`Total reviews: ${n}`,
  team_eyebrow:"Project Team",team_title:"Platform Creators",
  team_lead:"The people who conceived, designed, verified, and built Calm Capital.",
  role_lead_sub:"Leadership & Concept",role_lead_desc:"Team coordination, learning structure, editorial direction, and platform growth.",
  role_dev_sub:"Engineering & Logic",role_dev_desc:"Interactive calculators, charts, 3-language localization, animations, and technical build.",
  role_des_sub:"Visuals & UX",role_des_desc:"Calm color palette, typography, card layout, and clean user experience.",
  role_ana_sub:"Financial Model",role_ana_desc:"Calculation formulas, budget structure, realistic student cases, and math verification.",
  tech_badge:"Technical Section",tech_title:"Support, Bug Reports & Suggestions",
  tech_desc:"Spotted a math error, a UI bug, or want to suggest a new lesson? Message directly on Telegram.",
  tech_contact_label:"Direct contact",
  footer:"Educational material only; not financial advice. Exchange rates and returns in examples are illustrative.",
  unit_bln:"B",unit_mln:"M",unit_sum:"UZS",
  yr_1:"year",yr_2_4:"years",yr_5:"years",
  chart_tip:(yr,tot,own,intr)=>`Year <strong>${yr}</strong>: total <strong>${tot}</strong> (invested ${own}, interest ${intr})`,
  inf_msg:(rate,yStr,real)=>`With ${rate}% annual inflation, purchasing power after ${yStr} will be roughly <b>${real}</b> in today's prices.`,
  save_in:(m)=>`ready in ${m} mo.`,save_need:"set goal share > 0%",
  b_warn:"Essentials and goals together exceed your income. Try lowering your savings share temporarily or trimming a major fixed expense.",
  b_high:"Essentials take over 60% of your income — your safety margin is thin. Start with even 5–10% for your buffer and review fixed bills.",
  b_low_free:"Very little free money left — high risk of burnout. Keep a small guilt-free allowance for personal fun.",
  b_good:"Good balance: basic bills are covered, goals are funded, and you still have room to enjoy life. The 50/20/30 rule is a handy guide.",
  l_min:"min",l_chk:"steps",l_done:"Completed",l_todo:"Not started",l_steps:(a,b)=>`Steps: ${a}/${b}`,
  l_read:"min read",l_ex:"Real-life example.",l_chk_h:(a,b)=>`Action steps (${a} of ${b})`,
  l_btn_unmark:"Unmark as completed",l_btn_mark:"Mark as completed",l_btn_close:"Close",
  q_step:(a,b)=>`Scenario ${a} of ${b}`,q_restart:"Start over",q_next:"Next",q_res:"Show result",
  q_prof_eyebrow:"Your Profile",q_score:(a,b)=>`Score: ${a} of ${b}`,
  q_rec:(t,tag,m)=>`<b>Where to start right now:</b> we recommend opening “${t}” (${tag} · ${m} min).`,
  q_go_lesson:"Open this lesson",q_again:"Take quiz again"
},
uz:{
  page_title:"Shoshmasdan Kapital — Yoshlar uchun moliyaviy savodxonlik",
  brand:"Shoshmasdan Kapital",
  nav_calc:"Kalkulyatorlar",nav_learn:"Darslar",nav_quiz:"Kviz",nav_gloss:"Lug‘at",nav_reviews:"Fikrlar",nav_team:"Mualliflar",
  theme_auto:"Avto",
  home_eyebrow:"Yoshlar uchun moliyaviy savodxonlik",
  home_title:"Oyoq ostidagi tayanch —<br>qattiq cheklov va xavotirsiz",
  home_lead:"Talabalar va yosh mutaxassislar uchun platforma: tushunarli hisob-kitoblar, qisqa darslar va pul haqida ochiq suhbat. Hayot quvonchlaridan voz kechish shart emas — zaxira bilan yashash muhim.",
  home_btn1:"Kalkulyatorlarni ochish",home_btn2:"Darsdan boshlash",
  scroll_hint:"Barcha bo‘limlarni ko‘rish uchun pastga aylantiring",
  p1_t:"Xavfsizlik yostiqchasi",p1_d:"3–6 oylik majburiy xarajatlar zaxirasi ish yo‘qotilganda yoki shoshilinch chiqimlarda vahimadan asraydi.",
  p2_t:"Aybdorlik hissisiz hisob",p2_d:"Raqamlar o‘zingizni koyish uchun emas, haqiqiy holatni ko‘rish uchun kerak. Haftasiga besh daqiqa yetarli.",
  p3_t:"Murakkab foiz",p3_d:"Vaqt sizning foydangizga ishlaydi: kichik summadan erta boshlash ko‘pincha katta summadan kech boshlashdan samaraliroq.",
  p4_t:"Impulsdan himoya",p4_d:"Xariddan oldin 48 soat kutish va reklamalardan chiqish o‘zingizni qiynamasdan ortiqcha xarajatlarni kamaytiradi.",
  calc_title:"Trenajyorlar",
  calc_lead_pre:"Istalgan summani qo‘lda yozing yoki slayderlarni suring — natija darhol yangilanadi. Valyuta tepada almashadi; hisob so‘mda, USD kursi:",
  calc_lead_post:"so‘m ($1 uchun).",
  c1_title:"Murakkab foiz va jamg‘arma",c1_hint:"Masalan: birinchi maoshdan oyiga 1 mln so‘m ajratish.",
  c1_s:"Boshlang‘ich summa",c1_m:"Oylik badal",c1_y:"Muddat",c1_r:"Yillik daromadlilik",c1_inf:"Yillik inflyatsiya",
  c1_out_t:"Jami",c1_out_o:"O‘z mablag‘ingiz",c1_out_i:"Foizlardan daromad",
  c1_leg_o:"O‘z mablag‘ingiz",c1_leg_i:"Foizlardan daromad",
  c1_disc:"Oylik foiz qo‘shilishi bilan, soliqlarsiz hisoblangan. Bu o‘quv misoli bo‘lib, daromad kafolati emas.",
  c2_title:"Byudjet va xavfsizlik yostiqchasi",c2_hint:"Masalan: stipendiya + qo‘shimcha ish yoki birinchi maosh.",
  c2_inc:"Oylik daromad",c2_ess:"Majburiy xarajatlar",c2_pct:"Maqsadlar va jamg‘arma ulushi",
  c2_leg_e:"Majburiy",c2_leg_g:"Maqsadlar",c2_leg_f:"Erkin",
  c2_c3:"3 oylik zaxira",c2_c6:"6 oylik zaxira",
  c3_badge:"Maqsad rejalashtiruvchisi",c3_title:"Teskari hisob: maqsadingiz uchun oyiga qancha yig‘ish kerak",
  c3_hint:"Maqsad narxini (noutbuk, o‘qish, zaxira yoki safar) va muddatni kiriting — omonat foizi bilan va foizsiz oylik qadamni ko‘rsatamiz.",
  c3_target:"Maqsad summasi",c3_months:"Muddat",c3_mo_unit:"oy",c3_rate:"Omonat stavkasi",
  c3_out_save:"Oyiga ajratish",c3_out_plain:"Foizsiz (oddiy jamg‘arma)",c3_out_bonus:"Foizlar qo‘shadi",
  learn_title:"Darslar",learn_lead:"Beshta qisqa dars. Har birida hayotiy misol va qadamlar ro‘yxati bor. Natija brauzerda saqlanadi.",
  quiz_title:"Moliyaviy odatlaringizni tekshiring",quiz_lead:"Hayotiy oltita vaziyat. Bu yerda «ikki» baho yo‘q — faqat foydali tahlil.",
  gloss_title:"Lug‘at",gloss_lead:"Moliyaviy atamalar sodda tilda.",gloss_ph:"Qidiruv: masalan, «inflyatsiya»",gloss_empty:"Hech narsa topilmadi. Boshqa so‘z yozib ko‘ring.",
  rev_title:"Baho va fikrlar",rev_lead:"Platformaga baho bering va fikringizni qoldiring — izohingiz umumiy lentada ko‘rinadi.",
  rev_form_title:"Fikr qoldirish",rev_name_lbl:"Ismingiz",rev_name_ph:"Masalan, Aziz",
  rev_rate_lbl:"Sayt bahosi",rev_text_lbl:"Izoh",rev_text_ph:"Nima yoqdi yoki nimani yaxshilash kerak?",
  rev_btn:"Fikrni joylash",rev_err:"Ism va izohni kiriting.",rev_ok:"Rahmat! Fikringiz qo‘shildi.",
  rev_count:(n)=>`Jami fikrlar: ${n}`,
  team_eyebrow:"Loyiha jamoasi",team_title:"Platforma yaratuvchilari",
  team_lead:"«Shoshmasdan Kapital» platformasini o‘ylab topgan, loyihalagan, tekshirgan va yaratgan jamoa.",
  role_lead_sub:"Boshqaruv va konsepsiya",role_lead_desc:"Jamoa ishini tashkil etish, o‘quv materiallari tuzilmasi, tahrir va platforma rivoji.",
  role_dev_sub:"Dasturlash va mantiq",role_dev_desc:"Interaktiv kalkulyatorlar, grafiklar, uch tildagi tarjima, animatsiyalar va saytning texnik qismi.",
  role_des_sub:"Vizual va UX",role_des_desc:"Xotirjam ranglar palitrasi, shriftlar, kartochkalar ko‘rinishi va interfeys qulayligi.",
  role_ana_sub:"Moliyaviy model",role_ana_desc:"Hisob formulalari, byudjet tuzilmasi, talabalar uchun hayotiy misollar va raqamlar tekshiruvi.",
  tech_badge:"Texnik bo‘lim",tech_title:"Qo‘llab-quvvatlash, xatolar va takliflar",
  tech_desc:"Hisob-kitoblarda xato yoki interfeysda kamchilik topdingizmi, yoki yangi dars uchun g‘oyangiz bormi? Telegram orqali yozing.",
  tech_contact_label:"Aloqa uchun kontakt",
  footer:"Materiallar o‘quv maqsadida berilgan va moliyaviy tavsiya hisoblanmaydi. Misollardagi kurs va stavkalar shartli.",
  unit_bln:"mlrd",unit_mln:"mln",unit_sum:"so‘m",
  yr_1:"yil",yr_2_4:"yil",yr_5:"yil",
  chart_tip:(yr,tot,own,intr)=>`${yr}-yil: jami <strong>${tot}</strong> (kiritilgan ${own}, foizlar ${intr})`,
  inf_msg:(rate,yStr,real)=>`Yillik ${rate}% inflyatsiya hisobga olinsa, ${yStr}dan keyin pulingizning xarid kuchi bugungi narxlarda taxminan <b>${real}</b> ga teng bo‘ladi.`,
  save_in:(m)=>`${m} oyda yig‘iladi`,save_need:"maqsad ulushini > 0% qiling",
  b_warn:"Majburiy xarajatlar va maqsadlar birgalikda daromaddan oshib ketdi. Vaqtincha jamg‘arma ulushini kamaytiring yoki yirik xarajatni qisqartiring.",
  b_high:"Majburiy xarajatlar daromadning 60% dan ko‘pini egallayapti — zaxira kichik. Zaxira uchun kamida 5–10% dan boshlang va doimiy to‘lovlarni ko‘rib chiqing.",
  b_low_free:"Erkin pul juda kam qolyapti — tejamkorlikdan charchash xavfi bor. Shaxsiy xursandchilik uchun kichik mablag‘ qoldiring.",
  b_good:"Yaxshi muvozanat: asosiy xarajatlar yopilgan, maqsadlar to‘ldirilmoqda va yashashga ham yetarli pul qolgan. Qulay mo‘ljal — 50/20/30 qoidasi.",
  l_min:"daq",l_chk:"qadamlar",l_done:"O‘rganildi",l_todo:"O‘rganilmagan",l_steps:(a,b)=>`Qadamlar: ${a}/${b}`,
  l_read:"daq o‘qish",l_ex:"Hayotiy misol.",l_chk_h:(a,b)=>`Qadamlar ro‘yxati (${b} tadan ${a})`,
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

/* ===== Форматирование валют и чисел ===== */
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
function updateUnits(){
  document.querySelectorAll("[data-unit='money']").forEach(el=>{
    el.textContent=cur==="USD"?"USD":tr("unit_sum");
  });
  const yVal=Math.max(1,parseInt($("nY").value.replace(/\D/g,""),10)||1);
  $("uY").textContent=yrWord(yVal);
}
function applyLang(){
  document.documentElement.lang=lang;
  document.title=tr("page_title");
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    el.textContent=tr(el.dataset.i18n);
  });
  $("homeTitle").innerHTML=tr("home_title");
  $("gs").placeholder=tr("gloss_ph");
  $("revName").placeholder=tr("rev_name_ph");
  $("revText").placeholder=tr("rev_text_ph");
  document.querySelectorAll("#lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang));
  updateUnits();
}
document.querySelectorAll("#lang button").forEach(b=>b.onclick=()=>{
  lang=b.dataset.l;store.lang=lang;save();
  applyLang();renderAll();quiz();renderReviews();
});

/* ===== Навигация с живым переходом и пролистыванием всей цепочки разделов ===== */
const views=["home","calc","learn","quiz","gloss","reviews","team"];
let currentView="home";
let isTransitioning=false;

function triggerCurtain(){
  const c=$("viewCurtain");
  c.classList.remove("flash");
  void c.offsetWidth;
  c.classList.add("flash");
}

function show(smoothTransition=true){
  const h=location.hash.slice(1);
  const next=views.includes(h)?h:"home";
  document.querySelectorAll("#nav button").forEach(b=>{
    const on=b.dataset.v===next;
    b.classList.toggle("on",on);
    if(on)b.setAttribute("aria-current","page");
    else b.removeAttribute("aria-current");
  });
  if(!smoothTransition||currentView===next){
    views.forEach(x=>{$(x).classList.remove("leaving");$(x).classList.toggle("on",x===next)});
    currentView=next;
    window.scrollTo({top:0,behavior:"smooth"});
    return;
  }
  const prevEl=$(currentView);
  const nextEl=$(next);
  triggerCurtain();
  prevEl.classList.add("leaving");
  setTimeout(()=>{
    prevEl.classList.remove("on","leaving");
    nextEl.classList.add("on");
    currentView=next;
    window.scrollTo({top:0,behavior:"smooth"});
  },180);
}

$("logoBtn").onclick=()=>{location.hash="home"};
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>{location.hash=b.dataset.v});
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{location.hash=b.dataset.go});
$("scrollNextBtn").onclick=()=>{location.hash="calc"};
window.addEventListener("hashchange",()=>show(true));

/* Пролистывание всего сайта колесом/свайпом начиная с главной (и дальше по порядку) */
let wheelCooldown=0;
let touchStartY=0;
function stepSection(dir){
  const now=Date.now();
  if(now-wheelCooldown<750||$("dlg").open)return;
  const idx=views.indexOf(currentView);
  const nextIdx=idx+dir;
  if(nextIdx<0||nextIdx>=views.length)return;
  wheelCooldown=now;
  location.hash=views[nextIdx];
}
window.addEventListener("wheel",e=>{
  if($("dlg").open)return;
  const activeTag=document.activeElement?document.activeElement.tagName:"";
  if(activeTag==="INPUT"||activeTag==="TEXTAREA")return;
  if(e.target&&e.target.closest&&e.target.closest(".rev-list"))return;
  const atBottom=(window.innerHeight+window.scrollY)>=(document.documentElement.scrollHeight-6);
  const atTop=window.scrollY<=4;
  if(e.deltaY>38&&atBottom)stepSection(1);
  else if(e.deltaY<-38&&atTop&&currentView!=="home")stepSection(-1);
},{passive:true});

window.addEventListener("touchstart",e=>{
  if(e.touches&&e.touches[0])touchStartY=e.touches[0].clientY;
},{passive:true});
window.addEventListener("touchend",e=>{
  if($("dlg").open||!e.changedTouches||!e.changedTouches[0])return;
  if(e.target&&e.target.closest&&e.target.closest(".rev-list"))return;
  const dy=touchStartY-e.changedTouches[0].clientY;
  const atBottom=(window.innerHeight+window.scrollY)>=(document.documentElement.scrollHeight-10);
  const atTop=window.scrollY<=6;
  if(dy>65&&atBottom)stepSection(1);
  else if(dy<-65&&atTop&&currentView!=="home")stepSection(-1);
},{passive:true});

/* ===== Валюта и курс ===== */
function formatInputWithSpaces(val){
  const digits=String(val).replace(/\D/g,"");
  if(!digits)return "";
  return Number(digits).toLocaleString("ru-RU");
}
function parseCleanNumber(str,allowFloat=false){
  if(allowFloat){
    const cleaned=String(str).replace(/,/g,".").replace(/[^0-9.]/g,"");
    const parts=cleaned.split(".");
    const normalized=parts.length>1?parts[0]+"."+parts.slice(1).join(""):cleaned;
    const num=parseFloat(normalized);
    return isFinite(num)&&num>=0?num:0;
  }
  const digits=String(str).replace(/\D/g,"");
  return digits?parseInt(digits,10):0;
}

document.querySelectorAll("#cur button").forEach(b=>b.onclick=()=>{
  const prevCur=cur;
  cur=b.dataset.c;store.cur=cur;save();
  document.querySelectorAll("#cur button").forEach(x=>x.classList.toggle("on",x===b));
  const rt=rate();
  ["nS","nM","nI","nE","nGT"].forEach(id=>{
    const el=$(id);
    const raw=parseCleanNumber(el.value,false);
    if(prevCur==="UZS"&&cur==="USD"){
      el.value=formatInputWithSpaces(Math.round(raw/rt));
    }else if(prevCur==="USD"&&cur==="UZS"){
      el.value=formatInputWithSpaces(Math.round(raw*rt));
    }
  });
  updateUnits();
  renderAll();
});

$("rate").oninput=()=>{
  $("rate").value=$("rate").value.replace(/\D/g,"");
  renderAll();
};

/* Связка поля ручного ввода (без верхних ограничений) и ползунка */
function bindPair(numId,rangeId,opts={}){
  const numEl=$(numId),rngEl=$(rangeId);
  const {isMoney=false,isFloat=false,minVal=0,onUpdate=()=>{}}=opts;
  if(isMoney){
    numEl.value=formatInputWithSpaces(numEl.value);
  }
  numEl.oninput=()=>{
    if(isMoney){
      const raw=parseCleanNumber(numEl.value,false);
      numEl.value=raw===0&&numEl.value===""?"":formatInputWithSpaces(raw);
      const uzsVal=cur==="USD"?raw*rate():raw;
      rngEl.value=Math.min(+rngEl.max,Math.max(+rngEl.min,uzsVal));
    }else if(isFloat){
      let cleaned=numEl.value.replace(/,/g,".").replace(/[^0-9.]/g,"");
      const dotIdx=cleaned.indexOf(".");
      if(dotIdx!==-1)cleaned=cleaned.slice(0,dotIdx+1)+cleaned.slice(dotIdx+1).replace(/\./g,"");
      numEl.value=cleaned;
      const v=parseFloat(cleaned);
      if(isFinite(v))rngEl.value=Math.min(+rngEl.max,Math.max(+rngEl.min,v));
    }else{
      const raw=parseCleanNumber(numEl.value,false);
      numEl.value=raw===0&&numEl.value===""?"":String(raw);
      rngEl.value=Math.min(+rngEl.max,Math.max(+rngEl.min,Math.max(minVal,raw)));
    }
    onUpdate();
  };
  rngEl.oninput=()=>{
    const rv=parseFloat(rngEl.value);
    if(isMoney){
      const disp=cur==="USD"?Math.round(rv/rate()):Math.round(rv);
      numEl.value=formatInputWithSpaces(disp);
    }else{
      numEl.value=String(rv);
    }
    onUpdate();
  };
}

function getMoneyUzs(numId){
  const raw=parseCleanNumber($(numId).value,false);
  return cur==="USD"?raw*rate():raw;
}
function getNumVal(numId,minVal=0,isFloat=false){
  const v=parseCleanNumber($(numId).value,isFloat);
  return Math.max(minVal,v);
}

/* ===== Калькулятор 1: Сложный процент ===== */
let lastPts=[];
function setChartTip(i){
  const p=lastPts[i];
  if(!p)return;
  $("chartTip").innerHTML=tr("chart_tip")(i+1,fmt(p.tot),fmt(p.own),fmt(p.tot-p.own));
}
function calc1(){
  const s=getMoneyUzs("nS");
  const m=getMoneyUzs("nM");
  const y=Math.min(100,Math.max(1,getNumVal("nY",1,false)));
  const rAnn=getNumVal("nR",0,true);
  const infAnn=getNumVal("nInf",0,true);
  $("uY").textContent=yrWord(y);

  const r=rAnn/100/12;
  const inf=infAnn/100;
  let b=s,pts=[];
  for(let i=1;i<=y*12;i++){b=b*(1+r)+m;if(i%12==0)pts.push({own:s+m*i,tot:b})}
  lastPts=pts;
  const L=pts[pts.length-1];
  $("oT").textContent=fmt(L.tot);$("oO").textContent=fmt(L.own);$("oI").textContent=fmt(L.tot-L.own);
  const realBox=$("oReal");
  if(inf>0){
    const real=L.tot/Math.pow(1+inf,y);
    realBox.style.display="block";
    realBox.innerHTML=tr("inf_msg")(rAnn===infAnn?infAnn:infAnn,y+" "+yrWord(y),fmt(real));
  }else{
    realBox.style.display="none";
  }
  const W=640,H=250,px=54,pb=26,pt=14,max=L.tot||1,bw=(W-px-8)/pts.length;
  let g="";
  for(let k=0;k<=3;k++){const yy=pt+(H-pb-pt)*(1-k/3);g+=`<line x1="${px}" x2="${W-4}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${px-6}" y="${yy+4}" text-anchor="end">${fmt(max*k/3)}</text>`}
  pts.forEach((p,i)=>{
    const h1=(H-pb-pt)*p.own/max,h2=(H-pb-pt)*(p.tot-p.own)/max,x=px+i*bw+bw*.12,w=Math.max(2,bw*.76),yb=H-pb;
    g+=`<g class="bar-col" data-idx="${i}" tabindex="0" role="button"><rect x="${x}" y="${yb-h1}" width="${w}" height="${h1}" fill="var(--em)" rx="2"></rect><rect x="${x}" y="${yb-h1-h2}" width="${w}" height="${h2}" fill="var(--am)" rx="2"></rect><rect x="${x}" y="${pt}" width="${w}" height="${H-pb-pt}" fill="transparent"></rect></g>`;
    if(pts.length<=15||i%Math.ceil(pts.length/10)==0||i===pts.length-1)g+=`<text x="${x+w/2}" y="${H-8}" text-anchor="middle">${i+1}</text>`;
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

/* ===== Калькулятор 2: Бюджет и подушка ===== */
function calc2(){
  const inc=getMoneyUzs("nI");
  const ess=getMoneyUzs("nE");
  const pctVal=getNumVal("nP",0,true);
  const p=pctVal/100;
  const goal=inc*p,free=inc-ess-goal;

  $("bE").textContent=fmt(ess);$("bG").textContent=fmt(goal);$("bF").textContent=fmt(Math.max(free,0));
  const safeInc=inc>0?inc:1;
  const sh=x=>Math.max(0,Math.min(100,x/safeInc*100))+"%";
  $("a1").style.width=sh(ess);$("a2").style.width=sh(Math.min(goal,Math.max(inc-ess,0)));$("a3").style.width=sh(Math.max(free,0));
  [3,6].forEach(k=>{const t=ess*k;$("c"+k).textContent=fmt(t);
    $("t"+k).textContent=goal>0?tr("save_in")(Math.ceil(t/goal)):tr("save_need")});
  const n=$("bn");n.className="note";
  if(inc<=0||free<0){n.classList.add("warn");n.textContent=tr("b_warn")}
  else if(ess/inc>.6)n.textContent=tr("b_high")
  else if(free/inc<.15)n.textContent=tr("b_low_free")
  else n.textContent=tr("b_good")
}

/* ===== Калькулятор 3: Обратный планировщик цели ===== */
function calc3(){
  const target=getMoneyUzs("nGT");
  const months=Math.min(600,Math.max(1,getNumVal("nGM",1,false)));
  const annRate=getNumVal("nGR",0,true);
  const mr=annRate/100/12;

  const plainMonthly=target/months;
  let monthlyNeed=plainMonthly;
  if(mr>0){
    const factor=(Math.pow(1+mr,months)-1)/mr;
    monthlyNeed=factor>0?target/factor:plainMonthly;
  }
  const ownTotal=monthlyNeed*months;
  const bonus=Math.max(0,target-ownTotal);

  $("gSave").textContent=fmt(monthlyNeed);
  $("gPlain").textContent=fmt(plainMonthly);
  $("gBonus").textContent=fmt(bonus);
}

bindPair("nS","s",{isMoney:true,onUpdate:calc1});
bindPair("nM","m",{isMoney:true,onUpdate:calc1});
bindPair("nY","y",{minVal:1,onUpdate:calc1});
bindPair("nR","r",{isFloat:true,onUpdate:calc1});
bindPair("nInf","inf",{isFloat:true,onUpdate:calc1});

bindPair("nI","inc",{isMoney:true,onUpdate:calc2});
bindPair("nE","ess",{isMoney:true,onUpdate:calc2});
bindPair("nP","pct",{isFloat:true,onUpdate:calc2});

bindPair("nGT","gT",{isMoney:true,onUpdate:calc3});
bindPair("nGM","gM",{minVal:1,onUpdate:calc3});
bindPair("nGR","gR",{isFloat:true,onUpdate:calc3});

/* ===== Уроки (упрощённая и ясная лексика на 3 языках) ===== */
const LESSONS={
ru:[
{t:"Первая зарплата и бюджет без стресса",tag:"Бюджет",min:6,
 intro:"Первая зарплата — момент, когда легко либо потратить всё за две недели, либо уйти в жёсткую экономию и быстро устать. Лучший выход — простое правило распределения денег.",
 ex:"Дилноза, 22 года, работает младшим аналитиком и получает [[6000000]] на руки. Она делит доход по правилу «50/20/30»: [[3000000]] — на обязательное (жильё, еда, проезд), [[1200000]] — в подушку и на цели, [[1800000]] — на отдых и покупки без чувства вины. Через три месяца у неё уже есть первый запас.",
 ch:["В день зарплаты сразу переводите долю на накопления на отдельный счёт","Запишите 5–7 главных ежемесячных платежей — без мелочей","Оставьте сумму на личные радости, за которую не нужно отчитываться","Раз в неделю тратьте 5 минут, чтобы сверить расходы с планом"]},
{t:"Финансовая подушка: где хранить и как рассчитать",tag:"Накопления",min:7,
 intro:"Подушка безопасности — это не способ заработать, а ваша страховка. Она должна быть под рукой и не терять ценность. Её размер считают от обязательных трат в месяц, а не от всей зарплаты.",
 ex:"Жасур, 24 года, тратит на обязательные дела [[3500000]] в месяц. Его цель на 3 месяца — [[10500000]], на 6 месяцев — [[21000000]]. Он хранит деньги на накопительном счёте с пополнением и снятием: процент чуть ниже, зато деньги можно забрать в тот же день.",
 ch:["Посчитайте обязательные расходы за месяц и умножьте на 3","Откройте отдельный счёт, не привязанный к основной карте","Выбирайте вклад, с которого можно снять деньги за 1–2 дня","Сначала соберите подушку, и только потом переходите к вложениям","Если вы студент без постоянной зарплаты — начните с запаса на один месяц"]},
{t:"Кредиты, рассрочки и ловушка «оплаты частями»",tag:"Долги",min:7,
 intro:"Рассрочка «без переплат» кажется удобной, но незаметно забирает будущую зарплату. Главный ориентир — долговая нагрузка: какая часть дохода уходит на выплаты. Безопасно — до 30%, спокойно — до 15–20%.",
 ex:"Мадина, 21 год, студентка, взяла телефон в рассрочку за [[9000000]] на год — по [[750000]] в месяц. Позже добавила наушники и ноутбук. При доходе [[4000000]] платежи выросли до [[1900000]] — почти половина дохода. Откладывать стало нечего.",
 ch:["Сложите все ежемесячные платежи по долгам — не только самый крупный","Следите, чтобы выплаты не превышали 30% от дохода","Проверяйте итоговую цену товара и штрафы за просрочку","Спросите себя: купил бы я эту вещь, если бы платил всю сумму сразу?","Не оформляйте новую рассрочку, пока не закрыли старую"]},
{t:"Первые вложения и инфляция простыми словами",tag:"Инвестиции",min:8,
 intro:"Инфляция — это постепенный рост цен: со временем на ту же сумму можно купить меньше товаров. Если деньги просто лежат дома, они теряют покупательную силу. Вложения помогают защитить сбережения, но доход здесь не гарантирован.",
 ex:"Камола откладывает [[1000000]] в месяц. При росте цен на 8% в год деньги без процента через 5 лет потеряют заметную часть силы. Поэтому она делит накопления: подушку держит на надёжном вкладе, а деньги на долгий срок распределяет по разным инструментам.",
 ch:["Сначала соберите подушку безопасности, потом начинайте вложения","Не вкладывайте деньги, которые понадобятся в ближайшие 2–3 года","Не держите все сбережения в одном месте — распределяйте их","Не верьте обещаниям «гарантированного дохода +50% в месяц»","Регулярные небольшие взносы надёжнее попыток угадать удачный день"]},
{t:"Привычки трат: импульсивные покупки и реклама",tag:"Привычки",min:6,
 intro:"Спонтанные покупки — не слабость характера, а реакция на уловки магазинов: таймеры скидок, надписи «осталось 2 штуки» и обзоры блогеров. Проще убрать лишние соблазны, чем постоянно бороться с собой.",
 ex:"Тимур, 25 лет, заметил, что тратит [[1500000]] в месяц на доставку еды и маркетплейсы после вечернего просмотра ленты. Он удалил лишние приложения и ввёл правило 48 часов: товар лежит в корзине двое суток. Две трети покупок за это время расхотелось делать.",
 ch:["Отпишитесь от рассылок и каналов, после которых хочется сразу купить","Включите правило паузы: 48 часов на любую незапланированную покупку","Удалите привязанные карты из онлайн-магазинов","Выделите небольшую сумму на приятные мелочи, чтобы не срываться","Оценивайте свои траты спокойно, без самокритики"]}
],
en:[
{t:"First Paycheck & Stress-Free Budgeting",tag:"Budget",min:6,
 intro:"Your first paycheck is a moment when it is easy to either spend everything in two weeks or cut all fun and burn out. The best path is a simple money split rule.",
 ex:"Dilnoza, 22, works as a junior analyst and earns [[6000000]] net. She uses the 50/20/30 rule: [[3000000]] for essentials (rent, food, transit), [[1200000]] for her buffer and goals, and [[1800000]] for leisure without guilt. Three months later, she already has her first reserve.",
 ch:["Move your savings share to a separate account on payday","Write down only 5–7 key monthly bills — skip tiny details","Keep a personal fun allowance with no tracking required","Spend 5 minutes once a week checking your plan against real spending"]},
{t:"Emergency Fund: Where to Keep It & How Much",tag:"Savings",min:7,
 intro:"An emergency fund is personal insurance, not a way to get rich. It must stay easy to reach and hold its value. Calculate its size from monthly essential bills, not your full salary.",
 ex:"Jasur, 24, spends [[3500000]] a month on essential needs. His 3-month goal is [[10500000]], and 6 months is [[21000000]]. He keeps it in a flexible savings account with free deposits and withdrawals: the rate is slightly lower, but cash is ready the same day.",
 ch:["Add up your monthly essential expenses and multiply by 3","Open a separate account unlinked from your daily spending card","Choose a safe deposit where you can withdraw cash within 1–2 days","Build your emergency buffer first before making any investments","If you are a student without steady pay, start with 1 month of essentials"]},
{t:"Loans, Installments & Buy-Now-Pay-Later Traps",tag:"Debt",min:7,
 intro:"“Zero-interest” installments feel easy, yet they quietly take away your future paychecks. Watch your debt load: the share of monthly income going to debt payments. Safe is under 30%; comfortable is 15–20%.",
 ex:"Madina, 21, a student, bought a phone on a 12-month plan for [[9000000]] — [[750000]] per month. Later she added headphones and a laptop. On a [[4000000]] income, payments reached [[1900000]] — almost half her money, leaving nothing to save.",
 ch:["Add together all monthly debt payments, not just the biggest one","Keep total debt payments below 30% of your monthly income","Check the final full price and late-payment fees before signing","Ask yourself: would I buy this today if I had to pay cash upfront?","Never start a new installment plan before paying off the current one"]},
{t:"First Investments & Inflation in Plain Words",tag:"Investing",min:8,
 intro:"Inflation is the steady rise in prices: over time, the same cash buys fewer goods. Money sitting idle slowly loses buying power. Investing helps protect your savings, though returns are never guaranteed.",
 ex:"Kamola saves [[1000000]] every month. With 8% yearly price growth, cash earning zero interest loses noticeable power over 5 years. So she splits her money: her safety buffer stays in a bank deposit, while long-term funds go into several different assets.",
 ch:["Build your emergency fund before starting to invest","Do not invest money you will need within the next 2–3 years","Spread your savings across different assets instead of just one","Ignore promises like “guaranteed +50% profit every month”","Steady small monthly deposits beat trying to guess the best day"]},
{t:"Spending Habits: Impulse Buys & Ads",tag:"Habits",min:6,
 intro:"Impulse buying is not weak willpower — it is a reaction to store tricks like countdown timers, “only 2 left” tags, and influencer ads. Removing triggers works better than fighting yourself.",
 ex:"Timur, 25, noticed he spent [[1500000]] a month on food delivery and shopping apps after late-night scrolling. He deleted extra apps and set a 48-hour cart rule: items wait two days before checkout. Two-thirds of his urges faded away.",
 ch:["Unsubscribe from promo emails and channels that trigger instant buying","Use a 48-hour pause rule for any unplanned purchase","Remove saved bank cards from online shopping apps","Set aside a small fun budget so you do not feel deprived","Review your spending calmly without blaming yourself"]}
],
uz:[
{t:"Birinchi maosh va stressiz byudjet",tag:"Byudjet",min:6,
 intro:"Birinchi maosh — ikki haftada hamma pulni sarflab yuborish yoki haddan tashqari tejamkorlikka o‘tib tez charchab qolish oson bo‘lgan payt. Eng yaxshi yo‘l — pulni taqsimlashning oddiy qoidasi.",
 ex:"22 yoshli kichik tahlilchi Dilnoza qo‘liga [[6000000]] oladi. U daromadni «50/20/30» qoidasi bo‘yicha bo‘ladi: [[3000000]] — majburiy xarajatlar (ijara, ovqat, yo‘l), [[1200000]] — zaxira va maqsadlarga, [[1800000]] — aybdorlik hissisiz hordiq va xaridlarga. Uch oyda unda ilk zaxira yig‘ildi.",
 ch:["Maosh tushgan kuni darhol jamg‘arma ulushini alohida hisobga o‘tkazing","Faqat 5–7 ta asosiy oylik to‘lovni yozing — mayda-chuydalarsiz","Hisobot berilmaydigan shaxsiy xarajatlar uchun mablag‘ ajrating","Haftasiga 5 daqiqa vaqt ajratib xarajatlarni reja bilan solishtiring"]},
{t:"Xavfsizlik yostiqchasi: qayerda saqlash va qanday hisoblash",tag:"Jamg‘arma",min:7,
 intro:"Xavfsizlik yostiqchasi — boyish usuli emas, balki shaxsiy sug‘urta. U qo‘l ostida bo‘lishi va qadrini yo‘qotmasligi kerak. Miqdori butun maoshdan emas, oylik majburiy xarajatlardan hisoblanadi.",
 ex:"24 yoshli Jasur oyiga majburiy ishlarga [[3500000]] sarflaydi. Uning 3 oylik maqsadi — [[10500000]], 6 oylik maqsadi — [[21000000]]. U pulni to‘ldirish va yechib olish mumkin bo‘lgan jamg‘arma hisobida saqlaydi: foizi biroz pastroq, lekin pulni o‘sha kuniyoq olish mumkin.",
 ch:["Bir oylik majburiy xarajatlarni hisoblang va 3 ga ko‘paytiring","Asosiy kartaga ulanmagan alohida hisob oching","Pulni 1–2 kunda yechib olish mumkin bo‘lgan omonatni tanlang","Avval yostiqchani yig‘ing, shundan keyingina investitsiyaga o‘ting","Agar doimiy maoshi yo‘q talaba bo‘lsangiz — bir oylik xarajat zaxirasidan boshlang"]},
{t:"Kreditlar, muddatli to‘lov va «bo‘lib to‘lash» tuzog‘i",tag:"Qarzlar",min:7,
 intro:"«Ortiqcha to‘lovsiz» muddatli to‘lov qulay ko‘rinadi, lekin kelajakdagi maoshni sezdirmay olib qo‘yadi. Asosiy mezon — qarz yuki: daromadning qancha qismi to‘lovlarga ketmoqda. Xavfsiz daraja — 30% gacha, qulay daraja — 15–20%.",
 ex:"21 yoshli talaba Madina 1 yilga [[9000000]] ga telefon oldi — oyiga [[750000]] dan. Keyin quloqchin va noutbuk qo‘shdi. [[4000000]] daromadda oylik to‘lovlar [[1900000]] ga yetdi — daromadning deyarli yarmi. Jamg‘arishga pul qolmadi.",
 ch:["Faqat eng kattasini emas, barcha oylik qarz to‘lovlarini qo‘shib hisoblang","To‘lovlar oylik daromadning 30% idan oshmasligini nazorat qiling","Tovarning yakuniy narxi va kechikish jarimalarini tekshiring","O‘zingizdan so‘rang: hamma pulni hozir to‘lash kerak bo‘lsa, buni olarmidim?","Eskisi yopilmaguncha yangi muddatli to‘lov rasmiylashtirmang"]},
{t:"Ilk investitsiyalar va inflyatsiya oddiy tilda",tag:"Investitsiya",min:8,
 intro:"Inflyatsiya — narxlarning asta-sekin o‘sishi: vaqt o‘tishi bilan o‘sha pulga kamroq narsa sotib olish mumkin. Pul uyda shunchaki yotsa, xarid kuchini yo‘qotadi. Investitsiya jamg‘armani himoya qilishga yordam beradi, lekin daromad kafolatlanmagan.",
 ex:"Kamola oyiga [[1000000]] yig‘adi. Narxlar yiliga 8% o‘ssa, foizsiz yotgan pul 5 yilda sezilarli kuchini yo‘qotadi. Shuning uchun u pulni bo‘ladi: yostiqchani ishonchli omonatda saqlaydi, uzoq muddatli pulni esa bir nechta vositaga taqsimlaydi.",
 ch:["Avval xavfsizlik yostiqchasini yig‘ing, keyin investitsiyani boshlang","Yaqin 2–3 yilda kerak bo‘ladigan pulni investitsiyaga tikmang","Hamma jamg‘armani bitta joyda saqlamang — ularni taqsimlang","«Oyiga +50% kafolatlangan foyda» degan va’dalarga ishonmang","Qulay kunni kutishdan ko‘ra muntazam kichik badallar ishonchliroq"]},
{t:"Xarajat odatlari: impulsiv xaridlar va reklama",tag:"Odatlar",min:6,
 intro:"Kutilmagan xaridlar — iroda kuchsizligi emas, do‘kon hiylalariga javob: chegirma taymerlari, «2 dona qoldi» yozuvlari va blogerlar reklamasi. O‘zingiz bilan kurashishdan ko‘ra ortiqcha vasvasalarni olib tashlash osonroq.",
 ex:"25 yoshli Temur kechqurun tasma ko‘rgandan keyin ovqat yetkazib berish va marketpleyslarga oyiga [[1500000]] sarflayotganini sezdi. U ortiqcha ilovalarni o‘chirdi va 48 soat qoidasini kiritdi: tovar savatda ikki kun turadi. Xaridlarning uchdan ikki qismini qilish istagi o‘z-o‘zidan yo‘qoldi.",
 ch:["Darhol sotib olishga undaydigan reklama va kanallardan chiqing","Rejalanmagan har qanday xarid uchun 48 soatlik kutish qoidasini yoqing","Onlayn do‘konlardan saqlangan bank kartalarini o‘chiring","Rejadan chiqmaslik uchun yoqimli mayda narsalarga kichik summa ajrating","Xarajatlaringizni o‘zingizni ayblamay, xotirjam baholang"]}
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
    return `<div class="card lesson" tabindex="0" role="button" data-i="${i}"><div class="meta"><span>${esc(l.tag)} · ${l.min} ${tr("l_min")} · ${tr("l_chk")} ${cDone}/${cTot}</span><span class="chip ${done?"":"no"}">${badge}</span></div><h3>${esc(l.t)}</h3><p class="hint" style="font-size:15px">${esc(l.intro.slice(0,110))}…</p></div>`;
  }).join("");
  document.querySelectorAll(".lesson").forEach(c=>{const f=()=>openL(+c.dataset.i);c.onclick=f;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}});
  $("pb").style.width=list.filter((_,i)=>store["l"+i]).length/list.length*100+"%";
}
let open_=-1;
function openL(i){
  open_=i;const l=LESSONS[lang][i],d=!!store["l"+i],chk=store["c"+i]||[];
  $("dbody").innerHTML=`<div class="meta hint">${esc(l.tag)} · ${l.min} ${tr("l_read")}</div><h2>${esc(l.t)}</h2><p>${money(esc(l.intro))}</p><div class="ex"><b>${tr("l_ex")}</b> ${money(esc(l.ex))}</div><h3>${tr("l_chk_h")(getChkDone(i),l.ch.length)}</h3><div class="checklist">${l.ch.map((c,j)=>`<label class="chk-item ${chk[j]?"done":""}"><input type="checkbox" data-ci="${j}" ${chk[j]?"checked":""}><span>${esc(c)}</span></label>`).join("")}</div><div class="row" style="margin:20px 0 0"><button class="btn" id="done">${d?tr("l_btn_unmark"):tr("l_btn_mark")}</button><button class="btn ghost" id="cl">${tr("l_btn_close")}</button></div>`;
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
    high:["Спокойный стратег","У вас уже есть здоровые денежные привычки: вы сначала думаете, потом платите. Следующий шаг — довести подушку до 6 месяцев и начать регулярно вкладывать небольшие суммы."],
    mid:["Осторожный эксперимент","Основные привычки у вас верные, но иногда мешают эмоции или слишком жёсткие рамки. Начните с автоперевода части зарплаты и паузы перед покупками."],
    low:["Живу сегодняшним днём","Это нормально для начала пути. Сделайте один простой шаг: откройте отдельный счёт и переводите туда 10% в день зарплаты. Через пару месяцев заметите разницу."]
  },
  items:[
    {lesson:0,q:"Пришла первая зарплата. Что сделаете в первую очередь?",o:[["Куплю то, о чём давно мечтал(а), остальное — потом",0,"Мечты важны, но без плана деньги закончатся раньше следующей зарплаты."],["Сразу отложу часть на отдельный счёт, остальное распределю",2,"Правило «заплати сначала себе» работает: накопления не зависят от силы воли."],["Отложу почти всё и буду жить на минимуме",1,"Дисциплина радует, но жёсткие ограничения быстро приводят к срыву."]]},
    {lesson:0,q:"Друзья зовут в дорогое кафе, а в бюджете на отдых осталось немного.",o:[["Пойду и не буду смотреть на цены",0,"Один поход не страшен, но если так делать постоянно — бюджет развалится."],["Предложу место попроще или закажу что-то недорогое",2,"Вы сохраняете и общение с друзьями, и свой финансовый план."],["Откажусь и останусь дома",1,"Постоянный отказ от общения ради экономии быстро утомляет."]]},
    {lesson:2,q:"Магазин предлагает телефон в рассрочку на 24 месяца «без переплат».",o:[["Беру: ежемесячный платёж небольшой",0,"Малый платёж — не повод покупать. Посчитайте общую нагрузку на бюджет."],["Посчитаю, какую долю дохода займёт платёж и есть ли у меня подушка",2,"Верно: рассрочка — это тоже долг, и его нужно вписать в бюджет."],["Возьму кредит побольше, чтобы купить модель подороже",0,"Покупка на эмоциях — самая дорогая ошибка."]]},
    {lesson:1,q:"Вам срочно нужно оплатить незапланированную поездку на [[3000000]].",o:[["Возьму в долг или оформлю кредит",0,"Без подушки безопасности любая неожиданность превращается в долг."],["Возьму деньги из подушки безопасности, а потом пополню её",2,"Именно для таких случаев подушка и создаётся."],["Продам вещи или отменю все планы",1,"Выход есть, но подушка избавила бы вас от лишнего стресса."]]},
    {lesson:3,q:"Увидели рекламу: «Вложи [[5000000]] — получай +30% каждый месяц».",o:[["Вложу: такой шанс нельзя упускать",0,"Обещания гарантированного высокого дохода — главный признак обмана."],["Проверю документы и лицензию, но скорее всего откажусь",2,"Здоровая осторожность — лучшая защита ваших денег."],["Спрошу совета у друзей и почитаю отзывы в соцсетях",1,"Отзывы легко подделать. Проверяйте только официальные реестры."]]},
    {lesson:4,q:"Вечером в ленте видите вещь со скидкой «только сегодня».",o:[["Куплю сразу, пока не закончилась",0,"Таймер и спешка — уловки магазинов, которые толкают на лишние траты."],["Отложу решение на 48 часов",2,"Большинство спонтанных желаний за два дня проходит само."],["Закрою приложение и удалю его с телефона",1,"Радикальный шаг, но многим он помогает убрать лишние соблазны."]]}
  ]
},
en:{
  profiles:{
    high:["Calm Strategist","You already have healthy money habits: you think before you pay. Next step — build your emergency buffer to 6 months and start investing small amounts regularly."],
    mid:["Cautious Experimenter","Your core instincts are solid, though emotions or strict limits sometimes get in the way. Start with an automatic payday transfer and a 48-hour pause rule."],
    low:["Living in the Moment","Totally normal at the start of your journey. Take one simple step: open a separate account and move 10% on payday. You will feel the difference in two months."]
  },
  items:[
    {lesson:0,q:"Your first paycheck just arrived. What do you do first?",o:[["Buy what I wanted for a long time, then see what is left",0,"Wishes matter, but without a plan the money runs out before next payday."],["Move a share to a separate savings account first, then plan the rest",2,"Paying yourself first works because saving does not depend on daily willpower."],["Save almost everything and live on bare minimum",1,"Discipline is good, but strict deprivation quickly leads to burnout."]]},
    {lesson:0,q:"Friends invite you to an expensive café, and your leisure budget is low.",o:[["Go anyway and ignore the prices",0,"One night out is fine, but making it a habit breaks your budget."],["Suggest a cheaper spot or order something modest",2,"You protect both your social life and your money plan."],["Say no and stay home alone",1,"Constantly skipping social life just to save money drains your energy."]]},
    {lesson:2,q:"A store offers a phone on a 24-month “zero-interest” installment plan.",o:[["Take it — the monthly payment looks small",0,"A small monthly payment is not a reason to buy. Check total debt load first."],["Check its share of my income and make sure I have an emergency buffer",2,"Right: an installment plan is still debt and must fit your budget."],["Take a bigger loan to buy a more expensive model",0,"Emotional upgrading is one of the costliest mistakes."]]},
    {lesson:1,q:"You suddenly need [[3000000]] for an urgent, unplanned trip.",o:[["Borrow money or take a quick loan",0,"Without a safety buffer, every surprise turns into debt."],["Use my emergency fund and refill it afterward",2,"That is exactly what an emergency fund is built for."],["Sell personal items or cancel everything",1,"It works in a pinch, but a buffer would save you the stress."]]},
    {lesson:3,q:"You see an ad: “Invest [[5000000]] — earn +30% every month!”",o:[["Jump in — cannot miss this chance",0,"Guaranteed sky-high profits are the #1 sign of a scam."],["Check official licensing and terms — and likely walk away",2,"Healthy caution is the best protection for your money."],["Ask friends and read social media comments",1,"Online reviews are easy to fake. Check official regulators only."]]},
    {lesson:4,q:"Late at night, you spot an item on a “today only” flash sale.",o:[["Buy right away before it sells out",0,"Timers and urgency are store tricks designed to push extra spending."],["Wait 48 hours before deciding",2,"Most impulse urges fade away on their own within two days."],["Close and delete the shopping app",1,"A bold step, though removing temptations works well for many people."]]}
  ]
},
uz:{
  profiles:{
    high:["Xotirjam strateg","Sizda sog‘lom moliyaviy odatlar allaqachon bor: avval o‘ylaysiz, keyin to‘laysiz. Keyingi qadam — yostiqchani 6 oygacha yetkazish va muntazam kichik summalarni investitsiya qilish."],
    mid:["Ehtiyotkor tajribachi","Asosiy odatlaringiz to‘g‘ri, lekin ba’zan hissiyot yoki haddan tashqari qattiq cheklov xalaqit beradi. Maosh kuni avtomatik pul o‘tkazish va 48 soatlik kutish qoidasidan boshlang."],
    low:["Bugungi kun bilan yashovchi","Yo‘l boshida bu tabiiy holat. Bitta oddiy qadam tashlang: alohida hisob oching va maosh kuni 10% o‘tkazing. Ikki oyda farqni sezasiz."]
  },
  items:[
    {lesson:0,q:"Birinchi maosh tushdi. Birinchi navbatda nima qilasiz?",o:[["Anchadan beri orzu qilgan narsamni olaman, qolganini keyin ko‘ramiz",0,"Orzular muhim, lekin rejasiz pul keyingi maoshgacha yetmay tugaydi."],["Darhol bir qismini alohida hisobga o‘tkazaman, qolganini taqsimlayman",2,"«Avval o‘zingga to‘la» qoidasi ishlaydi: jamg‘arma iroda kuchiga bog‘liq bo‘lmaydi."],["Deyarli hammasini yig‘aman va eng minimumda yashayman",1,"Intizom yaxshi, lekin qattiq cheklov tez charchashga olib keladi."]]},
    {lesson:0,q:"Do‘stlaringiz qimmat kafega chaqiryapti, hordiq byudjetida esa kam pul qolgan.",o:[["Boraman va narxlarga qaramayman",0,"Bir martalik chiqish qo‘rqinchli emas, lekin doimiy bo‘lsa byudjetni buzadi."],["Oddiyroq joy taklif qilaman yoki arzonroq narsa buyurtma qilaman",2,"Siz ham do‘stlar bilan muloqotni, ham moliyaviy rejangizni saqlab qolasiz."],["Rad etaman va uyda qolaman",1,"Tejash uchun doim muloqotdan voz kechish tez charchatadi."]]},
    {lesson:2,q:"Do‘kon telefonni 24 oyga «ortiqcha to‘lovsiz» muddatli to‘lovga taklif qilyapti.",o:[["Olaman: oylik to‘lovi kichkina ekan",0,"Kichik to‘lov sotib olishga sabab emas. Avval umumiy qarz yukini hisoblang."],["To‘lov daromadimning necha foizini olishini va yostiqcham borligini tekshiraman",2,"To‘g‘ri: muddatli to‘lov ham qarz va uni byudjetga sig‘dirish kerak."],["Qimmatroq model olish uchun kattaroq kredit olaman",0,"Hissiyotga berilib xarid qilish — eng qimmat xato."]]},
    {lesson:1,q:"Sizga kutilmagan safar uchun zudlik bilan [[3000000]] to‘lash kerak bo‘lib qoldi.",o:[["Qarz olaman yoki kredit rasmiylashtiraman",0,"Xavfsizlik yostiqchasisiz har qanday kutilmagan holat qarzga aylanadi."],["Xavfsizlik yostiqchasidan olaman, keyin yana to‘ldirib qo‘yaman",2,"Yostiqcha aynan shunday vaziyatlar uchun yaratiladi."],["Narsalarimni sotaman yoki hamma rejalarni bekor qilaman",1,"Chiqish yo‘li bor, lekin yostiqcha sizni ortiqcha stressdan asrardi."]]},
    {lesson:3,q:"Reklama ko‘rdingiz: «[[5000000]] tik — har oy +30% daromad ol».",o:[["Tikaman: bunday imkoniyatni qo‘ldan boy berib bo‘lmaydi",0,"Kafolatlangan yuqori daromad va’dasi — aldashning asosiy belgisi."],["Hujjat va litsenziyani tekshiraman, lekin katta ehtimol bilan rad etaman",2,"Sog‘lom ehtiyotkorlik — pulingizning eng yaxshi himoyasi."],["Do‘stlardan maslahat so‘rayman va izohlarni o‘qiyman",1,"Izohlarni soxtalashtirish oson. Faqat rasmiy ro‘yxatlarni tekshiring."]]},
    {lesson:4,q:"Kechqurun tasmada «faqat bugun» chegirmali narsani ko‘rib qoldingiz.",o:[["Tugab qolmasidan darhol sotib olaman",0,"Taymer va shoshirish — ortiqcha xarajatga undaydigan do‘kon hiylalari."],["Qarorni 48 soatga kechiktiraman",2,"Kutilmagan istaklarning aksariyati ikki kunda o‘z-o‘zidan o‘tib ketadi."],["Ilovani yopaman va telefondan o‘chirib tashlayman",1,"Keskin qadam, lekin ko‘pchilikka ortiqcha vasvasalardan qutulishga yordam beradi."]]}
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
    b.innerHTML=`<div class="card"><div class="eyebrow">${tr("q_prof_eyebrow")}</div><h2>${esc(r[0])}</h2><p>${esc(r[1])}</p><p class="hint">${tr("q_score")(qs,mx)}</p><div class="rec-box"><div>${tr("q_rec")(esc(recLesson.t),esc(recLesson.tag),recLesson.min)}</div><button class="btn sm" id="goLesson">${tr("q_go_lesson")}</button></div><div class="row" style="margin:18px 0 0"><button class="btn ghost" id="rs">${tr("q_again")}</button></div></div>`;
    $("goLesson").onclick=()=>{location.hash="learn";setTimeout(()=>openL(recLessonIdx),220)};
    $("rs").onclick=restartQuiz;return;
  }
  const q=items[qi];
  b.innerHTML=`<div class="q-head"><div class="qn">${tr("q_step")(qi+1,items.length)}</div>${qi>0?`<button class="btn ghost sm" id="qReset">${tr("q_restart")}</button>`:""}</div><h3 style="font-size:21px;margin:8px 0 16px">${money(esc(q.q))}</h3>`+q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o[0])}</button>`).join("")+`<div id="ex"></div>`;
  if($("qReset"))$("qReset").onclick=restartQuiz;
  b.querySelectorAll(".opt").forEach(btn=>btn.onclick=()=>{
    const o=q.o[+btn.dataset.i];qs+=o[1];qAns[qi]=o[1];
    b.querySelectorAll(".opt").forEach(x=>{x.disabled=true;const s=q.o[+x.dataset.i][1];if(x===btn||s==2)x.classList.add(s==2?"good":s==1?"mid":"bad")});
    $("ex").innerHTML=`<div class="note">${esc(o[2])}</div><div class="row" style="margin:16px 0 0"><button class="btn" id="nx">${qi==items.length-1?tr("q_res"):tr("q_next")}</button><button class="btn ghost" id="qReset2">${tr("q_restart")}</button></div>`;
    $("nx").onclick=()=>{qi++;quiz()};
    $("qReset2").onclick=restartQuiz;
  });
}

/* ===== Глоссарий (включая новые термины из функционала) ===== */
const GLOSS_DATA={
ru:[
  ["Инфляция","Рост цен со временем. Из-за неё на ту же сумму через год можно купить меньше товаров."],
  ["Реальная покупательная способность","Сколько реальных товаров и услуг можно купить на ваши накопления с учётом роста цен (инфляции)."],
  ["Сложный процент","Начисление процентов не только на вложенную сумму, но и на уже накопленные проценты. Чем дольше срок, тем быстрее растёт капитал."],
  ["Капитализация процентов","Присоединение начисленных процентов к основной сумме вклада, чтобы в следующем месяце процент считался уже от большей суммы."],
  ["Финансовая цель","Конкретная покупка или запас с точной суммой и сроком: например, «накопить [[15000000]] за 12 месяцев»."],
  ["Обратный расчёт цели","Способ планирования, когда вы сначала задаёте нужную сумму и дату, а калькулятор считает, сколько откладывать каждый месяц."],
  ["Ликвидность","Насколько быстро накопления можно превратить в обычные деньги без потери суммы. Наличные и счёт — быстрые, квартира — нет."],
  ["Диверсификация","Распределение денег по разным инструментам, чтобы падение одного не затронуло все сбережения."],
  ["Кэшбэк","Возврат части потраченных денег. Полезен только для запланированных покупок, иначе провоцирует тратить лишнее."],
  ["Долговая нагрузка","Доля ежемесячного дохода, которая уходит на выплаты по кредитам и рассрочкам. Выше 30% — опасный уровень."],
  ["Подушка безопасности","Денежный запас на 3–6 месяцев обязательных расходов на случай потери работы или срочных трат."],
  ["Депозит (вклад)","Деньги, которые вы передаёте банку на хранение под процент на определённый срок."],
  ["BNPL (оплата частями)","Покупка в рассрочку на несколько платежей. Удобна, но легко незаметно перегрузить бюджет."]
],
en:[
  ["Inflation","The steady rise in prices over time, meaning the same money buys fewer goods later."],
  ["Real Purchasing Power","How many actual goods and services your savings can buy after accounting for price growth (inflation)."],
  ["Compound Interest","Earning interest not only on your initial deposit, but also on past interest. The longer you save, the faster it grows."],
  ["Interest Compounding","Adding earned interest back into your main balance so future interest is calculated on a larger sum."],
  ["Financial Goal","A clear purchase or reserve with an exact price and deadline: e.g., “save [[15000000]] in 12 months.”"],
  ["Reverse Goal Planning","Working backward from a target amount and deadline to find the exact monthly saving step required."],
  ["Liquidity","How fast an asset can be turned into usable cash without losing value. Cash and bank accounts are fast; real estate is slow."],
  ["Diversification","Spreading money across several assets so a drop in one does not wipe out all your savings."],
  ["Cashback","A partial refund on purchases. Helpful only on planned buys — otherwise it tempts you to spend extra."],
  ["Debt Load","The share of your monthly income spent on loans and installments. Above 30% is a warning zone."],
  ["Emergency Fund","A cash reserve covering 3–6 months of essential bills for job loss or sudden emergencies."],
  ["Bank Deposit","Money placed in a bank for a set period to earn predictable interest."],
  ["BNPL (Buy Now, Pay Later)","Splitting a purchase into short-term installments. Convenient, yet easy to overload your monthly budget."]
],
uz:[
  ["Inflyatsiya","Vaqt o‘tishi bilan narxlarning o‘sishi. Shu sababli bir xil pulga keyinchalik kamroq narsa sotib olish mumkin."],
  ["Haqiqiy xarid qobiliyati","Narxlar o‘sishi (inflyatsiya) hisobga olinganda jamg‘armangizga qancha real tovar va xizmat sotib olish mumkinligi."],
  ["Murakkab foiz","Foizlarning nafaqat kiritilgan asosiy summaga, balki avval yig‘ilgan foizlarga ham qo‘shilishi. Muddat uzoq bo‘lsa, mablag‘ tezroq o‘sadi."],
  ["Foizlarni kapitallash","Hisoblangan foizlarni asosiy omonat summasiga qo‘shish — keyingi oyda foiz kattaroq summadan hisoblanadi."],
  ["Moliyaviy maqsad","Aniq summasi va muddati belgilangan xarid yoki zaxira: masalan, «12 oyda [[15000000]] yig‘ish»."],
  ["Maqsadni teskari hisoblash","Avval kerakli summa va muddatni belgilab, har oy qancha pul ajratish kerakligini aniqlash usuli."],
  ["Likvidlik","Jamg‘armani qiymatini yo‘qotmasdan qanchalik tez naqd pulga aylantirish mumkinligi. Naqd pul va hisob — tez, uy-joy — sekin."],
  ["Diversifikatsiya","Bitta vosita pasayganda hamma jamg‘arma zarar ko‘rmasligi uchun pulni turli joylarga taqsimlash."],
  ["Keshbek","Xariddan sarflangan pulning bir qismini qaytarish. Faqat rejalashtirilgan xaridlarda foydali — aks holda ortiqcha xarajatga undaydi."],
  ["Qarz yuki","Oylik daromadning kredit va muddatli to‘lovlarga ketadigan qismi. 30% dan yuqorisi — xavfli daraja."],
  ["Xavfsizlik yostiqchasi","Ish yo‘qotilganda yoki shoshilinch chiqimlarda 3–6 oylik majburiy xarajatlarni qoplaydigan pul zaxirasi."],
  ["Depozit (omonat)","Ma’lum muddatga foiz daromadi olish uchun bankka qo‘yilgan pul mablag‘i."],
  ["BNPL (bo‘lib to‘lash)","Xarid pulini bir nechta to‘lovga bo‘lish. Qulay, lekin byudjetni sezdirmay og‘irlashtirishi mumkin."]
]
};

function gloss(){
  const q=$("gs").value.trim().toLowerCase(),list=GLOSS_DATA[lang];
  const f=list.filter(g=>(g[0]+g[1]).toLowerCase().includes(q));
  $("gl").innerHTML=f.length?f.map(g=>`<div class="card"><h3>${esc(g[0])}</h3><p class="hint" style="font-size:15px;margin:0">${money(esc(g[1]))}</p></div>`).join(""):`<p class="hint">${tr("gloss_empty")}</p>`;
}
$("gs").oninput=gloss;

/* ===== Отзывы и оценка (хранение и отображение общей ленты) ===== */
const DEFAULT_REVIEWS=[
  {name:"Сардор",stars:5,text:"Очень спокойный и понятный сайт без сложных графиков. Калькулятор цели помог рассчитать, сколько откладывать на ноутбук.",date:"28.11.2026"},
  {name:"Нилуфар",stars:5,text:"Понравились уроки с чек-листами и переход на узбекский язык. Удобно пользоваться прямо с телефона.",date:"30.11.2026"}
];
let selectedStars=5;
function getReviews(){
  if(!Array.isArray(store.reviews)||!store.reviews.length){
    store.reviews=[...DEFAULT_REVIEWS];
    save();
  }
  return store.reviews;
}
function paintStars(val){
  document.querySelectorAll("#starPicker button").forEach(btn=>{
    btn.classList.toggle("on",+btn.dataset.v<=val);
  });
}
document.querySelectorAll("#starPicker button").forEach(btn=>{
  btn.onmouseenter=()=>paintStars(+btn.dataset.v);
  btn.onclick=()=>{selectedStars=+btn.dataset.v;paintStars(selectedStars)};
});
$("starPicker").onmouseleave=()=>paintStars(selectedStars);

function renderReviews(){
  const list=getReviews();
  const avg=(list.reduce((s,x)=>s+(+x.stars||5),0)/list.length).toFixed(1);
  const rounded=Math.round(+avg);
  $("revAvgVal").textContent=avg;
  $("revAvgStars").textContent="★".repeat(rounded)+"☆".repeat(5-rounded);
  $("revCountText").textContent=tr("rev_count")(list.length);
  $("revList").innerHTML=list.map(item=>{
    const st=Math.min(5,Math.max(1,+item.stars||5));
    return `<div class="card rev-item"><div class="rev-item-head"><span class="rev-author">${esc(item.name)}</span><span class="rev-stars" aria-label="${st} из 5">${"★".repeat(st)}${"☆".repeat(5-st)}</span></div><p class="rev-body">${esc(item.text)}</p><div class="rev-date">${esc(item.date||"")}</div></div>`;
  }).join("");
}

$("revForm").onsubmit=e=>{
  e.preventDefault();
  const name=$("revName").value.trim();
  const text=$("revText").value.trim();
  const st=$("revStatus");
  if(!name||!text){
    st.style.color="var(--bad)";
    st.textContent=tr("rev_err");
    return;
  }
  const now=new Date();
  const dd=String(now.getDate()).padStart(2,"0");
  const mm=String(now.getMonth()+1).padStart(2,"0");
  const yyyy=now.getFullYear();
  const list=getReviews();
  list.unshift({name:name.slice(0,40),stars:selectedStars,text:text.slice(0,320),date:`${dd}.${mm}.${yyyy}`});
  store.reviews=list.slice(0,50);
  save();
  $("revName").value="";
  $("revText").value="";
  selectedStars=5;
  paintStars(5);
  st.style.color="var(--em)";
  st.textContent=tr("rev_ok");
  renderReviews();
  setTimeout(()=>{st.textContent=""},3000);
};

function renderAll(){
  document.querySelectorAll("#cur button").forEach(x=>x.classList.toggle("on",x.dataset.c===cur));
  calc1();calc2();calc3();lessons();gloss();
  if($("dlg").open&&open_>=0)openL(open_);
  quizRefresh();
}
function quizRefresh(){if(qi<QUIZ_DATA[lang].items.length&&!document.querySelector(".opt:disabled"))quiz()}

applyLang();show(false);renderAll();quiz();renderReviews();
