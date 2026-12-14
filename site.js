// Shared interactive behaviors across all Squares Pharma Consulting pages

// 1. Mobile masthead drawer
const navBtn = document.querySelector('[data-nav-toggle]');
const navDrawer = document.getElementById('mobile-nav');
if (navBtn && navDrawer) {
  navBtn.addEventListener('click', () => {
    const open = navBtn.getAttribute('aria-expanded') === 'true';
    navBtn.setAttribute('aria-expanded', String(!open));
    navDrawer.hidden = open;
  });
  navDrawer.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      navBtn.setAttribute('aria-expanded', 'false');
      navDrawer.hidden = true;
    });
  });
}

// 2. Sticky masthead paper surface once scrolled past the felt desk top
const masthead = document.querySelector('[data-masthead]');
if (masthead) {
  const syncStick = () => masthead.classList.toggle('is-stuck', window.scrollY > 24);
  window.addEventListener('scroll', syncStick, { passive: true });
  syncStick();
}

// 3. Practice index filter groove (all rows visible without JS)
const filterGroup = document.querySelector('[data-filter-group]');
const practiceItems = document.querySelectorAll('[data-practice-list] .practice__item');
if (filterGroup && practiceItems.length) {
  const buttons = filterGroup.querySelectorAll('[data-filter]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      practiceItems.forEach((item) => {
        item.hidden = mode !== 'all' && item.dataset.category !== mode;
      });
    });
  });
}

// 4. Tab switcher (all panels visible without JS; progressive enhancement)
document.querySelectorAll('[data-tablist]').forEach((tablist) => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;
  const activate = (target) => {
    tabs.forEach((t) => {
      const active = t === target;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
  };
  activate(tabs[0]);
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        activate(next);
        next.focus();
      }
    });
  });
});

// 5. Honest form validation for newsletter and contact forms (never fakes a send)
document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const fields = [...form.querySelectorAll('input, textarea, select')];
  const help = form.querySelector('[aria-live]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;
    fields.forEach((field) => {
      const ok = field.checkValidity();
      field.toggleAttribute('aria-invalid', !ok);
      if (!ok && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      if (help) {
        firstInvalid.setAttribute('aria-describedby', help.id);
        help.dataset.state = 'error';
        help.textContent = firstInvalid.type === 'email'
          ? 'That email address looks incomplete. Write it as name@company.com.'
          : 'Please complete the required fields before submitting.';
      }
      firstInvalid.focus();
      return;
    }
    if (help) help.removeAttribute('data-state');
    if (!form.dataset.endpoint) {
      if (help) {
        help.textContent = form.dataset.kind === 'contact'
          ? 'Nothing was sent: connect a form endpoint in data-endpoint, or email squares@squares.hr directly.'
          : 'Nothing was sent: connect a newsletter endpoint in data-endpoint to subscribe.';
      }
      return;
    }
    fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) })
      .then((r) => {
        if (help) {
          help.textContent = r.ok
            ? 'Thanks for submitting.'
            : 'That did not go through. Try again in a minute.';
        }
      })
      .catch(() => {
        if (help) help.textContent = 'That did not go through. Try again in a minute.';
      });
  });
});

// 6. Hallmark image slot replacement helper
window.hallmarkSlots = (m) => {
  for (const [k, v] of Object.entries(m)) {
    const s = document.querySelector(`[data-slot="${k}"]`);
    if (!s) continue;
    const im = new Image();
    im.src = typeof v === 'string' ? v : v.src;
    im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || '';
    s.querySelectorAll(':scope > img').forEach((o) => o.remove());
    s.prepend(im);
  }
};
document.querySelectorAll('[data-slot] img').forEach((i) => {
  if (i.complete && !i.naturalWidth) i.remove();
  else i.addEventListener('error', () => i.remove(), { once: true });
});
