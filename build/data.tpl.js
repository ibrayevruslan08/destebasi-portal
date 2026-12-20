/* Destebaşı Construction · agent portal data. Units come from the developer's price list (build/make_units.py → build_data.py); texts are edited here. */
window.CC = {
  updated: '__UPDATED__',
  /* Google Apps Script web-app URL (see backend/SETUP.md). */
  api: '',
  company: {
    name: 'Destebaşı Construction',
    tag: 'Застройщик Северного Кипра с 1962 года',
    phones: [['+90 533 881 12 04', 'офис продаж'], ['+90 533 882 03 84', 'офис продаж']],
    emails: ['info@destebasiconstruction.com'],
    address: 'Minareliköy, Kirli Sanayi, Naci Sk. No: 5/1, Değirmenlik, Северный Кипр',
    site: 'https://destebasiconstruction.com/',
    drive: 'https://drive.google.com/drive/folders/1haw1zyqx4D5a0XcfpHZUQNQfB_K_hcAU',
    pricelist: 'https://drive.google.com/file/d/11BG9YAYJAVsXiqxp4Tq08i41-bSBcxIH/view'
  },

  /* Payment presets. Source: the price list 2026 and project price lists on the Destebaşı Drive.
     Dörtyol and Bafra have no published plan: the Düzova plan is shown, to be confirmed with the developer. */
  plans: [
    {id:'ck', n:'25% + 75% при ключах', t:'Бронь £5 000 (входит в первый взнос) · 25% при подписании договора · 75% при передаче ключей',
     p:{dep:5000, down:25, downN:1, downIn:1, n:0, every:1, keys:1, keysShare:0, after:0}},
    {id:'cm', n:'25% + 75% помесячно до ключей', t:'Бронь £5 000 (входит в первый взнос) · 25% при подписании договора · 75% равными ежемесячными платежами до передачи ключей',
     p:{dep:5000, down:25, downN:1, downIn:1, n:0, every:1, keys:1, keysShare:75, after:0}},
    {id:'vel', n:'35% + 45% до ключей + 20% за 12 мес.', t:'The Velaris: 35% при подписании · 45% платежами до передачи ключей · 20% равными платежами 12 месяцев после ключей',
     p:{dep:0, down:35, downN:1, downIn:0, n:0, every:1, keys:1, keysShare:45, after:12}},
    {id:'land', n:'30% + 70% за 36 месяцев', t:'Участки Düzova: 30% при подписании · 70% равными ежемесячными платежами 36 месяцев',
     p:{dep:0, down:30, downN:1, downIn:0, n:36, every:1, keys:0, after:0}},
    {id:'land2', n:'30% + 70% за 36 месяцев (уточнить)', t:'Участки Dörtyol и Bafra: план в прайсе не указан, ориентир как у Düzova. Подтвердите у застройщика перед сделкой',
     p:{dep:0, down:30, downN:1, downIn:0, n:36, every:1, keys:0, after:0}},
    {id:'cash', n:'100% оплата', t:'Полная оплата при подписании договора',
     p:{dep:0, down:100, downIn:0, n:0, every:1, keys:0, after:0}},
    {id:'own', n:'Своя рассрочка', t:'Любой первый взнос, срок и периодичность — после согласования с застройщиком',
     p:{dep:5000, down:50, downIn:1, n:18, every:1, keys:0, after:0}}
  ],

  /* Costs on top of the price (Northern Cyprus purchase costs; amounts are estimates to confirm with the lawyer). */
  extras: [
    {id:'vat', n:'НДС (VAT)', pct:5, when:'до передачи ключей'},
    {id:'stamp', n:'Гербовый сбор (stamp duty)', pct:0.5, when:'в течение 21 дня после подписания договора'},
    {id:'title', n:'Переоформление титула (title deed)', pct:4, pct2:5.5, until:'05.01.2027', when:'при переоформлении титула, по ставке на эту дату'},
    {id:'lawyer', n:'Юрист', gbp:2000, when:'до подписания договора'}
  ],

  projects: [
  {
    id:'c2', name:'Çanakkale 2', sub:'Квартиры у City Mall', place:'Чанаккале, Фамагуста', short:'Çanakkale 2',
    status:'Сдача: ноябрь 2027', keys:'2027-11', priceDate:'14.10.2026', plans:['ck', 'cm', 'cash', 'own'],
    hero:'c2-hero', logo:'',
    lead:'Пятиэтажный дом в Фамагусте в двух минутах пешком от City Mall: квартиры 2+1 и 3+1 от 67 до 111 м² и пентхаус 3+1 222 м² с террасами на крыше. Вход от £84 800.',
    about:[
      'Çanakkale 2 — новый дом Destebaşı в районе Чанаккале (Фамагуста), рядом с торговым центром City Mall и в пяти минутах от международного университета.',
      'В доме 12 квартир: 2+1 площадью 67 и 89 м² с балконом, 3+1 111 м² с балконом 12,5 м² и пентхаус 3+1 222 м² с террасами 40,5 и 16,8 м². Лифт, парковка, энергоэффективные материалы, двойное остекление, встроенные кухни.',
      'Сдача — ноябрь 2027. Оплата: бронь £5 000, 25% при подписании, 75% при ключах или помесячно до ключей.'
    ],
    facts:[['12','квартир'],['2 мин','пешком до City Mall'],['Ноябрь 2027','сдача'],['от £84 800','квартира 2+1']],
    amen:['Лифт','Парковка','Энергоэффективные материалы','Двойное остекление','Встроенные кухни','Магазины, кафе и рестораны рядом'],
    inv:[['Аренда студентам','международный университет в 5 минутах'],['Вход от £84 800','2+1 в новом доме'],['Рассрочка до ключей','25% сейчас, 75% помесячно до ноября 2027'],['Пляжи рядом','7 минут на машине до песчаных пляжей']],
    gallery:['c2-hero','c2-ext2','c2-street','c2-terrace','c2-alt','c2-aerial','c2-poster'],
    masterplan:'c2-location', mapNote:'Расположение Çanakkale 2 в Фамагусте.',
    folder:'https://drive.google.com/drive/folders/1-f0NvDGXZdk73G3Tv77XvIyWVg7YQ_M3',
    docs:[['Презентация RU','https://drive.google.com/file/d/1-N-soKu2arqwtu7qkcbQ9KKRL2FV_Sqj/view'],['Presentation EN','https://drive.google.com/file/d/15QdIRWlytsQHe9sJ27OgdzOMYcFAaKed/view'],['Sunum TR','https://drive.google.com/file/d/1KZtgzQQz4Ero0V5L4xcxYrYKw4EUwSOh/view'],['Прайс-лист 2026 (PDF)','https://drive.google.com/file/d/1Js_J7ta1w-NSwUv1qRnbhm7Lw5VvST2Y/view']],
    types:[
      {id:'21a', name:'Квартира 2+1 (тип 1)', cat:'2+1, 67 м²', blocks:'Кв. 1, 3, 4, 6, 7, 9',
       desc:'Квартира 2+1 67 м² с балконом 3 м² на 1–3 этаже.', feat:['67 м²','Две спальни','Балкон 3 м²','Лифт'],
       ext:['c2-hero','c2-street','c2-ext2'], int:['c1-salon','c1-ph-salon'], plans:[['c2-plan-21t1','2+1 тип 1, план']]},
      {id:'21b', name:'Квартира 2+1 (тип 2)', cat:'2+1, 89 м²', blocks:'Кв. 2, 5, 8',
       desc:'Просторная квартира 2+1 89 м² с балконом 5 м² на 1–3 этаже.', feat:['89 м²','Две спальни','Балкон 5 м²','Лифт'],
       ext:['c2-terrace','c2-alt','c2-hero'], int:['c1-salon','c1-ph-salon'], plans:[['c2-plan-21t2','2+1 тип 2, план']]},
      {id:'31', name:'Квартира 3+1', cat:'3+1, 111 м²', blocks:'Кв. 10, 11',
       desc:'Квартира 3+1 111 м² на 4 этаже с балконом 12,5 м².', feat:['111 м²','Три спальни','Балкон 12,5 м²'],
       ext:['c2-aerial','c2-ext2','c2-street'], int:['c1-salon','c1-ph-salon'], plans:[['c2-plan-31','3+1, план']]},
      {id:'p31', name:'Пентхаус 3+1', cat:'Пентхаус на 5 этаже', blocks:'Кв. 12',
       desc:'Пентхаус 3+1 222 м² на пятом этаже с террасами 40,5 и 16,8 м².', feat:['222 м²','Три спальни','Террасы 40,5 + 16,8 м²','Верхний этаж'],
       ext:['c2-terrace','c2-aerial','c2-hero'], int:['c1-ph-salon','c1-salon'], plans:[['c2-plan-ph','Пентхаус, план']]}
    ],
    units:__C2__
  },
  {
    id:'c1', name:'Çanakkale', sub:'Резиденция у China Bazar', place:'Чанаккале, Фамагуста', short:'Çanakkale',
    status:'Сдача: 24 месяца по прайсу', keys:'2028-12', priceDate:'14.10.2026', plans:['ck', 'cm', 'cash', 'own'],
    hero:'c1-hero', logo:'',
    lead:'Дом из 12 квартир в Фамагусте рядом с China Bazar: 2+1 и 3+1 с премиальной отделкой и пентхаусы с террасами на крыше. Вход от £79 550.',
    about:[
      'Çanakkale — жилой дом Destebaşı в районе Чанаккале (Фамагуста), рядом с China Bazar, школами, магазинами и клиниками.',
      'В доме 12 квартир: 2+1 63 м², 3+1 83 м², пентхаусы 2+1 83 м² с террасой на крыше 22 м² и пентхаус 3+1 132 м² с террасой на крыше 32 м².',
      'Сдача — через 24 месяца по прайс-листу. Оплата: бронь £5 000, 25% при подписании, 75% при ключах или помесячно до ключей.'
    ],
    facts:[['12','квартир'],['от £79 550','квартира 2+1'],['Пентхаусы','с террасой на крыше'],['24 месяца','срок сдачи']],
    amen:['Премиальная отделка','Террасы на крыше у пентхаусов','Школы, магазины и клиники рядом','Парковка'],
    inv:[['Низкий порог входа','2+1 от £79 550'],['Городская локация','рядом школы и China Bazar'],['Пентхаус с крышей','терраса до 32 м²']],
    gallery:['c1-hero','c1-night','c1-alt','c1-poster'],
    masterplan:'c1-map', mapNote:'Расположение Çanakkale в Фамагусте.',
    folder:'https://drive.google.com/drive/folders/1s74hrfKRBDMnJy9URGOkD6ay9Eb69cYi',
    docs:[['Презентация RU','https://drive.google.com/file/d/1Xp_D8rtFEGFu5aGTLBSwlGNA5RaTaIk3/view'],['Presentation EN','https://drive.google.com/file/d/1UnZLuoNLUUCyxaRWZF0s0O4JnaKlVNIT/view'],['Sunum TR','https://drive.google.com/file/d/1w31fO1-i57EKe1ISMNjlV1IBJorACR6h/view'],['Прайс-лист 2026 (PDF)','https://drive.google.com/file/d/1vjt29RO1-d9Kwsljkft12kI4SK9h2KaK/view']],
    types:[
      {id:'21', name:'Квартира 2+1', cat:'2+1, 63 м²', blocks:'Кв. 1, 3, 4, 6, 7, 9',
       desc:'Квартира 2+1 63 м² на 1–3 этаже.', feat:['63 м²','Две спальни','Премиальная отделка'],
       ext:['c1-hero','c1-alt','c1-night'], int:['c1-salon'], plans:[['c1-plan-21','2+1, план']]},
      {id:'31', name:'Квартира 3+1', cat:'3+1, 83 м²', blocks:'Кв. 2, 5, 8',
       desc:'Квартира 3+1 83 м² на 1–3 этаже.', feat:['83 м²','Три спальни','Премиальная отделка'],
       ext:['c1-alt','c1-hero','c1-night'], int:['c1-salon'], plans:[['c1-plan-31','3+1, план']]},
      {id:'p21', name:'Пентхаус 2+1', cat:'Пентхаус на 4 этаже', blocks:'Кв. 10, 11',
       desc:'Пентхаус 2+1 83 м² с террасой на крыше 22 м².', feat:['83 м²','Две спальни','Терраса на крыше 22 м²'],
       ext:['c1-night','c1-hero'], int:['c1-ph-salon','c1-salon'], plans:[['c1-plan-ph21','Пентхаус 2+1, план']]},
      {id:'p31', name:'Пентхаус 3+1', cat:'Пентхаус на 5 этаже', blocks:'Кв. 12',
       desc:'Пентхаус 3+1 132 м² на верхнем этаже с террасой на крыше 32 м².', feat:['132 м²','Три спальни','Терраса на крыше 32 м²'],
       ext:['c1-poster','c1-night'], int:['c1-ph-salon','c1-salon'], plans:[['c1-plan-ph31','Пентхаус 3+1, план']]}
    ],
    units:__C1__
  },
  {
    id:'vel', name:'The Velaris', sub:'Виллы и резиденции у моря', place:'Богаз, Искеле', short:'The Velaris',
    status:'Готов к передаче ключей', keys:'', priceDate:'14.10.2026', plans:['vel', 'cash', 'own'],
    hero:'vel-front', logo:'', resale:true,
    lead:'Комплекс в Богазе в 700 м от моря: виллы 3+1 210 м² с террасой на крыше 85 м², квартиры 2+1 с садом и пентхаусы 1+1 с террасой на крыше. Ресторан, бассейны, сауна, спортзал.',
    about:[
      'The Velaris — комплекс Destebaşı в Богазе (Искеле), в 700 м от моря, рядом яхтенная марина, пляжи и школы.',
      'Виллы 3+1: 210 м², терраса 35 м², терраса на крыше 85 м², участки 400–420 м², по желанию свой бассейн и зона барбекю. В блоках A и B — квартиры 2+1 80 м² с садом 15 м² на первом и втором этаже и пентхаусы 1+1 65 м² с террасой 17 м² и террасой на крыше 65 м².',
      'На территории ресторан, бар, бассейны, сауна, спортзал, салон красоты и детская площадка. Тёплый пол, гранитные столешницы. План оплаты: 35% при подписании, 45% до ключей, 20% за 12 месяцев после ключей.'
    ],
    facts:[['65','юнитов'],['700 м','до моря'],['от £143 500','пентхаус 1+1'],['от £462 000','вилла 3+1']],
    amen:['Ресторан и бар','Бассейны','Сауна','Спортзал','Салон красоты','Детская площадка','Тёплый пол','Гранитные столешницы','Свой бассейн и барбекю у вилл (по желанию)','Рядом марина и пляжи'],
    inv:[['Курорт под аренду','ресторан, бассейны и спа на территории'],['Террасы на крыше','до 85 м² у вилл и 65 м² у пентхаусов'],['Рассрочка после ключей','20% за 12 месяцев'],['Марина рядом','Богаз — курортный район Искеле']],
    gallery:['vel-front','vel-street','vel-roof','vel-hero','vel-night','vel-night2','vel-site'],
    masterplan:'vel-site', mapNote:'Генплан The Velaris.',
    folder:'https://drive.google.com/drive/folders/1sZVy32ZAq70Om_fPqh_CiiAS0gKLdsrJ',
    docs:[['Планировка виллы RU','https://drive.google.com/file/d/1IfGh9laNwgZWPlJCxsOy1Cn17wIXn8WL/view'],['Villa layout EN','https://drive.google.com/file/d/1_JA07tPB2xG0vIDPOUYgEfSSK_q6F2QI/view'],['Villa planı TR','https://drive.google.com/file/d/1dxprm606jI-L_6wVelpoDnlC4bcNkEk7/view'],['Описание вилл','https://drive.google.com/file/d/1cr9aVjevYHYn6ws2um9eY6QamT09XSde/view'],['Видео интерьеров','https://drive.google.com/file/d/1py7ry3tEfq5TMaMPjJDp_vixTdD6KuOM/view']],
    types:[
      {id:'v31', name:'Вилла 3+1', cat:'Отдельные виллы на участке', blocks:'Виллы 1–13',
       desc:'Вилла 3+1: 210 м², три ванные, терраса 35 м² и терраса на крыше 85 м², участок 400–420 м². По желанию свой бассейн и зона барбекю.',
       feat:['210 м²','Терраса на крыше 85 м²','Участок до 420 м²','Свой бассейн по желанию'],
       ext:['vel-front','vel-roof','vel-hero','vel-night'], int:['vel-salon','vel-kitchen','vel-bed'], plans:[['vel-villa-plan','Вилла 3+1, план']]},
      {id:'a21', name:'Квартира 2+1 с садом', cat:'2+1 на 1–2 этаже', blocks:'Блоки A1–A6, B1–B7',
       desc:'Квартира 2+1 80 м² с террасой 6 м² и садом 15 м², вид на бассейн или зелёную зону.',
       feat:['80 м²','Две спальни','Сад 15 м²','Вид на бассейн или сад'],
       ext:['vel-street','vel-night2','vel-hero'], int:['vel-salon','vel-kitchen','vel-bed'], plans:[['vel-site','Генплан']]},
      {id:'p11', name:'Пентхаус 1+1', cat:'1+1 на 3–4 этаже с крышей', blocks:'Блоки A1–A6, B1–B7',
       desc:'Пентхаус 1+1 65 м² с террасой 17 м² и своей террасой на крыше 65 м².',
       feat:['65 м²','Терраса 17 м²','Терраса на крыше 65 м²'],
       ext:['vel-roof','vel-night','vel-street'], int:['vel-salon','vel-bed'], plans:[['vel-site','Генплан']]}
    ],
    units:__VEL__
  },
  {
    id:'duz', name:'Düzova', sub:'Земельные участки', place:'Дюзова, Лефкоша', short:'Düzova',
    status:'Участки с титулом', keys:'', priceDate:'14.10.2026', plans:['land', 'cash', 'own'],
    hero:'duz-alt', logo:'',
    lead:'Участки под застройку от 525 м² у трассы Лефкоша — Фамагуста, в 8 км от аэропорта Эрджан. Рассрочка 30% + 70% за 36 месяцев.',
    about:[
      'Düzova — участки Destebaşı у трассы Лефкоша — Газимагуса: 38 участков от 525 до 819 м², около 8 км до аэропорта Эрджан и 17 км до Никосии.',
      'Цена участка — от £55 141. План оплаты: 30% при подписании и 70% равными платежами 36 месяцев.'
    ],
    facts:[['38','участков'],['от 525 м²','площадь'],['от £55 141','участок'],['30% + 36 мес.','рассрочка']],
    amen:['У главной трассы','8 км до аэропорта Эрджан','17 км до Никосии'],
    inv:[['Земля под дом','строительство в своём темпе'],['Рассрочка 36 месяцев','30% сейчас, 70% помесячно']],
    gallery:['duz-alt','duz-plan'],
    masterplan:'duz-plan', mapNote:'План участков Düzova.',
    folder:'https://drive.google.com/drive/folders/1GxzCEqZJKprhcbY3vSbQ4qqhMnflqmZh',
    docs:[['Прайс-лист (PDF)','https://drive.google.com/file/d/1X1BcNzjccjWdqv_RGXfPSlfnYn0f-Icl/view'],['Видео-ролик','https://drive.google.com/file/d/1tdgkMC-rMtr08N3hgvy433PDxhSbhsrD/view']],
    types:[
      {id:'pl', name:'Земельный участок', cat:'Участки от 525 м²', blocks:'Участки 1–38',
       desc:'Участок под частный дом от 525 до 819 м² у трассы Лефкоша — Фамагуста.', feat:['525–819 м²','У главной трассы','Рассрочка 36 месяцев'],
       ext:['duz-alt','duz-plan'], int:[], plans:[['duz-plan','План участков']]}
    ],
    units:__DUZ__
  },
  {
    id:'dor', name:'Dörtyol', sub:'Земельные участки', place:'Дёртйол, Фамагуста', short:'Dörtyol',
    status:'Участки с титулом', keys:'', priceDate:'14.10.2026', plans:['land2', 'cash', 'own'],
    hero:'dor-plan', logo:'',
    lead:'91 участок от 525 м² в Дёртйоле, в 18 км от Фамагусты. Вход от £44 750. Второй этап скоро в продаже.',
    about:[
      'Dörtyol — участки Destebaşı в деревне Дёртйол: 91 участок от 525 до 732 м², около 18 км до Фамагусты и 23 км до аэропорта Эрджан.',
      'Сейчас в продаже первый этап от £44 750, второй этап скоро. План оплаты в прайсе не указан — условия уточняйте у застройщика.'
    ],
    facts:[['91','участок'],['от 525 м²','площадь'],['от £44 750','участок'],['2-й этап','скоро в продаже']],
    amen:['18 км до Фамагусты','23 км до аэропорта Эрджан','Тихая деревня'],
    inv:[['Самый низкий вход','участки от £44 750'],['Второй этап','цены могут вырасти после старта']],
    gallery:['dor-plan'],
    masterplan:'dor-plan', mapNote:'План участков Dörtyol.',
    folder:'https://drive.google.com/drive/folders/1haw1zyqx4D5a0XcfpHZUQNQfB_K_hcAU',
    types:[
      {id:'pl', name:'Земельный участок', cat:'Участки от 525 м²', blocks:'Участки 1–91',
       desc:'Участок под частный дом от 525 до 732 м².', feat:['525–732 м²','Тихая деревня','18 км до Фамагусты'],
       ext:['dor-plan'], int:[], plans:[['dor-plan','План участков']]}
    ],
    units:__DOR__
  },
  {
    id:'baf', name:'Bafra', sub:'Участки в туристической зоне', place:'Бафра, Искеле', short:'Bafra',
    status:'Участки с титулом', keys:'', priceDate:'14.10.2026', plans:['land2', 'cash', 'own'],
    hero:'baf-plan', logo:'',
    lead:'25 участков от 615 м² в туристической зоне Бафра, в 11 км от Лонг-Бич. Вход от £95 100.',
    about:[
      'Bafra — участки Destebaşı в туристической зоне Бафра (Искеле): 25 участков от 615 до 2 875 м², около 11 км до Лонг-Бич и 17 км до Искеле.',
      'Цена — от £95 100. План оплаты в прайсе не указан — условия уточняйте у застройщика.'
    ],
    facts:[['25','участков'],['от 615 м²','площадь'],['от £95 100','участок'],['Бафра','туристическая зона']],
    amen:['Туристическая зона Бафра','11 км до Лонг-Бич','Отели и пляжи рядом'],
    inv:[['Курортная зона','спрос на виллы под аренду'],['Большие участки','до 1 197 м²']],
    gallery:['baf-plan'],
    masterplan:'baf-plan', mapNote:'План участков Bafra.',
    folder:'https://drive.google.com/drive/folders/1haw1zyqx4D5a0XcfpHZUQNQfB_K_hcAU',
    types:[
      {id:'pl', name:'Земельный участок', cat:'Участки от 615 м²', blocks:'Участки 1–25',
       desc:'Участок от 615 до 1 197 м² в туристической зоне Бафра.', feat:['615–1 197 м²','Туристическая зона','11 км до Лонг-Бич'],
       ext:['baf-plan'], int:[], plans:[['baf-plan','План участков']]}
    ],
    units:__BAF__
  }
  ]
};
