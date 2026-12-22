/* Dastarkhan core: i18n, localStorage store, shared helpers.
   Synchronous — no fetch() — works from file:// via double-click. */
const DK = (() => {
  const LANGS = ['kz', 'ru', 'en'];

  const I18N = {
    appName:      { kz: 'Дастархан', ru: 'Дастархан', en: 'Dastarkhan' },
    tagline:      { kz: 'Қазақ асханасының дәмі', ru: 'Вкус казахской кухни', en: 'The Taste of Kazakhstan' },
    navCatalog:   { kz: 'Тағамдар', ru: 'Блюда', en: 'Dishes' },
    navHolidays:  { kz: 'Мерекелер', ru: 'Праздники', en: 'Holidays' },
    navPlanner:   { kz: 'Жоспарлаушы', ru: 'Планировщик', en: 'Meal Planner' },
    navShopping:  { kz: 'Сатып алу', ru: 'Покупки', en: 'Shopping List' },
    navLearning:  { kz: 'Оқу', ru: 'Обучение', en: 'Learning' },
    search:       { kz: 'Тағам іздеу…', ru: 'Поиск блюда…', en: 'Search dishes…' },
    all:          { kz: 'Барлығы', ru: 'Все', en: 'All' },
    meat:         { kz: 'Ет тағамдары', ru: 'Мясные блюда', en: 'Meat dishes' },
    bakery:       { kz: 'Нан өнімдері', ru: 'Хлеб и тесто', en: 'Bakery & dough' },
    dairy:        { kz: 'Сүт өнімдері', ru: 'Молочные продукты', en: 'Dairy' },
    soup:         { kz: 'Сорпалар', ru: 'Супы', en: 'Soups' },
    dessert:      { kz: 'Тәттілер', ru: 'Десерты', en: 'Desserts' },
    sortName:     { kz: 'Атауы бойынша', ru: 'По названию', en: 'By name' },
    sortTime:     { kz: 'Уақыты бойынша', ru: 'По времени', en: 'By time' },
    sortDiff:     { kz: 'Қиындығы бойынша', ru: 'По сложности', en: 'By difficulty' },
    favoritesOnly:{ kz: 'Тек таңдаулылар', ru: 'Только избранное', en: 'Favorites only' },
    favorites:    { kz: 'Таңдаулылар', ru: 'Избранное', en: 'Favorites' },
    ingredients:  { kz: 'Құрамы', ru: 'Ингредиенты', en: 'Ingredients' },
    steps:        { kz: 'Дайындау', ru: 'Приготовление', en: 'Preparation' },
    history:      { kz: 'Тарихы', ru: 'История', en: 'History' },
    occasions:    { kz: 'Дәстүрлі мерекелер', ru: 'Традиционные поводы', en: 'Traditional occasions' },
    minutes:      { kz: 'мин', ru: 'мин', en: 'min' },
    servings:     { kz: 'порция', ru: 'порций', en: 'servings' },
    addFav:       { kz: 'Таңдаулыға', ru: 'В избранное', en: 'Add to favorites' },
    removeFav:    { kz: 'Таңдаулыдан алу', ru: 'Убрать из избранного', en: 'Remove from favorites' },
    addShopping:  { kz: 'Сатып алу тізіміне', ru: 'В список покупок', en: 'Add to shopping list' },
    addPlan:      { kz: 'Жоспарға қосу', ru: 'Добавить в план', en: 'Add to meal plan' },
    close:        { kz: 'Жабу', ru: 'Закрыть', en: 'Close' },
    noResults:    { kz: 'Ештеңе табылмады', ru: 'Ничего не найдено', en: 'No dishes found' },
    difficulty:   { easy:{kz:'жеңіл',ru:'легко',en:'easy'},
                    medium:{kz:'орташа',ru:'средне',en:'medium'},
                    hard:{kz:'қиын',ru:'сложно',en:'hard'} }
  };

  const getLang = () => {
    try {
      const v = localStorage.getItem('dk:lang');
      return LANGS.includes(v) ? v : 'en';
    } catch { return 'en'; }
  };
  const setLang = (l) => {
    if (!LANGS.includes(l)) return;
    try { localStorage.setItem('dk:lang', l); } catch {}
    document.documentElement.lang = l === 'kz' ? 'kk' : l;
    window.dispatchEvent(new CustomEvent('dk:langchange', { detail: l }));
  };
  const t = (key) => {
    const l = getLang();
    if (key.includes('.')) {
      const [a, b] = key.split('.');
      return I18N[a]?.[b]?.[l] ?? key;
    }
    return I18N[key]?.[l] ?? key;
  };
  const tr = (obj) => obj?.[getLang()] ?? obj?.en ?? '';

  const store = {
    get(k, fallback) {
      try { const v = localStorage.getItem('dk:' + k); return v ? JSON.parse(v) : fallback; }
      catch { return fallback; }
    },
    set(k, v) {
      try { localStorage.setItem('dk:' + k, JSON.stringify(v)); } catch {}
      window.dispatchEvent(new CustomEvent('dk:storechange', { detail: k }));
    }
  };

  const favorites = {
    list: () => store.get('favorites', []),
    has: (id) => favorites.list().includes(id),
    toggle(id) {
      const l = favorites.list();
      const i = l.indexOf(id);
      i > -1 ? l.splice(i, 1) : l.push(id);
      store.set('favorites', l);
      return i === -1;
    }
  };

  const shopping = {
    all: () => store.get('shopping', { items: [] }),
    addIngredients(ingredients, multiplier = 1, dishName = '') {
      const s = shopping.all();
      ingredients.forEach(ing => {
        const qty = (typeof ing.q === 'number' || !isNaN(parseFloat(ing.q)))
          ? +(parseFloat(ing.q) * multiplier).toFixed(2) : null;
        s.items.push({
          name: ing.n, qty, unit: ing.u || '', group: ing.g || 'other',
          done: false, source: dishName
        });
      });
      store.set('shopping', s);
      return s.items.length;
    }
  };

  const mealplan = {
    all: () => store.get('mealplan', {}),
    add(date, slot, dishId, servings = 4) {
      const p = mealplan.all();
      p[date] = p[date] || { breakfast: [], lunch: [], dinner: [], snack: [] };
      p[date][slot] = p[date][slot] || [];
      p[date][slot].push({ id: dishId, servings });
      store.set('mealplan', p);
    }
  };

  const esc = (s = '') => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Synchronous: reads the inlined global from dishes.js. No fetch, no server. */
  const loadDishes = () => window.DISHES_DATA;

  return { LANGS, getLang, setLang, t, tr, store, favorites, shopping, mealplan, esc, loadDishes, I18N };
})();