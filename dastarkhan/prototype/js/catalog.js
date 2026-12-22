(() => {
  const state = { dishes: [], query: '', cat: 'all', sort: 'name', favOnly: false };

  const grid       = document.getElementById('dishGrid');
  const searchEl   = document.getElementById('search');
  const sortEl     = document.getElementById('sort');
  const favToggle  = document.getElementById('favToggle');
  const chips      = document.getElementById('chips');
  const modal      = document.getElementById('modal');
  const modalBody  = document.getElementById('modalBody');

  function applyFilters() {
    const q = state.query.trim().toLowerCase();
    let list = state.dishes.filter(d => {
      const inCat = state.cat === 'all' || d.cat === state.cat;
      const inFav = !state.favOnly || DK.favorites.has(d.id);
      const haystack = [d.name.en, d.name.ru, d.name.kz, d.desc.en, d.desc.ru, d.desc.kz]
        .join(' ').toLowerCase();
      return inCat && inFav && (!q || haystack.includes(q));
    });
    const cmp = {
      name: (a, b) => DK.tr(a.name).localeCompare(DK.tr(b.name)),
      time: (a, b) => a.time - b.time,
      diff: (a, b) => ['easy','medium','hard'].indexOf(a.difficulty)
                   - ['easy','medium','hard'].indexOf(b.difficulty)
    }[state.sort];
    return list.sort(cmp);
  }

  function render() {
    const list = applyFilters();
    if (!list.length) {
      grid.innerHTML = `<p class="empty">${DK.t('noResults')}</p>`;
      return;
    }
    grid.innerHTML = list.map(d => {
      const fav = DK.favorites.has(d.id);
      return `
      <article class="card" data-id="${d.id}">
        <div class="card-media">
          <img src="${d.img}" alt="${DK.esc(DK.tr(d.name))}" loading="lazy"
               onerror="this.style.display='none'">
          <span class="badge">${DK.t(d.cat)}</span>
          <button class="fav-btn ${fav ? 'on' : ''}" data-fav="${d.id}"
                  aria-label="${DK.t(fav ? 'removeFav' : 'addFav')}">${fav ? '♥' : '♡'}</button>
        </div>
        <div class="card-body">
          <h3>${DK.esc(DK.tr(d.name))}</h3>
          <span class="native">${DK.getLang() === 'en' ? d.name.kz : d.name.en}</span>
          <p>${DK.esc(DK.tr(d.desc))}</p>
          <div class="card-meta">
            <span>⏱ ${d.time} ${DK.t('minutes')}</span>
            <span>👤 ${d.servings}</span>
            <span>${DK.t('difficulty.' + d.difficulty)}</span>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  function openDish(id) {
    const d = state.dishes.find(x => x.id === id);
    if (!d) return;
    const fav = DK.favorites.has(d.id);
    modalBody.innerHTML = `
      <div class="modal-hero">
        <img src="${d.img}" alt="${DK.esc(DK.tr(d.name))}" onerror="this.remove()">
      </div>
      <div class="modal-content">
        <h2>${DK.esc(DK.tr(d.name))}</h2>
        <div class="sub">${d.name.kz} · ${d.name.ru} · ${d.name.en}</div>
        <p>${DK.esc(DK.tr(d.desc))}</p>

        <h4>${DK.t('history')}</h4>
        <p style="font-size:.92rem">${DK.esc(d.history)}</p>
        ${d.note ? `<p style="font-size:.82rem;color:var(--muted);margin-top:6px">${DK.esc(d.note)}</p>` : ''}

        <h4>${DK.t('ingredients')}</h4>
        <ul>${d.ingredients.map(i =>
          `<li>${DK.esc(i.n)} — ${i.q}${i.u ? ' ' + i.u : ''}</li>`).join('')}</ul>

        <h4>${DK.t('steps')}</h4>
        <ol>${d.steps.map(s => `<li>${DK.esc(s)}</li>`).join('')}</ol>

        <h4>${DK.t('occasions')}</h4>
        <p style="font-size:.9rem">${d.occasions.map(o => DK.esc(o)).join(' · ')}</p>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px">
          <button class="btn btn-primary" data-act="fav">${fav ? '♥ ' + DK.t('removeFav') : '♡ ' + DK.t('addFav')}</button>
          <button class="btn btn-ghost" data-act="shop">🛒 ${DK.t('addShopping')}</button>
          <button class="btn btn-ghost" data-act="plan">📅 ${DK.t('addPlan')}</button>
        </div>
      </div>`;

    modalBody.querySelector('[data-act="fav"]').onclick = () => {
      DK.favorites.toggle(d.id); openDish(id); render();
    };
    modalBody.querySelector('[data-act="shop"]').onclick = () => {
      DK.shopping.addIngredients(d.ingredients, 1, d.id);
      alert('✓ ' + DK.t('addShopping'));
    };
    modalBody.querySelector('[data-act="plan"]').onclick = () => {
      const date = new Date().toISOString().slice(0, 10);
      DK.mealplan.add(date, 'dinner', d.id, d.servings);
      alert('✓ ' + DK.t('addPlan'));
    };

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  searchEl.addEventListener('input', e => { state.query = e.target.value; render(); });
  sortEl.addEventListener('change', e => { state.sort = e.target.value; render(); });
  favToggle.addEventListener('click', () => {
    state.favOnly = !state.favOnly;
    favToggle.classList.toggle('active', state.favOnly);
    render();
  });
  chips.addEventListener('click', e => {
    const c = e.target.closest('.chip');
    if (!c) return;
    state.cat = c.dataset.cat;
    chips.querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x === c));
    render();
  });
  grid.addEventListener('click', e => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      e.stopPropagation();
      const on = DK.favorites.toggle(favBtn.dataset.fav);
      favBtn.classList.toggle('on', on);
      favBtn.textContent = on ? '♥' : '♡';
      render();
      return;
    }
    const card = e.target.closest('.card');
    if (card) openDish(card.dataset.id);
  });
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('.modal-close')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = DK.t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = DK.t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('.lang-switch button').forEach(b =>
      b.classList.toggle('active', b.dataset.lang === DK.getLang()));
  }

  (async () => {
    applyStaticI18n();
    const data = await DK.loadDishes();
    state.dishes = data.dishes;
    render();

    window.addEventListener('dk:langchange', () => { applyStaticI18n(); render(); });
    document.querySelectorAll('.lang-switch button').forEach(b =>
      b.onclick = () => DK.setLang(b.dataset.lang));
  })();
})();