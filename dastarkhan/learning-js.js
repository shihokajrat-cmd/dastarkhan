/* Learning page. Needs dishes.js and core.js. Works from file://.
   Own media: add <dish-id>-<step>.jpg or .mp4 to this folder, e.g. beshbarmak-1.mp4 */
(() => {
  const L = (kz, ru, en) => DK.tr({ kz, ru, en });
  const app = document.getElementById('app');
  const bar = document.getElementById('timerBar');
  const dishes = DK.loadDishes().dishes;

  /* Animated scenes. The class names are animated in learning-styles.css */
  const dots = (cls, pts, r, fill) => pts.map(([x, y], i) =>
    `<circle class="${cls} d${i % 3}" cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');
  const steam = [135, 160, 185].map((x, i) =>
    `<path class="steam d${i}" d="M${x} 74q-10-12 0-24t0-24" stroke="#B9A58A" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
  const fire = [125, 160, 195].map((x, i) =>
    `<path class="flame d${i}" d="M${x - 13} 196q0-18 13-32q13 14 13 32z" fill="#E8862B"/>`).join('');
  const kazan = liquid => `<path d="M80 90h160q-6 80-80 80T80 90z" fill="#3A2A22"/><ellipse cx="160" cy="90" rx="80" ry="15" fill="${liquid}"/>`;
  const board = '<rect x="40" y="145" width="240" height="30" rx="10" fill="#C08A54"/>';
  const SCENES = {
    boil: fire + kazan('#D9A066') + dots('bub', [[125,92],[150,88],[175,94],[196,90]], 6, '#FFF3D6') + steam,
    fry: fire + kazan('#E3B23C') + dots('hop', [[122,86],[148,90],[174,84],[198,89]], 11, '#A6531E') + steam,
    chop: board + '<rect x="65" y="116" width="95" height="36" rx="16" fill="#9E3B3B"/>'
      + [188, 210, 232].map(x => `<ellipse cx="${x}" cy="138" rx="7" ry="16" fill="#C2605A"/>`).join('')
      + '<g class="knife"><rect x="155" y="30" width="18" height="34" rx="6" fill="#5B3A29"/><path d="M155 62h18v68q-18-6-18-26z" fill="#AEB4BB"/></g>',
    knead: board + '<ellipse class="dough" cx="160" cy="122" rx="66" ry="30" fill="#F0D095"/><g class="knife"><ellipse cx="160" cy="78" rx="30" ry="20" fill="#D9996C"/></g>'
      + dots('hop', [[72,140],[92,132],[232,140],[250,130]], 4, '#FFF'),
    roll: '<rect x="45" y="105" width="230" height="70" rx="8" fill="#F0D095"/><path d="M122 105v70M198 105v70M45 140h230" stroke="#C79A55" stroke-width="2" stroke-dasharray="6 6"/><g class="pin"><rect x="95" y="105" width="130" height="30" rx="15" fill="#A9713F"/><path d="M75 120h20M225 120h20" stroke="#5B3A29" stroke-width="12" stroke-linecap="round"/></g>',
    add: dots('drop', [[132,35],[162,25],[192,40]], 9, '#8B1E2D')
      + '<rect class="spoon" x="154" y="45" width="12" height="90" rx="6" fill="#A9713F"/><path d="M75 110h170q-10 68-85 68t-85-68z" fill="#2F6B4F"/><path d="M92 134h136" stroke="#C8A24A" stroke-width="6" stroke-dasharray="10 8"/>',
    wait: '<circle cx="160" cy="100" r="64" fill="#FFF" stroke="#8B1E2D" stroke-width="10"/><path d="M160 100h32" stroke="#2A211B" stroke-width="7" stroke-linecap="round"/><path class="hand" d="M160 100V50" stroke="#2A211B" stroke-width="5" stroke-linecap="round"/><circle class="dough" cx="272" cy="52" r="24" fill="#F2B632"/>',
    serve: steam + '<ellipse cx="160" cy="142" rx="125" ry="38" fill="#C8A24A"/><ellipse cx="160" cy="137" rx="108" ry="29" fill="#FFF8EA"/><path d="M75 137l45-16 38 16-45 18zM162 138l44-17 38 15-42 18z" fill="#F0D095"/>'
      + dots('hop', [[130,130],[162,124],[192,132]], 15, '#9E3B3B')
  };
  const svg = k => `<svg viewBox="0 0 320 200" aria-hidden="true">${SCENES[k]}</svg>`;

  /* The first word of each step chooses its scene */
  const KINDS = { boil: 'boil', simmer: 'boil', cover: 'boil', soak: 'boil', fry: 'fry', 'pan-fry': 'fry', melt: 'fry',
    cut: 'chop', slice: 'chop', knead: 'knead', stuff: 'knead', shape: 'knead', press: 'knead', salt: 'knead', dissolve: 'knead',
    roll: 'roll', divide: 'roll', cure: 'wait', cool: 'wait', prove: 'wait', ferment: 'wait', dry: 'wait', taste: 'wait',
    serve: 'serve', pour: 'serve', strain: 'serve' };
  const kind = s => KINDS[s.split(/[\s,;]/)[0].toLowerCase()] || 'add';
  const NAMES = { boil: ['Қайнату', 'Варим', 'Boil'], fry: ['Қуыру', 'Жарим', 'Fry'], chop: ['Турау', 'Режем', 'Cut'],
    knead: ['Илеу', 'Месим', 'Knead'], roll: ['Жаю', 'Раскатываем', 'Roll'], add: ['Қосу', 'Добавляем', 'Add'],
    wait: ['Күту', 'Ждём', 'Wait'], serve: ['Ұсыну', 'Подаём', 'Serve'] };
  const ICONS = [[/onion/i, '🧅'], [/potato/i, '🥔'], [/garlic/i, '🧄'], [/egg/i, '🥚'], [/rice/i, '🍚'], [/raisin/i, '🍇'],
    [/butter/i, '🧈'], [/milk|starter|suzbe|kurt/i, '🥛'], [/water/i, '💧'], [/sugar/i, '🍬'], [/\boil\b/i, '🌻'],
    [/flour|millet|wheat|yeast/i, '🌾'], [/salt|pepper|cumin/i, '🧂'], [/meat|lamb|beef|casing/i, '🥩']];
  const icon = n => ICONS.find(([r]) => r.test(n))?.[1] || '🥣';
  const minutes = s => {
    const m = s.match(/([\d.]+)(?:–[\d.]+)?\s*(minute|hour)/);
    return m ? +m[1] * (m[2] === 'hour' ? 60 : 1) : 0;
  };

  let dish = dishes[0], mode = 'watch', at = 0, playing = false, speed = 1, voice = false, auto, clock;
  let order = [], placed = 0, mistakes = 0, hints = 0, started = 0, secs = 0;
  const ready = new Set();

  const hush = () => window.speechSynthesis?.cancel();
  function say(text) {
    if (!window.speechSynthesis) return;
    hush();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = speed;
    speechSynthesis.speak(u);
  }
  const duration = () => Math.max(4000, dish.steps[at].length * 90) / speed;

  function go(i) {
    at = Math.max(0, Math.min(dish.steps.length - 1, i));
    clearTimeout(auto);
    if (playing) auto = setTimeout(() => {
      if (at < dish.steps.length - 1) go(at + 1);
      else { playing = false; render(); }
    }, duration());
    render();
    if (voice) say(dish.steps[at]);
  }

  function reset() {
    clearTimeout(auto);
    hush();
    at = placed = mistakes = hints = 0;
    playing = false;
    started = Date.now();
    ready.clear();
    order = dish.steps.map((_, i) => i);
    do order.sort(() => Math.random() - .5); while (order.every((v, i) => v === i));
    render();
  }

  function watch() {
    const step = dish.steps[at], k = kind(step), n = at + 1, total = dish.steps.length, min = minutes(step);
    return `
      <div class="stage">${svg(k)}
        <img src="${dish.id}-${n}.jpg" alt="" onerror="this.remove()">
        <video src="${dish.id}-${n}.mp4" autoplay muted loop playsinline onerror="this.remove()"></video>
        <span class="tag">${n}/${total} ${L(...NAMES[k])}</span>
      </div>
      <div class="track"><i ${playing ? `class="run" style="animation-duration:${duration()}ms"` : `style="width:${n / total * 100}%"`}></i></div>
      <p class="caption">${DK.esc(step)}</p>
      <div class="row">
        <button class="btn btn-ghost" data-go="${at - 1}" ${at ? '' : 'disabled'} aria-label="Previous step">⏮</button>
        <button class="btn btn-primary" data-act="play">${playing ? '⏸ ' + L('Кідірту', 'Пауза', 'Pause') : '▶ ' + L('Ойнату', 'Смотреть', 'Play')}</button>
        <button class="btn btn-ghost" data-go="${n}" ${n < total ? '' : 'disabled'} aria-label="Next step">⏭</button>
        <button class="chip" data-act="speed">${speed}×</button>
        <button class="chip ${voice ? 'active' : ''}" data-act="voice">🔊 ${L('Дауыс', 'Голос', 'Voice')}</button>
        ${min ? `<button class="chip" data-min="${min}">⏱ ${min < 60 ? min + ' ' + DK.t('minutes') : min / 60 + ' ' + L('сағ', 'ч', 'h')}</button>` : ''}
      </div>
      <div class="film">${dish.steps.map((s, i) => `<button class="${i === at ? 'on' : ''}" data-go="${i}" aria-label="Step ${i + 1}">${svg(kind(s))}</button>`).join('')}</div>
      <h4>${L('Дайындап қойыңыз', 'Приготовьте продукты', 'Gather your ingredients')} <span id="count">${ready.size}/${dish.ingredients.length}</span></h4>
      <div class="row">${dish.ingredients.map((x, i) => `<button class="chip ing ${ready.has(i) ? 'on' : ''}" data-ing="${i}">${icon(x.n)} ${DK.esc(x.n)}</button>`).join('')}</div>`;
  }

  const card = (i, cls = '', no = '') =>
    `<button class="card-step ${cls}" data-step="${i}">${svg(kind(dish.steps[i]))}<p>${no}${DK.esc(dish.steps[i])}</p></button>`;

  function game() {
    const won = placed === dish.steps.length, over = won || mistakes >= 3;
    const title = won ? `${'★'.repeat(Math.max(1, 3 - mistakes - hints))} ${L('Жарайсыз!', 'Отлично!', 'Well done!')} ${secs} ${L('с', 'с', 's')}`
      : over ? L('Жүрек қалмады. Сабақты қайта көріңіз.', 'Жизни кончились. Пересмотрите урок.', 'Out of hearts. Watch the lesson again.')
      : L('Суреттерді пісіру ретімен басыңыз', 'Нажимайте картинки по порядку готовки', 'Tap the pictures in cooking order');
    return `
      <div class="row"><strong>${title}</strong><span>${'❤️'.repeat(3 - mistakes)}${'🤍'.repeat(mistakes)}</span></div>
      <div class="cards">${dish.steps.map((_, i) => i < placed ? card(i, 'right', `${i + 1}. `) : `<div class="card-step slot">${i + 1}</div>`).join('')}</div>
      ${over ? '' : `<h4>${L('Араласқан қадамдар', 'Перемешанные шаги', 'Shuffled steps')}</h4>
        <div class="cards pool">${order.filter(i => i >= placed).map(i => card(i)).join('')}</div>`}
      <div class="row">
        ${over ? '' : `<button class="btn btn-ghost" data-act="hint">💡 ${L('Көмек', 'Подсказка', 'Hint')}</button>`}
        <button class="btn btn-primary" data-act="reset">${L('Қайта ойнау', 'Играть заново', 'Play again')}</button>
      </div>`;
  }

  function win() {
    secs = Math.round((Date.now() - started) / 1000);
    const record = DK.store.get('stars', {});
    const stars = Math.max(1, 3 - mistakes - hints);
    if (!record[dish.id] || stars > record[dish.id].stars) record[dish.id] = { stars };
    DK.store.set('stars', record);
  }

  function render() {
    const record = DK.store.get('stars', {});
    app.innerHTML = `
      <div class="row">${dishes.map(d => `<button class="chip ${d === dish ? 'active' : ''}" data-dish="${d.id}">${DK.esc(DK.tr(d.name))} ${'★'.repeat(record[d.id]?.stars || 0)}</button>`).join('')}</div>
      <div class="row">
        <button class="btn ${mode === 'watch' ? 'btn-primary' : 'btn-ghost'}" data-mode="watch">🎬 ${L('Көрнекі сабақ', 'Наглядный урок', 'Visual lesson')}</button>
        <button class="btn ${mode === 'game' ? 'btn-primary' : 'btn-ghost'}" data-mode="game">🧩 ${L('Реттілік ойыны', 'Игра на порядок', 'Sequence game')}</button>
        <span>${L('Меңгерілді', 'Освоено', 'Mastered')}: ${Object.keys(record).length}/${dishes.length}</span>
      </div>
      ${mode === 'watch' ? watch() : game()}`;
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = DK.t(el.dataset.i18n));
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === DK.getLang()));
  }

  function startTimer(min) {
    clearInterval(clock);
    const end = Date.now() + min * 60000;
    bar.innerHTML = '<span></span><button aria-label="Stop timer">✕</button>';
    bar.hidden = false;
    const tick = () => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      const time = [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60].map(n => String(n).padStart(2, '0')).join(':');
      bar.firstChild.textContent = left ? '⏱ ' + time : '🔔 ' + L('Уақыт бітті', 'Время вышло', 'Time is up');
      if (!left) { clearInterval(clock); say('Time is up'); }
    };
    tick();
    clock = setInterval(tick, 1000);
  }
  bar.addEventListener('click', e => {
    if (e.target.closest('button')) { clearInterval(clock); bar.hidden = true; }
  });

  app.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.dish) { dish = dishes.find(x => x.id === d.dish); reset(); }
    else if (d.mode) { mode = d.mode; reset(); }
    else if (d.go) go(+d.go);
    else if (d.min) startTimer(+d.min);
    else if (d.ing) {
      const i = +d.ing;
      ready.has(i) ? ready.delete(i) : ready.add(i);
      b.classList.toggle('on');
      document.getElementById('count').textContent = `${ready.size}/${dish.ingredients.length}`;
    }
    else if (d.act === 'play') {
      playing = !playing;
      if (playing) go(at === dish.steps.length - 1 ? 0 : at);
      else { clearTimeout(auto); hush(); render(); }
    }
    else if (d.act === 'speed') { speed = speed === 1 ? 1.5 : speed === 1.5 ? .75 : 1; go(at); }
    else if (d.act === 'voice') { voice = !voice; hush(); go(at); }
    else if (d.act === 'reset') reset();
    else if (d.act === 'hint') {
      hints++;
      app.querySelector(`.pool [data-step="${placed}"]`)?.classList.add('hint');
    }
    else if (d.step !== undefined && b.closest('.pool')) {
      if (+d.step === placed) {
        placed++;
        if (placed === dish.steps.length) win();
        render();
      } else {
        mistakes++;
        render();
        app.querySelector(`.pool [data-step="${d.step}"]`)?.classList.add('wrong');
      }
    }
  });
  document.addEventListener('keydown', e => {
    if (mode === 'watch' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) go(at + (e.key === 'ArrowRight' ? 1 : -1));
  });
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => DK.setLang(b.dataset.lang));
  window.addEventListener('dk:langchange', render);
  reset();
})();
