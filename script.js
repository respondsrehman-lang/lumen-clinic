(() => {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.split-words').forEach((el) => {
    const text = el.textContent.trim();
    const words = text.split(/\s+/);
    el.setAttribute('aria-label', text);
    el.textContent = '';
    words.forEach((word, i) => {
      const outer = document.createElement('span');
      const inner = document.createElement('span');
      outer.setAttribute('aria-hidden', 'true');
      outer.className = 'w';
      inner.className = 'w-in';
      inner.style.setProperty('--i', i);
      inner.textContent = word;
      outer.appendChild(inner);
      el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  });

  document.querySelectorAll('.treatment-row').forEach((row, i) => {
    row.classList.add('reveal');
    row.style.setProperty('--d', `${i * 70}ms`);
  });

  const animated = document.querySelectorAll('.split-words, .reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    animated.forEach((el) => el.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    animated.forEach((el) => observer.observe(el));
  }

  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  const closeMenu = (restoreFocus = false) => {
    const wasOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    links.classList.remove('is-open');
    if (restoreFocus && wasOpen && (links.contains(document.activeElement) || !document.activeElement || document.activeElement === document.body)) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    links.classList.toggle('is-open', !open);
    if (!open) links.querySelector('a')?.focus();
  });
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    closeMenu();
    const id = a.getAttribute('href');
    if (id && id.startsWith('#')) {
      const target = document.querySelector(id);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
  }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(true); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) closeMenu(true);
  });

  const dateEl = document.getElementById('booking-date');
  const next = new Date();
  let offset = (2 - next.getDay() + 7) % 7;
  if (offset === 0) offset = 7;
  next.setDate(next.getDate() + offset + 7);
  const dateLabel = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(next);
  dateEl.textContent = dateLabel;
  dateEl.setAttribute('datetime', next.toISOString().slice(0, 10));

  const slots = [...document.querySelectorAll('.slot')];
  const confirm = document.getElementById('booking-confirm');
  const note = document.getElementById('booking-note');
  let chosen = null;

  slots.forEach((slot) => slot.addEventListener('click', () => {
    chosen = slot.textContent.trim();
    slots.forEach((other) => other.setAttribute('aria-pressed', String(other === slot)));
    confirm.setAttribute('aria-disabled', 'false');
    confirm.textContent = `Reserve ${chosen}`;
    note.textContent = `${chosen} selected on ${dateLabel}. No payment needed to reserve.`;
  }));

  confirm.addEventListener('click', () => {
    if (!chosen || confirm.getAttribute('aria-disabled') === 'true') return;
    confirm.setAttribute('aria-disabled', 'true');
    confirm.textContent = 'Time reserved';
    note.textContent = `${chosen} on ${dateLabel} held — demo only, no booking was sent.`;
  });

  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.glass').forEach((card) => {
      let frame = 0;
      let x = 0;
      let y = 0;
      const tilt = card.hasAttribute('data-tilt');

      const apply = () => {
        frame = 0;
        const rect = card.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (x - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (y - rect.top) / rect.height));
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        if (tilt) {
          card.style.setProperty('--ry', `${((px - 0.5) * 3.2).toFixed(2)}deg`);
          card.style.setProperty('--rx', `${((0.5 - py) * 2.4).toFixed(2)}deg`);
        }
      };

      card.addEventListener('pointerenter', (e) => {
        x = e.clientX;
        y = e.clientY;
        if (tilt) card.classList.add('is-tracking');
        apply();
      });
      card.addEventListener('pointermove', (e) => {
        x = e.clientX;
        y = e.clientY;
        if (!frame) frame = requestAnimationFrame(apply);
      });
      card.addEventListener('pointerleave', () => {
        if (frame) { cancelAnimationFrame(frame); frame = 0; }
        card.classList.remove('is-tracking');
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '0%');
        if (tilt) {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        }
      });
    });
  }
})();
