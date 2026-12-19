(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const items = window.ITEMS || [];
  const fmt = n => n.toLocaleString('ru-RU').replace(/\u00a0|,/g, ' ');

  // Mobil menyu
  const nav = $('#nav'), burger = $('#burger');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.innerHTML = `<i class="fa-solid fa-${open ? 'xmark' : 'bars'}" aria-hidden="true"></i>`;
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); burger.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>'; }));

  // Guruhlar boʻyicha saralash
  $$('.tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    $$('.item').forEach(it => { it.hidden = !!b.dataset.g && it.dataset.g !== b.dataset.g; });
  }));

  // Forma
  const form = $('#form'), sel = $('#f-item'), extra = $('#f-extra'), sum = $('#sum'), msg = $('#msg');
  const calc = () => {
    const it = items.find(i => i.id === sel.value);
    const k = extra && /son|kecha|maydon|ogʻir/i.test(extra.closest('label').textContent) ? Math.max(1, +extra.value || 1) : 1;
    sum.textContent = it && it.price ? `Taxminiy summa: ${fmt(it.price * k)} soʻm` : '';
  };
  sel.addEventListener('change', calc);
  if (extra) extra.addEventListener('input', calc);
  $$('.pick').forEach(b => b.addEventListener('click', () => {
    sel.value = b.dataset.id; calc();
    $('#aloqa').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => $('#f-name').focus({ preventScroll: true }), 400);
  }));

  const phoneOk = v => /^(\+?998)?\d{9}$/.test(v.replace(/[\s()-]/g, ''));
  const phone = $('#f-phone');
  phone.addEventListener('blur', () => {
    const d = phone.value.replace(/\D/g, '');
    const n = d.length === 9 ? '998' + d : d;
    if (n.length === 12 && n.startsWith('998')) phone.value = `+998 ${n.slice(3, 5)} ${n.slice(5, 8)} ${n.slice(8, 10)} ${n.slice(10)}`;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#f-name');
    const bad = [];
    if (name.value.trim().length < 2) bad.push(name);
    if (!phoneOk(phone.value)) bad.push(phone);
    $$('input', form).forEach(i => i.classList.toggle('bad', bad.includes(i)));
    if (bad.length) {
      msg.className = 'msg err';
      msg.textContent = bad.includes(phone) ? 'Telefon raqamini toʻliq yozing, masalan: +998 90 123 45 67' : 'Ismingizni yozing.';
      bad[0].focus();
      return;
    }
    const it = items.find(i => i.id === sel.value);
    msg.className = 'msg ok';
    msg.textContent = `Rahmat, ${name.value.trim()}! «${it ? it.name : ''}» boʻyicha soʻrovingiz qabul qilindi. Tez orada ${phone.value} raqamiga qoʻngʻiroq qilamiz. (Bu UI namunasi — soʻrov hech qayerga yuborilmaydi.)`;
    form.reset(); calc();
  });
  calc();
})();
