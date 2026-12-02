/* Запускается до отрисовки: применяет сохранённую тему без «мигания» и включает анимации. */
(function () {
  var d = document.documentElement;
  d.className += " js";
  try {
    var s = JSON.parse(localStorage.getItem("kbs") || "{}") || {};
    if (s.theme === "light" || s.theme === "dark") d.setAttribute("data-theme", s.theme);
    if (s.lang === "ru" || s.lang === "en" || s.lang === "uz") d.lang = s.lang;
    // страницу прячем до запуска скрипта только если выбран не русский язык — чтобы не мелькал русский текст
    if (s.lang === "en" || s.lang === "uz") d.className += " lang-wait";
    // Заставка с 3D-деревом: при каждой загрузке, если страница открыта без ссылки на раздел или расчёт
    var rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!rm && !location.hash && !location.search && s.intro !== false) d.className += " intro";
  } catch (e) {}
  // Шрифт подключаем без блокировки отрисовки: текст сразу виден системным шрифтом, потом плавно сменяется
  var f = document.createElement("link"); f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap";
  document.head.appendChild(f);
  // Событие «можно установить приложение» иногда приходит раньше основного скрипта — сохраняем его
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); window.__bip = e; });
})();
