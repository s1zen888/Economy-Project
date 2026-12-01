# Капитал Без Суеты (Calm Capital / Shoshmasdan Kapital)

Образовательная платформа по личным финансам для студентов и молодых специалистов.

## Что внутри
- **Калькуляторы.** Значение можно задать ползунком или вписать точным числом, без верхних ограничений ползунка.
  - Сложный процент: интерактивный график по годам и учёт инфляции.
  - Бюджет и подушка безопасности.
  - **Цель и кредит** (новое): сколько откладывать в месяц, чтобы накопить нужную сумму к сроку; платёж, переплата и долговая нагрузка по кредиту или рассрочке.
- **Уроки:** 5 модулей с примерами из жизни и чек-листами. Прогресс хранится в `localStorage`.
- **Квиз:** 6 жизненных ситуаций с разбором, итоговым профилем и рекомендацией урока.
- **Глоссарий:** 14 терминов с мгновенным поиском и подсветкой совпадений.
- **Создатели:** команда проекта и контакт техподдержки (`@ss1zenxxx`).
- **Отзывы** (новое): оценка от 1 до 5 звёзд и комментарий. Отзывы видят все посетители.
- **Настройки:** язык (флаги RU / EN / UZ), тема (Авто / Светлая / Тёмная), валюта (UZS / USD).
- Весь сайт — одна длинная страница. Меню плавно прокручивает к нужному разделу, а адрес в строке браузера (`#calc`, `#learn`…) меняется по ходу прокрутки.

## Команда
- **Teamlead:** Хусаинова Сафина
- **Dev:** Кари-Якубов Амир
- **Designer:** Ирисбекова Самина
- **Analyst:** Максудов Умар

## Файлы
| Файл | Назначение |
|---|---|
| `index.html` | разметка и набор иконок |
| `style.css` | оформление, анимации и адаптивность |
| `init.js` | применяет сохранённую тему до отрисовки страницы, чтобы она не «мигала» |
| `script.js` | вся логика сайта |

## Запуск и публикация
Это статический сайт без сборки. Загрузите **все четыре файла** в корень репозитория и включите GitHub Pages: `Settings → Pages → Deploy from a branch → main → / (root)`.

Чтобы проверить сайт на своём компьютере, запустите в папке с файлами `python -m http.server` и откройте `http://localhost:8000`.

## Отзывы: как сделать их общими для всех
GitHub Pages умеет только показывать файлы — сохранять данные он не может. Поэтому отзывы хранятся в бесплатной базе данных **Supabase**. Пока она не подключена, раздел работает в демо-режиме: отзывы сохраняются только в браузере того, кто их оставил, и сайт честно об этом предупреждает.

### Подключение (около 10 минут)
1. Зарегистрируйтесь на [supabase.com](https://supabase.com) и создайте проект (тариф Free).
2. Откройте **SQL Editor**, вставьте этот код и нажмите **Run**:

```sql
-- Таблица отзывов
create table public.reviews (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null default '' check (char_length(name) <= 40),
  rating     smallint not null check (rating between 1 and 5),
  text       text not null default '' check (char_length(text) <= 500),
  lang       text not null default 'ru' check (lang in ('ru','en','uz'))
);

-- Защита: читать могут все, добавлять — только новые записи.
-- Изменять и удалять посетители не могут.
alter table public.reviews enable row level security;
create policy "reviews_read"   on public.reviews for select to anon using (true);
create policy "reviews_insert" on public.reviews for insert to anon with check (true);

-- Посетитель может заполнить только эти поля (id и дату ставит сервер)
revoke all on public.reviews from anon;
grant select on public.reviews to anon;
grant insert (name, rating, text, lang) on public.reviews to anon;

-- Защита от спама: не больше 20 отзывов в минуту на весь сайт
create or replace function public.reviews_rate_limit() returns trigger
language plpgsql as $$
begin
  if (select count(*) from public.reviews where created_at > now() - interval '1 minute') >= 20 then
    raise exception 'rate limit';
  end if;
  return new;
end $$;
create trigger reviews_rate_limit before insert on public.reviews
  for each row execute function public.reviews_rate_limit();
```

3. Откройте **Project Settings → API**. Скопируйте **Project URL** и публичный ключ (**anon** или **publishable**). Секретный ключ (`service_role` / `secret`) **никогда не вставляйте на сайт**.
4. В начале файла `script.js` заполните настройки:

```js
const REVIEWS_CFG = { url: "https://ВАШ-ПРОЕКТ.supabase.co", key: "ВАШ_ПУБЛИЧНЫЙ_КЛЮЧ" };
```

5. Загрузите обновлённый `script.js` на GitHub. Демо-режим отключится сам.

Неподходящий отзыв можно удалить в Supabase: **Table Editor → reviews**.

> Публичный ключ виден в коде сайта — это нормально, так задумано. Безопасность обеспечивают правила доступа (RLS), созданные SQL-кодом выше: посетители могут только читать отзывы и добавлять новые.

## Безопасность
- Политика безопасности контента (CSP): скрипты загружаются только с самого сайта, сетевые запросы разрешены только к `*.supabase.co`.
- Всё, что вводит пользователь, выводится как обычный текст, а не HTML, поэтому внедрить код через отзыв нельзя.
- Отзывы проверяются на сайте и в базе: оценка от 1 до 5, имя до 40 символов, текст до 500 символов. Скрытые и управляющие символы удаляются.
- От спама защищают скрытое поле-ловушка для ботов, пауза в 60 секунд между отзывами и ограничение частоты в базе.
- Внешняя ссылка на Telegram открывается с `rel="noopener noreferrer"`.
