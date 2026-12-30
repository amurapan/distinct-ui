(() => {
  const english = new URLSearchParams(location.search).get('lang') === 'en';
  window.sdvigEnglish = english;
  if (!english) return;
  document.documentElement.lang = 'en';
  document.title = 'Sdvig — an Almaty postcard';
  document.querySelector('meta[name="description"]').content = 'A two-color Almaty postcard. Shift the sun, choose your inks, add a message and save your own print.';
  const words = new Map(Object.entries({
    'Сделано со скиллом':'Made with','сдвиг':'sdvig','Алматы':'Almaty','в две краски':'in two inks','Мастерская':'Print studio','ризографии':'Riso print',
    'Как это работает':'How it works','Сохранить':'Save','Готовим краски…':'Mixing inks…',
    '«Выше крыш»':'“Above the rooftops”','Перевернуть':'Flip over','Барс и город':'Leopard & city',
    'Солнце и крыши':'Sun & rooftops','Ультрамарин':'Ultramarine','Изумруд':'Emerald','Фиалка':'Violet','Киноварь':'Vermilion','Малина':'Magenta','Янтарь':'Amber','Уголь':'Charcoal','см':'cm','мм':'mm','Сдвиг':'Misregistration','Слои совмещены':'Inks aligned',
    'Слой виден':'ink layer visible','Слой скрыт':'ink layer hidden',
    'Потяни за солнце прямо на открытке.':'Drag the sun on the postcard.',
    'Включи слой с солнцем, чтобы его сдвинуть.':'Show the sun layer to move it.',
    'Подписать открытку':'Write a message','На лицевую сторону':'Front side',
    'К выбору красок':'Choose inks','Оборот открытки':'Postcard back','Лицевая сторона':'Postcard front',
    'Текст на обороте':'Message','Хочу показать тебе этот город…':'Wish you were here…',
    'Кому':'To','Имя':'Name','Подпись останется в этом окне и в файле, который ты сохранишь.':'Your message stays here and in the file you save.',
    'На открытке помещается до девяти абзацев. Остальные строки соединены пробелом.':'Up to nine paragraphs fit on the postcard. Extra lines are joined.',
    'Два прогона':'Two passes','Сначала на лист ложится город с барсом, затем солнце, яблоки и крыши. Где краски встречаются, появляется третий цвет.':'First comes the city and leopard, then the sun, apples and rooftops. Where the inks meet, a third color appears.',
    'Потяни за рисунок, чтобы сдвинуть второй слой. Стрелки на клавиатуре делают то же самое. Значок глаза позволяет посмотреть каждый слой отдельно.':'Drag the print to shift the second ink. Use the arrow keys to adjust it. The eye buttons preview each layer on its own.',
    '«Сдвиг» — вымышленная мастерская в Алматы. Иллюстрация создана с помощью ИИ. Это экранная имитация печати.':'Sdvig is a fictional print studio in Almaty. The illustration was created with AI. This is a digital print simulation.',
    'Сохранить открытку':'Save postcard','В файле будет только видимый слой.':'Only the visible ink layer will be included.',
    'Две стороны в PDF':'Both sides as PDF','Для печати на листе 15 × 10 см':'Print size: 150 × 100 mm',
    'Рисунок в PNG':'Artwork as PNG','Лицевая сторона · 1536 × 1024':'Front side · 1536 × 1024',
    'Подготовка файла…':'Preparing file…','Файл готов.':'File ready.',
    'Не удалось создать файл. Открой страницу в браузере и попробуй ещё раз.':'Could not create the file. Open this page in a browser and try again.',
    'Рисунок не загрузился. Обнови страницу.':'The artwork did not load. Refresh the page.',
    'Значок глаза позволяет посмотреть каждый слой отдельно.':'Use the eye buttons to preview each ink separately.'
  }));
  const attrs = new Map(Object.entries({
    'Снежный барс в прыжке над Алматы. Сместите второй слой пальцем, мышью или стрелками. Верните на место клавишей Home.':'A snow leopard leaps over Almaty. Drag to shift the second ink. Use the arrow keys or press Home to reset.',
    'Оборот открытки с личной подписью':'Postcard back with a personal message',
    'Барс и город':'Leopard & city','Солнце и крыши':'Sun & rooftops','Совместить слои':'Align ink layers',
    'Горизонтальный сдвиг второго слоя в миллиметрах':'Horizontal offset of the second ink layer in millimetres',
    'Закрыть':'Close','Слои совмещены':'Inks aligned','Открыткa':'Postcard'
  }));
  function translate(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const value = node.nodeValue.trim();
      let translated = node.nodeValue;
      if (words.has(value)) translated = translated.replace(value, words.get(value));
      translated = translated.replace(/см/g, 'cm').replace(/мм/g, 'mm');
      if (translated !== node.nodeValue) node.nodeValue = translated;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    for (const attr of ['aria-label','title','placeholder']) {
      const value=node.getAttribute(attr);
      if(value && attrs.has(value)) node.setAttribute(attr,attrs.get(value));
    }
    node.childNodes.forEach(translate);
  }
  translate(document.body);
  const logo=document.querySelector('.wordmark');
  logo.dataset.word='sdvig';
  const close=document.querySelector('#files .close'); if(close)close.setAttribute('aria-label','Close');
  new MutationObserver(records=>records.forEach(r=>{if(r.type==='characterData')translate(r.target);r.addedNodes.forEach(translate)})).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
