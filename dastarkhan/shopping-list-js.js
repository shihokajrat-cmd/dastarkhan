(() => {
  const L = (kz, ru, en) => DK.tr({ kz, ru, en });
  const app = document.getElementById('app');
  const keyOf = i => `${i.name}|${i.unit}`;
  const save = items => { DK.store.set('shopping', { items }); render(); };

  function render() {
    const GROUPS = { meat: L('Ет', 'Мясо', 'Meat'), vegetables: L('Көкөністер', 'Овощи', 'Vegetables'),
      grains: L('Дәнді дақылдар', 'Крупы и мука', 'Grains and flour'), dairy: L('Сүт және жұмыртқа', 'Молочное и яйца', 'Dairy and eggs'),
      spices: L('Дәмдеуіштер', 'Специи', 'Spices'), other: L('Басқа', 'Прочее', 'Other') };
    const merged = {};
    DK.shopping.all().items.forEach(i => {
      const m = merged[keyOf(i)] ||= { ...i, qty: null, done: true };
      if (i.qty !== null) m.qty = +((m.qty || 0) + i.qty).toFixed(2);
      m.done = m.done && i.done;
    });
    const list = Object.values(merged);
    app.innerHTML = `
      <div class="bar">
        <input id="new" placeholder="${L('Өнім қосу', 'Добавить продукт', 'Add an item')}">
        <button class="btn btn-primary" data-act="add">${L('Қосу', 'Добавить', 'Add')}</button>
        <button class="btn btn-ghost" data-act="bought">${L('Алынғанды өшіру', 'Убрать купленное', 'Remove bought')}</button>
        <button class="btn btn-ghost" data-act="clear">${L('Тазарту', 'Очистить', 'Clear list')}</button>
        <button class="btn btn-ghost" data-act="print">${L('Басып шығару', 'Печать', 'Print')}</button>
      </div>
      ${list.length ? Object.entries(GROUPS).map(([g, title]) => {
        const rows = list.filter(i => (GROUPS[i.group] ? i.group : 'other') === g);
        return rows.length ? `<h3>${title}</h3>` + rows.map(i => `
          <div class="item ${i.done ? 'done' : ''}" data-key="${DK.esc(keyOf(i))}">
            <label><input type="checkbox" ${i.done ? 'checked' : ''}>
              <span>${DK.esc(i.name)}${i.qty !== null ? `: ${i.qty} ${DK.esc(i.unit)}` : ''}</span></label>
            <button data-act="remove" aria-label="Remove">✕</button>
          </div>`).join('') : '';
      }).join('') : `<p class="empty">${L('Тізім бос. Тағамнан өнімдерді қосыңыз.', 'Список пуст. Добавьте продукты из блюда.', 'Your list is empty. Add ingredients from a dish or type an item.')}</p>`}`;
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = DK.t(el.dataset.i18n));
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === DK.getLang()));
  }

  function addItem() {
    const name = document.getElementById('new').value.trim();
    if (name) save([...DK.shopping.all().items, { name, qty: null, unit: '', group: 'other', done: false }]);
  }
  app.addEventListener('keydown', e => { if (e.target.id === 'new' && e.key === 'Enter') addItem(); });
  app.addEventListener('change', e => {
    const row = e.target.closest('.item');
    if (row) save(DK.shopping.all().items.map(i => keyOf(i) === row.dataset.key ? { ...i, done: e.target.checked } : i));
  });
  app.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    const items = DK.shopping.all().items;
    if (act === 'add') addItem();
    if (act === 'remove') { const key = e.target.closest('.item').dataset.key; save(items.filter(i => keyOf(i) !== key)); }
    if (act === 'bought') save(items.filter(i => !i.done));
    if (act === 'clear' && confirm(L('Тізімді тазарту керек пе?', 'Очистить список?', 'Clear the whole list?'))) save([]);
    if (act === 'print') print();
  });
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => DK.setLang(b.dataset.lang));
  window.addEventListener('dk:langchange', render);
  render();
})();
