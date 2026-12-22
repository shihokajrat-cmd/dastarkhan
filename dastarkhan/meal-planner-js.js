(() => {
  const L = (kz, ru, en) => DK.tr({ kz, ru, en });
  const app = document.getElementById('app');
  const dishes = DK.loadDishes().dishes;
  const SLOTS = ['breakfast', 'lunch', 'dinner', 'snack'];
  const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  let week = 0, people = 4, message = '';

  const days = () => {
    const start = new Date();
    start.setHours(12, 0, 0, 0);
    start.setDate(start.getDate() - (start.getDay() + 6) % 7 + week * 7);
    return Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + i); return d; });
  };

  function render() {
    const plan = DK.mealplan.all();
    const names = { breakfast: L('Таңғы ас', 'Завтрак', 'Breakfast'), lunch: L('Түскі ас', 'Обед', 'Lunch'),
      dinner: L('Кешкі ас', 'Ужин', 'Dinner'), snack: L('Жеңіл ас', 'Перекус', 'Snack') };
    const locale = { kz: 'kk-KZ', ru: 'ru-RU', en: 'en-GB' }[DK.getLang()];
    const options = dishes.map(d => `<option value="${d.id}">${DK.esc(DK.tr(d.name))}</option>`).join('');
    app.innerHTML = `
      <div class="bar">
        <button class="chip" data-week="-1">← ${L('Алдыңғы апта', 'Прошлая неделя', 'Previous week')}</button>
        <button class="chip" data-week="1">${L('Келесі апта', 'Следующая неделя', 'Next week')} →</button>
        <label>${L('Адам саны', 'Человек', 'People')} <input id="people" type="number" min="1" value="${people}" style="width:70px"></label>
        <button class="btn btn-primary" id="shop">${L('Аптаны сатып алуға қосу', 'Неделю в список покупок', 'Add week to shopping list')}</button>
        <span>${message}</span>
      </div>
      <div class="week">${days().map(date => {
        const key = iso(date);
        return `<section class="day ${key === iso(new Date()) ? 'today' : ''}">
          <h3>${date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'short' })}</h3>
          ${SLOTS.map(slot => `<div class="slot"><strong>${names[slot]}</strong>
            ${(plan[key]?.[slot] || []).map((m, i) => `<div class="meal">
              <span>${DK.esc(DK.tr(dishes.find(d => d.id === m.id)?.name))} (${m.servings})</span>
              <button data-remove="${key}|${slot}|${i}" aria-label="Remove">✕</button></div>`).join('')}
            <select data-add="${key}|${slot}"><option value="">+ ${L('Тағам қосу', 'Добавить блюдо', 'Add dish')}</option>${options}</select>
          </div>`).join('')}
        </section>`;
      }).join('')}</div>`;
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = DK.t(el.dataset.i18n));
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === DK.getLang()));
  }

  app.addEventListener('change', e => {
    if (e.target.id === 'people') people = Math.max(1, parseInt(e.target.value, 10) || 1);
    const add = e.target.dataset.add;
    if (add && e.target.value) {
      const [date, slot] = add.split('|');
      DK.mealplan.add(date, slot, e.target.value, people);
      message = '';
      render();
    }
  });
  app.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.week) { week += +b.dataset.week; message = ''; }
    if (b.dataset.remove) {
      const [date, slot, i] = b.dataset.remove.split('|');
      const plan = DK.mealplan.all();
      plan[date][slot].splice(+i, 1);
      DK.store.set('mealplan', plan);
    }
    if (b.id === 'shop') {
      const plan = DK.mealplan.all();
      let count = 0;
      days().forEach(date => SLOTS.forEach(slot => (plan[iso(date)]?.[slot] || []).forEach(m => {
        const d = dishes.find(x => x.id === m.id);
        if (d) { DK.shopping.addIngredients(d.ingredients, m.servings / d.servings, d.id); count++; }
      })));
      message = count ? '✓ ' + L('Қосылды', 'Добавлено', 'Added') : L('Бұл апта бос', 'Неделя пуста', 'This week is empty');
    }
    render();
  });
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => DK.setLang(b.dataset.lang));
  window.addEventListener('dk:langchange', render);
  render();
})();
