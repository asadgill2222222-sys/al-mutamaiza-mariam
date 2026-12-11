const menu = document.querySelector('dialog#menu');
const toggle = document.querySelector('.toggle');
if (menu && toggle) {
  toggle.addEventListener('click', () => {
    menu.showModal();
    document.documentElement.style.overflowY = 'hidden';
    toggle.setAttribute('aria-expanded', 'true');
    menu.querySelector('button,a')?.focus();
  });
  menu.querySelector('.close')?.addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => {
    document.documentElement.style.overflowY = '';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus({preventScroll:true});
  });
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const items = [...menu.querySelectorAll('button,a[href]')];
    const boundary = event.shiftKey ? items[0] : items.at(-1);
    if (document.activeElement === boundary) {
      event.preventDefault();
      (event.shiftKey ? items.at(-1) : items[0]).focus();
    }
  });
}

for (const group of document.querySelectorAll('.spines')) {
  const panels = [...group.querySelectorAll('.spine')];
  const activate = index => panels.forEach((panel, i) => {
    panel.classList.toggle('active', i === index);
    const control = panel.querySelector('.spine-toggle');
    const body = panel.querySelector('.spine-panel');
    body.id ||= 'service-panel-' + (i + 1);
    control.setAttribute('aria-controls', body.id);
    control.setAttribute('aria-expanded', String(i === index));
    body.hidden = i !== index;
  });
  panels.forEach((panel, i) => panel.querySelector('.spine-toggle').addEventListener('click', () => activate(i)));
  activate(0);
  group.classList.add('ready');
}

const floating = document.querySelector('.float');
const hero = document.querySelector('.hero');
const primary = document.querySelector('.closing .primary');
if (floating && hero && primary) {
  function update() {
    const rect = primary.getBoundingClientRect();
    const hide = hero.getBoundingClientRect().bottom > 0 || (rect.bottom > 0 && rect.top < innerHeight);
    floating.hidden = hide;
    floating.inert = hide;
  }
  new IntersectionObserver(update).observe(hero);
  new IntersectionObserver(update).observe(primary);
  update();
}
