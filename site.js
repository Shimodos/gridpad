// Translations. English is the text already in the page.
const STRINGS = {
  uk: {
    "nav.features": "Можливості",
    "nav.pro": "Pro",
    "nav.download": "Завантажити",
    "hero.title": "Сітка програм, яка колись була в macOS",
    "hero.lead": "Усі програми на одному екрані. Відкрийте її сполученням клавіш, щипком або кутом екрана, наберіть кілька літер і натисніть Return.",
    "hero.cta": "Завантажити для Mac",
    "hero.more": "Що вона вміє",
    "shot.darkWall": "Темна · шпалери",
    "shot.lightWall": "Світла · шпалери",
    "shot.darkSolid": "Темна · суцільна",
    "shot.lightSolid": "Світла · суцільна",
    "features.title": "Усе, що вміла стара сітка",
    "f.grid.t": "Усі програми на весь екран",
    "f.search.t": "Пошук під час набору",
    "f.search.d": "Поле пошуку активне одразу, щойно сітка відкрилася. Наберіть назву, натисніть Return — програма запускається.",
    "f.folders.t": "Теки та власний порядок",
    "f.folders.d": "Перетягуйте значки, щоб змінити порядок, киньте один на інший, щоб створити теку, перейменуйте її на місці.",
    "f.open.t": "Відкривається так, як зручно вам",
    "f.open.d": "Глобальне сполучення клавіш на ваш вибір, щипок чотирма або п'ятьма пальцями на трекпаді, значок у Dock або в смузі меню.",
    "f.look.t": "Світла, темна, скло або шпалери",
    "f.look.d": "Наслідує тему системи або тримає власну. Тло може бути скляним, розмитою картинкою робочого столу або суцільним.",
    "f.quiet.t": "Тиха й приватна",
    "pro.title": "Більше з",
    "pro.sub": "Стандартна версія самодостатня. Pro додає способи відкривати сітку та налаштовувати її вигляд.",
    "p.f4.t": "Клавіша F4",
    "p.f4.d": "Відкривайте сітку клавішею, яка робила це раніше.",
    "p.corner.t": "Гарячий кут",
    "p.corner.d": "Затримайте вказівник у куті екрана.",
    "p.scroll.t": "Прокручування",
    "p.scroll.d": "Один суцільний список замість сторінок.",
    "p.size.t": "Розмір сітки",
    "p.size.d": "Оберіть, скільки стовпців і рядків уміщується на екрані.",
    "p.hide.t": "Приховані програми",
    "p.hide.d": "Приберіть програми із сітки; пошук їх усе одно знаходить.",
    "p.folders.t": "Додаткові теки",
    "p.folders.d": "Показуйте програми, що лежать поза текою «Програми».",
    "dl.title": "Завантажити",
    "f.grid.d": "Сторінки гортаються трекпадом, колесом миші або стрілками. Dock лишається на виду й доступний, навіть якщо зазвичай він у вас прихований.",
    "pro.caption": "Pro: дев'ять стовпців на шість рядків, Dock приховано.",
    "p.dock.t": "Приховування Dock",
    "p.dock.d": "Сітка накриває Dock і займає весь екран.",
    "c.title": "Стандарт і Pro поруч",
    "c.feature": "Можливість",
    "c.standard": "Стандарт",
    "c.grid": "Повноекранна сітка зі сторінками",
    "c.search": "Пошук під час набору",
    "c.folders": "Теки й перетягування значків",
    "c.hotkey": "Глобальне сполучення клавіш",
    "c.pinch": "Щипок на трекпаді",
    "c.sort": "Сортування за назвою або датою",
    "c.themes": "Світла й темна теми, тло: скло, шпалери або суцільне",
    "c.lang": "Англійська, українська та російська",
    "c.login": "Запуск під час входу в систему",
    "c.f4": "Клавіша F4",
    "c.corner": "Гарячий кут",
    "c.scroll": "Прокручування замість сторінок",
    "c.size": "Власна кількість стовпців і рядків",
    "c.dock": "Приховування Dock для сітки на весь екран",
    "c.hide": "Приховані програми",
    "c.extra": "Додаткові теки з програмами",
    "hero.req": "macOS 14 або новіша · Apple silicon та Intel",
    "dl.sub": "Безкоштовна тестова збірка. Усе, що є в стандартній версії, працює без ключа.",
    "dl.button": "Завантажити Gridpad",
    "dl.all": "Усі версії",
    "s.install.t": "Встановлення",
    "s.install.1": "Відкрийте завантажений архів і перенесіть Gridpad до теки «Програми».",
    "s.install.2": "Відкрийте Gridpad. macOS повідомить, що не може перевірити програму: цю збірку ще не підписано сертифікатом розробника Apple.",
    "s.install.3": "Відкрийте Системні параметри → Приватність і безпека, прокрутіть униз і натисніть «Усе одно відкрити».",
    "s.use.t": "Відкрийте сітку",
    "s.use.1": "Натисніть Control-Option-L або зробіть щипок чотирма пальцями на трекпаді.",
    "s.use.2": "Сполучення клавіш і все інше змінюється в налаштуваннях: кнопка наприкінці рядка пошуку.",
    "s.key.t": "Увімкніть Pro",
    "s.key.1": "Відкрийте налаштування й знайдіть угорі рядок «Версія».",
    "s.key.2": "Вставте ліцензійний ключ — увесь рядок, що починається з GRIDPAD-, — і натисніть «Активувати».",
    "f.quiet.d": "Запускається під час входу й чекає. Без облікового запису та аналітики. Єдине, про що вона питає інтернет, — чи є на GitHub новіша версія, і це можна вимкнути.",
    "dl.note": "macOS 14 або новіша · Apple silicon та Intel · 2,6 МБ · оновлюється сама",
    "s.install.4": "Наступні версії встановлюються з самої програми: Налаштування → Оновлення.",
  },
  ru: {
    "nav.features": "Возможности",
    "nav.pro": "Pro",
    "nav.download": "Скачать",
    "hero.title": "Сетка программ, которая раньше была в macOS",
    "hero.lead": "Все программы на одном экране. Откройте её сочетанием клавиш, щипком или углом экрана, наберите несколько букв и нажмите Return.",
    "hero.cta": "Скачать для Mac",
    "hero.more": "Что она умеет",
    "shot.darkWall": "Тёмная · обои",
    "shot.lightWall": "Светлая · обои",
    "shot.darkSolid": "Тёмная · сплошная",
    "shot.lightSolid": "Светлая · сплошная",
    "features.title": "Всё, что умела старая сетка",
    "f.grid.t": "Все программы на весь экран",
    "f.search.t": "Поиск по мере набора",
    "f.search.d": "Поле поиска активно сразу, как только сетка открылась. Наберите название, нажмите Return — программа запускается.",
    "f.folders.t": "Папки и свой порядок",
    "f.folders.d": "Перетаскивайте значки, чтобы поменять порядок, бросьте один на другой, чтобы создать папку, переименуйте её на месте.",
    "f.open.t": "Открывается так, как удобно вам",
    "f.open.d": "Глобальное сочетание клавиш на ваш выбор, щипок четырьмя или пятью пальцами на трекпаде, значок в Dock или в строке меню.",
    "f.look.t": "Светлая, тёмная, стекло или обои",
    "f.look.d": "Следует теме системы или держит свою. Фон может быть стеклянным, размытой картинкой рабочего стола или сплошным.",
    "f.quiet.t": "Тихая и приватная",
    "pro.title": "Больше с",
    "pro.sub": "Стандартная версия самодостаточна. Pro добавляет способы открывать сетку и настраивать её вид.",
    "p.f4.t": "Клавиша F4",
    "p.f4.d": "Открывайте сетку клавишей, которая делала это раньше.",
    "p.corner.t": "Горячий угол",
    "p.corner.d": "Задержите указатель в углу экрана.",
    "p.scroll.t": "Прокрутка",
    "p.scroll.d": "Один сплошной список вместо страниц.",
    "p.size.t": "Размер сетки",
    "p.size.d": "Выберите, сколько столбцов и строк помещается на экране.",
    "p.hide.t": "Скрытые программы",
    "p.hide.d": "Уберите программы из сетки; поиск их всё равно находит.",
    "p.folders.t": "Дополнительные папки",
    "p.folders.d": "Показывайте программы, которые лежат вне папки «Программы».",
    "dl.title": "Скачать",
    "f.grid.d": "Страницы листаются трекпадом, колесом мыши или стрелками. Dock остаётся на виду и доступен, даже если обычно он у вас скрыт.",
    "pro.caption": "Pro: девять столбцов на шесть строк, Dock скрыт.",
    "p.dock.t": "Скрытие Dock",
    "p.dock.d": "Сетка накрывает Dock и занимает весь экран.",
    "c.title": "Стандарт и Pro рядом",
    "c.feature": "Возможность",
    "c.standard": "Стандарт",
    "c.grid": "Полноэкранная сетка со страницами",
    "c.search": "Поиск по мере набора",
    "c.folders": "Папки и перетаскивание значков",
    "c.hotkey": "Глобальное сочетание клавиш",
    "c.pinch": "Щипок на трекпаде",
    "c.sort": "Сортировка по имени или дате",
    "c.themes": "Светлая и тёмная темы, фон: стекло, обои или сплошной",
    "c.lang": "Английский, украинский и русский",
    "c.login": "Запуск при входе в систему",
    "c.f4": "Клавиша F4",
    "c.corner": "Горячий угол",
    "c.scroll": "Прокрутка вместо страниц",
    "c.size": "Своё число столбцов и строк",
    "c.dock": "Скрытие Dock для сетки на весь экран",
    "c.hide": "Скрытые программы",
    "c.extra": "Дополнительные папки с программами",
    "hero.req": "macOS 14 или новее · Apple silicon и Intel",
    "dl.sub": "Бесплатная тестовая сборка. Всё, что есть в стандартной версии, работает без ключа.",
    "dl.button": "Скачать Gridpad",
    "dl.all": "Все версии",
    "s.install.t": "Установка",
    "s.install.1": "Откройте скачанный архив и перенесите Gridpad в папку «Программы».",
    "s.install.2": "Откройте Gridpad. macOS сообщит, что не может проверить программу: эта сборка пока не подписана сертификатом разработчика Apple.",
    "s.install.3": "Откройте Системные настройки → Конфиденциальность и безопасность, прокрутите вниз и нажмите «Всё равно открыть».",
    "s.use.t": "Откройте сетку",
    "s.use.1": "Нажмите Control-Option-L или сделайте щипок четырьмя пальцами на трекпаде.",
    "s.use.2": "Сочетание клавиш и всё остальное меняется в настройках: кнопка в конце строки поиска.",
    "s.key.t": "Включите Pro",
    "s.key.1": "Откройте настройки и найдите вверху строку «Версия».",
    "s.key.2": "Вставьте лицензионный ключ — всю строку, которая начинается с GRIDPAD-, — и нажмите «Активировать».",
    "f.quiet.d": "Запускается при входе в систему и ждёт. Без учётной записи и аналитики. Единственное, о чём она спрашивает интернет, — есть ли на GitHub более новая версия, и это можно выключить.",
    "dl.note": "macOS 14 или новее · Apple silicon и Intel · 2,6 МБ · обновляется сама",
    "s.install.4": "Следующие версии ставятся из самой программы: Настройки → Обновления.",
  },
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const english = Object.fromEntries(nodes.map((n) => [n.dataset.i18n, n.textContent]));
const langButtons = [...document.querySelectorAll("[data-lang]")];

function setLanguage(lang) {
  const table = STRINGS[lang] || english;
  for (const n of nodes) n.textContent = table[n.dataset.i18n] ?? english[n.dataset.i18n];
  document.documentElement.lang = lang;
  for (const b of langButtons) b.classList.toggle("on", b.dataset.lang === lang);
  try { localStorage.setItem("lang", lang); } catch {}
}

function initialLanguage() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved) return saved;
  } catch {}
  const code = (navigator.language || "en").slice(0, 2).toLowerCase();
  return code in STRINGS ? code : "en";
}

for (const b of langButtons) b.addEventListener("click", () => setLanguage(b.dataset.lang));
setLanguage(initialLanguage());

// Screenshot switcher.
const shot = document.getElementById("shot");
const shotButtons = [...document.querySelectorAll("[data-shot]")];
let shotPicked = false;

function showShot(name) {
  shot.src = `assets/${name}.jpg`;
  for (const b of shotButtons) b.classList.toggle("on", b.dataset.shot === name);
}
for (const b of shotButtons) {
  b.addEventListener("click", () => {
    shotPicked = true;
    showShot(b.dataset.shot);
  });
}

// Theme: follows the system until the visitor presses the button.
const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function shownTheme() {
  return root.dataset.theme || (systemDark.matches ? "dark" : "light");
}
function syncTheme() {
  const theme = shownTheme();
  root.dataset.shown = theme; // picks the sun or the moon icon
  // The screenshot matches the page until the visitor chooses one.
  if (!shotPicked) showShot(`${theme}-wallpaper`);
  document.getElementById("pro-shot").src = `assets/pro-${theme}.jpg`;
}
document.getElementById("theme").addEventListener("click", () => {
  const next = shownTheme() === "dark" ? "light" : "dark";
  // Choosing what the system already shows goes back to following the system.
  if (next === (systemDark.matches ? "dark" : "light")) {
    delete root.dataset.theme;
    try { localStorage.removeItem("theme"); } catch {}
  } else {
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  syncTheme();
});
systemDark.addEventListener("change", syncTheme);
syncTheme();
