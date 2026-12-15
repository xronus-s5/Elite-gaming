const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  const isOpen = nav.classList.contains("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// All visible text is translated when a language button is clicked.
const translations = {
  uz: {
    "Главная":"Bosh sahifa","Компьютеры":"Kompyuterlar","Цены":"Narxlar","Игры":"O‘yinlar","Контакты":"Aloqa","Выбрать место":"Joy tanlash",
    "ИГРОВОЕ ПРОСТРАНСТВО НОВОГО УРОВНЯ":"YANGI DARAJADAGI O‘YIN MAKONI","ИГРАЙ.":"O‘YNA.","ПОБЕЖДАЙ.":"G‘ALABA QOZON.","БУДЬ ЛУЧШИМ.":"ENG ZO‘RI BO‘L.",
    "Добро пожаловать в ELITE GAMING — место, где мощные компьютеры, комфорт и атмосфера настоящего киберспорта встречаются вместе.":"ELITE GAMING’ga xush kelibsiz! Bu yerda kuchli kompyuterlar, qulaylik va haqiqiy kibersport muhiti birlashgan.","Смотреть цены":"Narxlarni ko‘rish","Наши компьютеры":"Kompyuterlarimiz","ИГРОВЫХ ПК":"O‘YIN KOMPYUTERLARI","РАБОТАЕМ":"ISHLAYMIZ","МОНИТОРЫ":"MONITORLAR","ЛИСТАЙ ВНИЗ":"PASTGA TUSHING","READY TO PLAY":"O‘YNASHGA TAYYOR","ТВОЯ ИГРА — ТВОИ ПРАВИЛА":"SENING O‘YINING — SENING QOIDALARING",
    "НАШЕ ОБОРУДОВАНИЕ":"BIZNING JIHOZLAR","ВЫБИРАЙ СВОЮ":"O‘ZINGGA MOS","МОЩНОСТЬ":"QUVVATNI TANLA","Каждое игровое место подготовлено для плавной игры, быстрой реакции и максимального комфорта.":"Har bir o‘yin joyi ravon o‘yin, tezkor reaksiya va maksimal qulaylik uchun tayyorlangan.",
    "ПОПУЛЯРНЫЙ ВЫБОР":"MASHHUR TANLOV","Отличный выбор для ежедневной игры и любимых онлайн-сражений.":"Kundalik o‘yinlar va sevimli onlayn janglar uchun ajoyib tanlov.","Больше FPS, высокая скорость и комфорт для серьёзных игроков.":"Yuqori FPS, tezlik va jiddiy o‘yinchilar uchun qulaylik.","Максимальная производительность для тех, кто не привык уступать.":"Yon berishni yoqtirmaydiganlar uchun maksimal unumdorlik.","Процессор":"Protsessor","Видеокарта":"Videokarta","Оперативная память":"Tezkor xotira","Монитор":"Monitor","сум / час":"so‘m / soat","Выбрать":"Tanlash","Выбрать →":"Tanlash →","Забронировать →":"Band qilish →","Отправить заявку →":"So‘rov yuborish →","VIP-комната":"VIP xona","сум":"so‘m",
    "ОТДЕЛЬНОЕ ПРОСТРАНСТВО":"ALOHIDA MAKON","VIP-КАБИНЕТЫ.":"VIP XONALAR.","МАКСИМУМ КОМФОРТА.":"MAKSIMAL QULAYLIK.","Играй своей компанией в отдельной комнате. Больше личного пространства, удобные кресла, мощные ПК и атмосфера турнира.":"Do‘stlaringiz bilan alohida xonada o‘ynang. Keng joy, qulay kreslolar, kuchli kompyuterlar va turnir muhiti.","Приватность":"Maxfiylik","Отдельная комната для вашей команды":"Jamoangiz uchun alohida xona","Мощные ПК":"Kuchli kompyuterlar","Комфорт":"Qulaylik","Большие столы и игровые кресла":"Katta stollar va geymer kreslolari","VIP-КАБИНЕТ":"VIP XONA","сум / час за место":"so‘m / soat, bir joy uchun","Забронировать":"Band qilish",
    "ПРОЗРАЧНЫЕ ЦЕНЫ":"ANIQ NARXLAR","ТВОЁ ВРЕМЯ —":"SENING VAQTING —","ТВОЯ ИГРА":"SENING O‘YINING","Выбирай удобный формат. Цены указаны в узбекских сумах за одно игровое место.":"O‘zingizga qulay tarifni tanlang. Narxlar bir o‘yin joyi uchun so‘mda ko‘rsatilgan.","Быстрый старт":"Tezkor start","Для короткой игровой сессии.":"Qisqa o‘yin seansi uchun.","Игровой марафон":"O‘yin marafoni","Выгодный вариант для друзей.":"Do‘stlar uchun foydali taklif.","Большая сессия":"Uzoq seans","Больше времени за меньшую цену.":"Kamroq narxga ko‘proq vaqt.","Цена за одно место в отдельном кабинете.":"Alohida xonadagi bitta joy narxi.","* Это пример прайс-листа для демонстрационного сайта. Перед публикацией замени цены, характеристики и контакты на реальные данные своего клуба.":"* Bu namoyish sayti uchun namunaviy narxlar. Saytni joylashdan oldin narxlar, xususiyatlar va kontaktlarni haqiqiy ma’lumotlarga almashtiring.",
    "ТВОИ ЛЮБИМЫЕ ИГРЫ":"SEVIMLI O‘YINLARINGIZ","ВСТРЕЧАЕМСЯ":"O‘YINDA","В ИГРЕ":"KO‘RISHAMIZ","Собирай команду, тренируйся и поднимай свой игровой уровень.":"Jamoa tuzing, mashq qiling va o‘yin darajangizni oshiring.",
    "ПОЧЕМУ ELITE GAMING?":"NEGA ELITE GAMING?","БОЛЬШЕ, ЧЕМ":"BU SHUNCHAKI","ПРОСТО ИГРА":"O‘YINDAN KO‘PROQ","Высокий FPS":"Yuqori FPS","Мощное железо для плавной картинки и быстрой реакции.":"Ravon tasvir va tezkor reaksiya uchun kuchli qurilmalar.","Игровой комфорт":"O‘yin qulayligi","Удобные кресла, качественные гарнитуры и большие столы.":"Qulay kreslolar, sifatli quloqchinlar va katta stollar.","Неоновая атмосфера":"Neon muhiti","Стильное пространство с зелёной RGB-подсветкой.":"Yashil RGB yoritgichli zamonaviy makon.","Для команд":"Jamoalar uchun","Играй с друзьями, тренируйся и проводи мини-турниры.":"Do‘stlaringiz bilan o‘ynang, mashq qiling va mini-turnirlar o‘tkazing.",
    "ТВОЁ СЛЕДУЮЩЕЕ ПОБЕДНОЕ МЕСТО":"SENING KEYINGI G‘ALABA JOYING","ГОТОВ К":"TAYYORMISAN","ИГРЕ?":"O‘YINGA?","Собирай друзей и приходи в ELITE GAMING. Забронируй компьютер заранее!":"Do‘stlaringizni yig‘ing va ELITE GAMING’ga keling. Kompyuterni oldindan band qiling!","Адрес: укажи адрес своего клуба":"Manzil: klubingiz manzilini kiriting","Телефон: +998 88 337 37 46":"Telefon: +998 88 337 37 46","Telegram: @by_s1lent":"Telegram: @by_s1lent","График: ежедневно, 24/7":"Ish vaqti: har kuni, 24/7",
    "БРОНИРОВАНИЕ":"BAND QILISH","Твоё имя":"Ismingiz","Номер телефона":"Telefon raqami","Тип места":"Joy turi","VIP-кабинет":"VIP xona","Дата и время":"Sana va vaqt","Отправить заявку":"So‘rov yuborish","Пока это демо-форма. Инструкция по подключению Telegram или Email — в файле README.txt.":"Bu hozircha demo forma. Telegram yoki Email’ga ulash bo‘yicha ko‘rsatma README.txt faylida.","© 2026 ELITE GAMING. ИГРАЙ НА МАКСИМУМЕ.":"© 2026 ELITE GAMING. MAKSIMAL DARAJADA O‘YNA.","НАВЕРХ ↑":"YUQORIGA ↑"
  },
  en: {
    "Главная":"Home","Компьютеры":"Computers","Цены":"Prices","Игры":"Games","Контакты":"Contact","Выбрать место":"Choose a seat",
    "ИГРОВОЕ ПРОСТРАНСТВО НОВОГО УРОВНЯ":"NEXT-LEVEL GAMING SPACE","ИГРАЙ.":"PLAY.","ПОБЕЖДАЙ.":"WIN.","БУДЬ ЛУЧШИМ.":"BE THE BEST.",
    "Добро пожаловать в ELITE GAMING — место, где мощные компьютеры, комфорт и атмосфера настоящего киберспорта встречаются вместе.":"Welcome to ELITE GAMING — where powerful PCs, comfort and the atmosphere of esports come together.","Смотреть цены":"View prices","Наши компьютеры":"Our PCs","ИГРОВЫХ ПК":"GAMING PCS","РАБОТАЕМ":"OPEN","МОНИТОРЫ":"MONITORS","ЛИСТАЙ ВНИЗ":"SCROLL DOWN","READY TO PLAY":"READY TO PLAY","ТВОЯ ИГРА — ТВОИ ПРАВИЛА":"YOUR GAME — YOUR RULES",
    "НАШЕ ОБОРУДОВАНИЕ":"OUR EQUIPMENT","ВЫБИРАЙ СВОЮ":"CHOOSE YOUR","МОЩНОСТЬ":"POWER","Каждое игровое место подготовлено для плавной игры, быстрой реакции и максимального комфорта.":"Every gaming station is built for smooth gameplay, fast reactions and maximum comfort.","ПОПУЛЯРНЫЙ ВЫБОР":"POPULAR CHOICE","Отличный выбор для ежедневной игры и любимых онлайн-сражений.":"A great choice for everyday gaming and your favorite online battles.","Больше FPS, высокая скорость и комфорт для серьёзных игроков.":"More FPS, high speed and comfort for serious gamers.","Максимальная производительность для тех, кто не привык уступать.":"Maximum performance for players who never settle.","Процессор":"CPU","Видеокарта":"Graphics card","Оперативная память":"RAM","Монитор":"Monitor","сум / час":"UZS / hour","Выбрать":"Choose","Выбрать →":"Choose →","Забронировать →":"Book now →","Отправить заявку →":"Send request →","VIP-комната":"VIP room","сум":"UZS",
    "ОТДЕЛЬНОЕ ПРОСТРАНСТВО":"PRIVATE SPACE","VIP-КАБИНЕТЫ.":"VIP ROOMS.","МАКСИМУМ КОМФОРТА.":"MAXIMUM COMFORT.","Играй своей компанией в отдельной комнате. Больше личного пространства, удобные кресла, мощные ПК и атмосфера турнира.":"Play with your friends in a private room with more space, comfortable chairs, powerful PCs and a tournament atmosphere.","Приватность":"Privacy","Отдельная комната для вашей команды":"A private room for your team","Мощные ПК":"Powerful PCs","Комфорт":"Comfort","Большие столы и игровые кресла":"Large desks and gaming chairs","VIP-КАБИНЕТ":"VIP ROOM","сум / час за место":"UZS / hour per seat","Забронировать":"Book now",
    "ПРОЗРАЧНЫЕ ЦЕНЫ":"CLEAR PRICING","ТВОЁ ВРЕМЯ —":"YOUR TIME —","ТВОЯ ИГРА":"YOUR GAME","Выбирай удобный формат. Цены указаны в узбекских сумах за одно игровое место.":"Choose the option that suits you. Prices are in Uzbek soʻm per gaming seat.","Быстрый старт":"Quick session","Для короткой игровой сессии.":"For a short gaming session.","Игровой марафон":"Gaming marathon","Выгодный вариант для друзей.":"A great-value option for friends.","Большая сессия":"Long session","Больше времени за меньшую цену.":"More time for less.","Цена за одно место в отдельном кабинете.":"Price per seat in a private room.","* Это пример прайс-листа для демонстрационного сайта. Перед публикацией замени цены, характеристики и контакты на реальные данные своего клуба.":"* Sample pricing for this demo website. Replace prices, specifications and contact details with your club’s real information before publishing.",
    "ТВОИ ЛЮБИМЫЕ ИГРЫ":"YOUR FAVORITE GAMES","ВСТРЕЧАЕМСЯ":"SEE YOU","В ИГРЕ":"IN GAME","Собирай команду, тренируйся и поднимай свой игровой уровень.":"Build your team, practice and level up your game.",
    "ПОЧЕМУ ELITE GAMING?":"WHY ELITE GAMING?","БОЛЬШЕ, ЧЕМ":"MORE THAN","ПРОСТО ИГРА":"JUST A GAME","Высокий FPS":"High FPS","Мощное железо для плавной картинки и быстрой реакции.":"Powerful hardware for smooth visuals and quick reactions.","Игровой комфорт":"Gaming comfort","Удобные кресла, качественные гарнитуры и большие столы.":"Comfortable chairs, quality headsets and spacious desks.","Неоновая атмосфера":"Neon atmosphere","Стильное пространство с зелёной RGB-подсветкой.":"A stylish space with green RGB lighting.","Для команд":"Team friendly","Играй с друзьями, тренируйся и проводи мини-турниры.":"Play with friends, practice and host mini tournaments.",
    "ТВОЁ СЛЕДУЮЩЕЕ ПОБЕДНОЕ МЕСТО":"YOUR NEXT WINNING SPOT","ГОТОВ К":"READY TO","ИГРЕ?":"PLAY?","Собирай друзей и приходи в ELITE GAMING. Забронируй компьютер заранее!":"Bring your friends to ELITE GAMING. Book your PC in advance!","Адрес: укажи адрес своего клуба":"Address: enter your club address","Телефон: +998 88 337 37 46":"Phone: +998 88 337 37 46","Telegram: @by_s1lent":"Telegram: @by_s1lent","График: ежедневно, 24/7":"Hours: open daily, 24/7",
    "БРОНИРОВАНИЕ":"BOOKING","Твоё имя":"Your name","Номер телефона":"Phone number","Тип места":"Gaming station","VIP-кабинет":"VIP room","Дата и время":"Date and time","Отправить заявку":"Send request","Пока это демо-форма. Инструкция по подключению Telegram или Email — в файле README.txt.":"This is a demo form for now. See README.txt for instructions on connecting Telegram or email.","© 2026 ELITE GAMING. ИГРАЙ НА МАКСИМУМЕ.":"© 2026 ELITE GAMING. PLAY AT YOUR BEST.","НАВЕРХ ↑":"BACK TO TOP ↑"
  }
};

const originalText = new Map();
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let textNode;
while ((textNode = textWalker.nextNode())) {
  const value = textNode.nodeValue.trim();
  if (value) originalText.set(textNode, value);
}

function setLanguage(language) {
  const dictionary = translations[language] || {};
  originalText.forEach((original, node) => {
    const translated = dictionary[original];
    if (translated) {
      const leading = node.nodeValue.match(/^\s*/)[0];
      const trailing = node.nodeValue.match(/\s*$/)[0];
      node.nodeValue = leading + translated + trailing;
    } else {
      const leading = node.nodeValue.match(/^\s*/)[0];
      const trailing = node.nodeValue.match(/\s*$/)[0];
      node.nodeValue = leading + original + trailing;
    }
  });
  document.documentElement.lang = language;
  document.title = language === "uz" ? "ELITE GAMING — kompyuter klubi" : language === "en" ? "ELITE GAMING — gaming club" : "ELITE GAMING — компьютерный клуб";
  const placeholders = {
    ru: ["Например, Aziz", "+998 __ ___ __ __"],
    uz: ["Masalan, Aziz", "+998 __ ___ __ __"],
    en: ["For example, Aziz", "+998 __ ___ __ __"]
  };
  document.getElementById("name").placeholder = placeholders[language][0];
  document.getElementById("phone").placeholder = placeholders[language][1];
  document.querySelectorAll(".language-switcher button").forEach(button => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  localStorage.setItem("eliteGamingLanguage", language);
}

document.querySelectorAll(".language-switcher button").forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
setLanguage(localStorage.getItem("eliteGamingLanguage") || "ru");

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

function languageMessage(en, uz, ru) {
  const current = document.documentElement.lang;
  return current === "en" ? en : current === "uz" ? uz : ru;
}

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const place = document.getElementById("place").value;
  const date = document.getElementById("date").value;

  if (!name || !phone || !date) {
    formMessage.textContent = languageMessage("Please fill in all fields.", "Iltimos, barcha maydonlarni to‘ldiring.", "Пожалуйста, заполни все поля.");
    return;
  }

  formMessage.textContent = languageMessage(
    `Thank you, ${name}! Your ${place} booking request is ready. Connect the form to WhatsApp or a server to send it.`,
    `Rahmat, ${name}! ${place} uchun so‘rovingiz tayyor. Uni yuborish uchun formani WhatsApp yoki serverga ulang.`,
    `Спасибо, ${name}! Заявка на ${place} заполнена. Для реальной отправки подключи форму к WhatsApp или серверу.`
  );
  bookingForm.reset();
});
