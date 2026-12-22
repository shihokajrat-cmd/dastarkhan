/* Holidays page. Needs dishes.js and core.js loaded first. Works from file://. */
(() => {
  const L = (kz, ru, en) => ({ kz, ru, en });

  /* 2027 Ait dates: Spiritual Administration of Muslims of Kazakhstan calendar.
     They may move by one day with the moon sighting. Add later years to `dates`. */
  const HOLIDAYS = [
    { id: 'nauryz', name: L('Наурыз', 'Наурыз', 'Nauryz'), yearly: '03-21', dates: [],
      about: L('Көктемгі жаңару мерекесі, 21–23 наурыз.', 'Праздник весеннего обновления, 21–23 марта.', 'The spring new year, 21–23 March.'),
      customs: [L('Көрісу және төс қағыстыру', 'Поздравления и объятия', 'Greeting neighbours and relatives'),
                L('Наурыз көже тарату', 'Угощение наурыз коже', 'Sharing Nauryz kozhe')],
      menu: ['nauryz-kozhe', 'beshbarmak', 'baursak', 'zhent'] },
    { id: 'oraza-ait', name: L('Ораза айт', 'Ораза айт', 'Oraza Ait'), dates: ['2027-03-09'],
      about: L('Рамазан оразасының аяқталу мерекесі.', 'Праздник окончания поста в Рамазан.', 'Marks the end of the Ramadan fast.'),
      customs: [L('Айт намазы', 'Праздничный намаз', 'Morning Ait prayer'),
                L('Үлкендерге сәлем беру', 'Визиты к старшим', 'Visiting elders')],
      menu: ['baursak', 'shelpek', 'beshbarmak', 'sorpa'] },
    { id: 'qurban-ait', name: L('Құрбан айт', 'Курбан айт', 'Qurban Ait'), dates: ['2027-05-16'],
      about: L('Құрбандық мерекесі, үш күн тойланады.', 'Праздник жертвоприношения, длится три дня.', 'The Feast of Sacrifice, celebrated over three days.'),
      customs: [L('Айт намазы', 'Праздничный намаз', 'Morning Ait prayer'),
                L('Етті мұқтаждарға үлестіру', 'Раздача мяса нуждающимся', 'Sharing meat with people in need')],
      menu: ['kuyrdak', 'beshbarmak', 'sorpa', 'baursak'] },
    { id: 'wedding', name: L('Той', 'Свадьба (той)', 'Wedding toi'), dates: [],
      about: L('Үлкен дастарқан жайылатын қуаныш.', 'Большое торжество с богатым дастарханом.', 'A large celebration with a generous table.'),
      customs: [L('Шашу шашу', 'Шашу: осыпание сладостями', 'Shashu: showering guests with sweets'),
                L('Сыйлы қонаққа табақ тарту', 'Подача табака почётным гостям', 'Serving platters to honoured guests')],
      menu: ['kazy', 'beshbarmak', 'baursak', 'kumys', 'zhent'] },
    { id: 'family', name: L('Отбасылық дастарқан', 'Семейный стол', 'Family gathering'), dates: [],
      about: L('Қонақ күту және туыстармен бас қосу.', 'Приём гостей и встречи с родными.', 'Hosting guests and relatives at home.'),
      customs: [L('Алдымен шай ұсыну', 'Сначала предложить чай', 'Offer tea first'),
                L('Үлкенге төрден орын беру', 'Старшим почётное место', 'Seat elders in the place of honour')],
      menu: ['kuyrdak', 'sorpa', 'baursak', 'kurt'] }
  ];

  const TEXT = {
    next: L('Келесі мереке', 'Следующий праздник', 'Next holiday'),
    days: L('күн қалды', 'дней осталось', 'days to go'),
    today: L('Бүгін мереке!', 'Праздник сегодня!', 'It’s today!'),
    tbc: L('Күні әлі белгісіз', 'Дата пока не указана', 'Date not set yet'),
    moon: L('Күні бір күнге жылжуы мүмкін', 'Дата может сдвинуться на день', 'Date may shift by one day'),
    guests: L('Қонақ саны', 'Гостей', 'Guests'),
    date: L('Дастарқан күні', 'Дата застолья', 'Meal date'),
    shop: L('Мәзірді сатып алуға қосу', 'Меню в список покупок', 'Add menu to shopping list'),
    plan: L('Мәзірді жоспарға қосу', 'Меню в план питания', 'Add menu to meal plan'),
    shopped: L('Сатып алу тізіміне қосылды', 'Добавлено в список покупок', 'Added to shopping list'),
    planned: L('Жоспарға қосылды', 'Добавлено в план', 'Added to meal plan'),
    recipe: L('Рецепт', 'Рецепт', 'View recipe')
  };
  const tx = k => DK.tr(TEXT[k]);
  const $ = id => document.getElementById(id);
  const dishes = DK.loadDishes().dishes;
  const dish = id => dishes.find(d => d.id === id);

  const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map(n => String(n).padStart(2, '0')).join('-');
  const todayIso = iso(new Date());
  const nextDate = h => {
    if (!h.yearly) return h.dates.find(x => x >= todayIso) || null;
    const year = new Date().getFullYear();
    const d = `${year}-${h.yearly}`;
    /* Nauryz lasts until 23 March */
    return todayIso <= `${year}-03-23` ? d : `${year + 1}-${h.yearly}`;
  };
  const pretty = s => s.split('-').reverse().join('.');

  const upcoming = () => HOLIDAYS.filter(nextDate)
    .sort((a, b) => nextDate(a).localeCompare(nextDate(b)));
  let current = (upcoming()[0] || HOLIDAYS[0]).id;
  let guests = 8;

  function render() {
    const up = upcoming()[0];
    if (up) {
      const days = Math.round((Date.parse(nextDate(up)) - Date.parse(todayIso)) / 864e5);
      $('nextHoliday').innerHTML = `
        <p>${tx('next')}</p><h1>${DK.tr(up.name)}</h1>
        <div class="countdown">${days > 0 ? days : '★'}</div>
        <p>${days > 0 ? tx('days') : tx('today')}, ${pretty(nextDate(up))}</p>`;
    } else {
      $('nextHoliday').innerHTML = `<h1>${DK.t('navHolidays')}</h1>`;
    }

    $('tabs').innerHTML = HOLIDAYS.map(h =>
      `<button class="chip ${h.id === current ? 'active' : ''}" data-id="${h.id}">${DK.tr(h.name)}</button>`).join('');

    const h = HOLIDAYS.find(x => x.id === current);
    const date = nextDate(h);
    const isAit = h.id.endsWith('ait');
    const when = date ? pretty(date) + (isAit ? `. ${tx('moon')}.` : '') : (isAit ? tx('tbc') : '');

    $('holiday').innerHTML = `
      <div class="holiday-head">
        <h2>${DK.tr(h.name)}</h2>
        <p class="when">${when}</p>
        <p>${DK.tr(h.about)}</p>
        <ul>${h.customs.map(c => `<li>${DK.tr(c)}</li>`).join('')}</ul>
      </div>
      <div class="planner">
        <label>${tx('guests')}<input id="guests" type="number" min="1" max="500" value="${guests}"></label>
        <label>${tx('date')}<input id="date" type="date" value="${date || todayIso}"></label>
        <button class="btn btn-primary" data-act="shop">${tx('shop')}</button>
        <button class="btn btn-ghost" data-act="plan">${tx('plan')}</button>
        <output id="status"></output>
      </div>
      <div class="grid">${h.menu.map(dish).filter(Boolean).map(d => `
        <article class="card" data-dish="${d.id}">
          <div class="card-media"><img src="${d.img}" alt="" onerror="this.style.display='none'"></div>
          <div class="card-body">
            <h3>${DK.esc(DK.tr(d.name))}</h3>
            <p>${DK.esc(DK.tr(d.desc))}</p>
            <button class="btn btn-ghost">${tx('recipe')}</button>
          </div>
        </article>`).join('')}</div>`;
  }

  function openDish(d) {
    const k = guests / d.servings;
    const qty = q => isNaN(parseFloat(q)) ? q : +(parseFloat(q) * k).toFixed(2);
    $('modalBody').innerHTML = `
      <h2>${DK.esc(DK.tr(d.name))}</h2>
      <div class="sub">${tx('guests')}: ${guests}</div>
      <h4>${DK.t('ingredients')}</h4>
      <ul>${d.ingredients.map(i => `<li>${DK.esc(i.n)}: ${qty(i.q)} ${i.u}</li>`).join('')}</ul>
      <h4>${DK.t('steps')}</h4>
      <ol>${d.steps.map(s => `<li>${DK.esc(s)}</li>`).join('')}</ol>`;
    $('modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  const closeModal = () => {
    $('modal').classList.remove('open');
    document.body.style.overflow = '';
  };

  $('tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-id]');
    if (b) { current = b.dataset.id; render(); }
  });
  $('holiday').addEventListener('input', e => {
    if (e.target.id === 'guests') guests = Math.max(1, parseInt(e.target.value, 10) || 1);
  });
  $('holiday').addEventListener('click', e => {
    const card = e.target.closest('[data-dish]');
    if (card) return openDish(dish(card.dataset.dish));
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    const menu = HOLIDAYS.find(x => x.id === current).menu.map(dish).filter(Boolean);
    const date = $('date').value || todayIso;
    menu.forEach(d => act === 'shop'
      ? DK.shopping.addIngredients(d.ingredients, guests / d.servings, d.id)
      : DK.mealplan.add(date, 'dinner', d.id, guests));
    $('status').textContent = '✓ ' + tx(act === 'shop' ? 'shopped' : 'planned');
  });
  $('modal').addEventListener('click', e => {
    if (e.target === $('modal') || e.target.closest('.modal-close')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = DK.t(el.dataset.i18n));
    document.querySelectorAll('.lang-switch button').forEach(b =>
      b.classList.toggle('active', b.dataset.lang === DK.getLang()));
    render();
  }
  document.querySelectorAll('.lang-switch button').forEach(b =>
    b.onclick = () => DK.setLang(b.dataset.lang));
  window.addEventListener('dk:langchange', applyLang);
  applyLang();
})();
