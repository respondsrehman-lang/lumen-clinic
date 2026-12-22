(() => {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const dateKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmtDate = (k) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(parseKey(k));
  const hash = (s) => [...s].reduce((h, c) => ((h * 31 + c.charCodeAt(0)) >>> 0), 7);
  const STORE = 'lumen-appointments-v1';

  const PRACTICES = {
    dentistry: 'Dentistry',
    general: 'General Medicine',
    cardiology: 'Cardiology',
    dermatology: 'Dermatology',
    paediatrics: 'Paediatrics',
    orthopaedics: 'Orthopaedics',
    ophthalmology: 'Ophthalmology'
  };

  const DOCTORS = [
    {
      id: 'hamza', name: 'Dr. Hamza Qureshi', practice: 'dentistry',
      credentials: 'BDS, FCPS (Restorative Dentistry)', role: 'Consultant Restorative Dentist',
      experience: 12, focus: 'Preventive care, crowns and minimally invasive restorations.',
      image: 'assets/img/doctor-hamza.jpg', days: [1, 2, 4, 5],
      slots: ['09:00', '09:40', '10:20', '11:40', '14:00', '15:20', '16:40']
    },
    {
      id: 'ahmed', name: 'Dr. Ahmed Raza', practice: 'dentistry',
      credentials: 'BDS, MSc (Orthodontics)', role: 'Consultant Orthodontist',
      experience: 9, focus: 'Clear aligners, braces and bite correction for teens and adults.',
      image: 'assets/img/doctor-ahmed.jpg', days: [1, 3, 5, 6],
      slots: ['09:30', '10:15', '11:30', '14:30', '15:15', '16:15']
    },
    {
      id: 'imran', name: 'Dr. Imran Siddiqui', practice: 'general',
      credentials: 'MBBS, FCPS (Internal Medicine)', role: 'Consultant Internal Medicine',
      experience: 16, focus: 'Annual health checks, diabetes, hypertension and ongoing care.',
      image: 'assets/img/doctor-imran.jpg', days: [1, 2, 3, 4, 5],
      slots: ['08:45', '09:30', '10:15', '11:00', '14:00', '14:45', '16:00']
    },
    {
      id: 'bilal', name: 'Dr. Bilal Ahmed Khan', practice: 'cardiology',
      credentials: 'MBBS, FCPS (Cardiology), FACC', role: 'Consultant Cardiologist',
      experience: 14, focus: 'ECG, echocardiography and long-term heart health plans.',
      image: 'assets/img/doctor-bilal.jpg', pos: '24% 20%', days: [1, 3, 4, 6],
      slots: ['09:00', '09:45', '10:30', '11:30', '14:00', '15:00']
    },
    {
      id: 'usman', name: 'Dr. Usman Tariq', practice: 'dermatology',
      credentials: 'MBBS, FCPS (Dermatology)', role: 'Consultant Dermatologist',
      experience: 10, focus: 'Medical dermatology, acne, eczema and routine skin screening.',
      image: 'assets/img/doctor-usman.jpg', days: [2, 3, 5, 6],
      slots: ['09:30', '10:15', '11:15', '14:15', '15:30', '16:15']
    },
    {
      id: 'danish', name: 'Dr. Danish Ali', practice: 'paediatrics',
      credentials: 'MBBS, FCPS (Paediatrics)', role: 'Consultant Paediatrician',
      experience: 11, focus: 'Newborn checks, growth, nutrition and childhood illnesses.',
      image: 'assets/img/doctor-danish.jpg', days: [1, 2, 4, 5, 6],
      slots: ['09:00', '09:45', '10:30', '11:45', '14:30', '15:30']
    },
    {
      id: 'saad', name: 'Dr. Saad Mahmood', practice: 'orthopaedics',
      credentials: 'MBBS, FCPS (Orthopaedic Surgery)', role: 'Consultant Orthopaedic Surgeon',
      experience: 15, focus: 'Joint pain, sports injuries, spine care and post-operative recovery.',
      image: 'assets/img/doctor-saad.jpg', days: [1, 2, 4, 6],
      slots: ['09:15', '10:00', '11:00', '14:00', '15:00', '16:00']
    },
    {
      id: 'faisal', name: 'Dr. Faisal Raza', practice: 'ophthalmology',
      credentials: 'MBBS, FCPS (Ophthalmology)', role: 'Consultant Ophthalmologist',
      experience: 9, focus: 'Vision testing, refraction, cataract and dry-eye care.',
      image: 'assets/img/doctor-faisal.jpg', days: [2, 3, 4, 5],
      slots: ['09:00', '09:40', '10:20', '11:20', '14:20', '15:20']
    }
  ];

  const doctorById = (id) => DOCTORS.find((d) => d.id === id);
  const getAppointments = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORE) || '[]');
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  };
  const saveAppointments = (list) => {
    try { localStorage.setItem(STORE, JSON.stringify(list)); } catch { return; }
  };
  const upcomingDays = (doc, count = 7) => {
    const out = [];
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    for (let i = 1; i < 28 && out.length < count; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      if (doc.days.includes(d.getDay())) out.push(dateKey(d));
    }
    return out;
  };
  const slotStates = (doc, key) => {
    const mine = getAppointments().filter((a) => a.doctorId === doc.id && a.date === key).map((a) => a.time);
    const seed = hash(doc.id + key);
    const held = seed % 3 === 0 ? [doc.slots[seed % doc.slots.length]] : [];
    return doc.slots.map((time) => ({ time, disabled: mine.includes(time) || held.includes(time) }));
  };

  $$('.split-words').forEach((el) => {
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

  $$('.practice-card, .mini-review').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', `${(i % 3) * 70}ms`);
  });

  const renderDoctorFilters = () => {
    const items = [['all', 'All doctors'], ...Object.entries(PRACTICES)];
    $('#doctor-filters').innerHTML = items.map(([key, label]) =>
      `<button class="filter-chip" type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${label}</button>`
    ).join('');
  };

  const renderDoctors = () => {
    $('#doctor-grid').innerHTML = DOCTORS.map((doc, i) => `
      <article class="doctor-card glass reveal" data-practice="${doc.practice}" data-tilt style="--d:${(i % 4) * 55}ms">
        <div class="doctor-photo">
          <img src="${doc.image}" width="640" height="800" alt="Portrait of ${doc.name}" loading="lazy" decoding="async"${doc.pos ? ` style="--pos:${doc.pos}"` : ''}>
        </div>
        <div class="doctor-body">
          <span class="doctor-badge">${PRACTICES[doc.practice]}</span>
          <h3>${doc.name}</h3>
          <p class="doctor-creds">${doc.credentials}</p>
          <p class="doctor-role">${doc.role}</p>
          <p class="doctor-focus">${doc.focus}</p>
          <div class="doctor-meta"><span class="exp">${doc.experience} years</span><span>${doc.days.length} days / week</span></div>
          <button class="doctor-book" type="button" data-book-doctor="${doc.id}">Book with ${doc.name.split(' ')[1]}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M9 6h9v9"/></svg>
          </button>
        </div>
      </article>`).join('');
  };

  const applyFilter = (key) => {
    $$('.filter-chip').forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.filter === key)));
    let shown = 0;
    $$('.doctor-card').forEach((card) => {
      const match = key === 'all' || card.dataset.practice === key;
      card.hidden = !match;
      if (match) shown++;
    });
    $('#filter-status').textContent = `${shown} doctor${shown === 1 ? '' : 's'} shown`;
  };

  renderDoctorFilters();
  renderDoctors();

  const animated = $$('.split-words, .reveal');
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

  const toggle = $('.nav-toggle');
  const links = $('#nav-links');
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

  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.glass').forEach((card) => {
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

  const state = { doctorId: null, date: null, time: null, lastBooking: null };
  const dayLabel = (days) => days.map((d) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ');

  const updateSummary = () => {
    const doc = doctorById(state.doctorId);
    $('#sum-doctor').textContent = doc ? doc.name : 'Not selected';
    $('#sum-practice').textContent = doc ? `${PRACTICES[doc.practice]} (auto)` : 'Auto-selected with your doctor';
    $('#sum-date').textContent = state.date ? fmtDate(state.date) : '—';
    $('#sum-time').textContent = state.time || '—';
  };

  const updateConfirmState = () => {
    const ready = Boolean(state.doctorId && state.date && state.time);
    $('#confirm-appointment').setAttribute('aria-disabled', String(!ready));
  };

  const renderDates = (doc, days) => {
    $('#date-hint').textContent = `${doc.name.split(' ')[1]} sees patients on ${dayLabel(doc.days)}.`;
    $('#date-chips').innerHTML = days.map((key) => {
      const d = parseKey(key);
      const wd = new Intl.DateTimeFormat('en-GB', { weekday: 'short' }).format(d);
      const mon = new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(d);
      return `<button class="date-chip" type="button" data-date="${key}" aria-pressed="${key === state.date}">
        <span class="dc-day">${wd}</span><span class="dc-num">${d.getDate()}</span><span class="dc-day">${mon}</span>
      </button>`;
    }).join('');
  };

  const renderTimes = (doc, key) => {
    const container = $('#time-slots');
    if (!key) {
      container.innerHTML = '';
      $('#time-hint').textContent = 'Choose a day to see available times.';
      return;
    }
    const states = slotStates(doc, key);
    $('#time-hint').textContent = `Times for ${fmtDate(key)} · ${states.filter((s) => !s.disabled).length} open`;
    container.innerHTML = states.map((s) => `<button class="time-slot" type="button" data-time="${s.time}"
      aria-pressed="${s.time === state.time}"${s.disabled ? ` disabled aria-label="${s.time}, already booked"` : ''}>${s.time}</button>`).join('');
  };

  const selectDoctor = (id) => {
    const doc = doctorById(id);
    if (!doc) return;
    const days = upcomingDays(doc);
    state.doctorId = doc.id;
    state.date = days[0];
    state.time = null;
    $$('.doctor-option').forEach((opt) => {
      const on = opt.dataset.doctor === id;
      opt.classList.toggle('is-selected', on);
      opt.querySelector('input').checked = on;
    });
    $('#auto-practice-value').textContent = PRACTICES[doc.practice];
    renderDates(doc, days);
    renderTimes(doc, state.date);
    updateSummary();
    updateConfirmState();
  };

  const setBookingSelection = ({ doctorId, date, time }) => {
    selectDoctor(doctorId);
    const doc = doctorById(doctorId);
    if (date && $$('.date-chip').some((c) => c.dataset.date === date)) {
      state.date = date;
      $$('.date-chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.date === date)));
      renderTimes(doc, date);
      const slot = $$('.time-slot').find((s) => s.dataset.time === time && !s.disabled);
      if (slot) {
        state.time = slot.dataset.time;
        slot.setAttribute('aria-pressed', 'true');
      }
    }
    updateSummary();
    updateConfirmState();
  };

  const renderAppointments = () => {
    const list = getAppointments();
    $('#appt-empty').hidden = list.length > 0;
    $('#appt-list').innerHTML = list.map((a) => `<li class="appt-item">
      <span class="appt-ref">${a.ref}</span>
      <strong>${a.doctor} · ${a.practice}</strong>
      <span>${fmtDate(a.date)} at ${a.time}</span>
      <button class="appt-cancel" type="button" data-cancel="${a.ref}">Cancel appointment</button>
    </li>`).join('');
  };

  const showSuccess = (appt) => {
    $('#appointment-form').hidden = true;
    $('#booking-success').hidden = false;
    $('#success-details').textContent = `${appt.doctor} · ${appt.practice} on ${fmtDate(appt.date)} at ${appt.time}. Saved for ${appt.name}.`;
    $('#success-ref').textContent = `Reference ${appt.ref}`;
    $('#booking-success').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
  };

  $('#doctor-picker').innerHTML = DOCTORS.map((doc) => `<label class="doctor-option" data-doctor="${doc.id}">
    <input type="radio" name="doctor" value="${doc.id}">
    <img src="${doc.image}" alt="" width="42" height="46"${doc.pos ? ` style="--pos:${doc.pos}"` : ''}>
    <span class="doctor-option-text"><strong>${doc.name}</strong><small>${PRACTICES[doc.practice]}</small></span>
  </label>`).join('');

  $('#doctor-filters').addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (chip) applyFilter(chip.dataset.filter);
  });

  $('#doctor-picker').addEventListener('change', (e) => {
    if (e.target.name === 'doctor') {
      selectDoctor(e.target.value);
      const doc = doctorById(state.doctorId);
      $('#book-status').textContent = `${PRACTICES[doc.practice]} auto-selected for ${doc.name}. Choose a day and time.`;
    }
  });

  $('#date-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.date-chip');
    if (!chip || !state.doctorId) return;
    state.date = chip.dataset.date;
    state.time = null;
    $$('.date-chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    renderTimes(doctorById(state.doctorId), state.date);
    updateSummary();
    updateConfirmState();
  });

  $('#time-slots').addEventListener('click', (e) => {
    const slot = e.target.closest('.time-slot');
    if (!slot || slot.disabled) return;
    state.time = slot.dataset.time;
    $$('.time-slot').forEach((s) => s.setAttribute('aria-pressed', String(s === slot)));
    updateSummary();
    updateConfirmState();
    $('#book-status').textContent = `${state.time} available with ${doctorById(state.doctorId).name} — add your details to confirm.`;
  });

  $('#appointment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#form-error').hidden = true;
    if ($('#confirm-appointment').getAttribute('aria-disabled') === 'true') {
      $('#form-error').textContent = 'Choose a doctor, day and time before confirming.';
      $('#form-error').hidden = false;
      return;
    }
    const name = $('#patient-name').value.trim();
    const phone = $('#patient-phone').value.trim();
    const email = $('#patient-email').value.trim();
    let valid = true;
    const setError = (errId, fieldId, msg) => {
      $(errId).textContent = msg;
      $(fieldId).toggleAttribute('aria-invalid', Boolean(msg));
      if (msg) valid = false;
    };
    setError('#name-error', '#patient-name', name.length < 2 ? 'Please enter your full name.' : '');
    setError('#phone-error', '#patient-phone', phone.replace(/\D/g, '').length < 7 ? 'Please enter a valid phone number.' : '');
    setError('#email-error', '#patient-email', email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email address.' : '');
    if (!valid) {
      $('#form-error').textContent = 'Please check the highlighted fields.';
      $('#form-error').hidden = false;
      return;
    }
    const doc = doctorById(state.doctorId);
    const appt = {
      ref: `LUM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      doctorId: doc.id,
      doctor: doc.name,
      practice: PRACTICES[doc.practice],
      date: state.date,
      time: state.time,
      name,
      phone,
      email,
      notes: $('#patient-notes').value.trim()
    };
    const list = getAppointments();
    list.push(appt);
    saveAppointments(list);
    state.lastBooking = appt;
    showSuccess(appt);
    renderAppointments();
    renderTimes(doc, state.date);
    $('#book-status').textContent = `${appt.ref} saved in this browser — demo only.`;
  });

  $('#appt-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cancel]');
    if (!btn) return;
    const ref = btn.dataset.cancel;
    saveAppointments(getAppointments().filter((a) => a.ref !== ref));
    renderAppointments();
    if (state.doctorId) renderTimes(doctorById(state.doctorId), state.date);
    $('#book-status').textContent = `${ref} cancelled.`;
  });

  $('#book-another').addEventListener('click', () => {
    $('#booking-success').hidden = true;
    $('#appointment-form').hidden = false;
    $('#appointment-form').reset();
    [['#name-error', '#patient-name'], ['#phone-error', '#patient-phone'], ['#email-error', '#patient-email']].forEach(([errId, fieldId]) => {
      $(errId).textContent = '';
      $(fieldId).removeAttribute('aria-invalid');
    });
    $('#form-error').hidden = true;
    state.doctorId = null;
    state.date = null;
    state.time = null;
    $$('.doctor-option').forEach((o) => { o.classList.remove('is-selected'); o.querySelector('input').checked = false; });
    $('#auto-practice-value').textContent = 'Select a doctor above';
    $('#date-chips').innerHTML = '';
    $('#time-slots').innerHTML = '';
    $('#date-hint').textContent = 'Available days appear once you choose a doctor.';
    $('#time-hint').textContent = "The doctor's available times appear with your day.";
    $('#book-status').textContent = 'No payment needed to reserve.';
    updateSummary();
    updateConfirmState();
    $('.doctor-option input').focus();
  });

  $('#download-ics').addEventListener('click', () => {
    const a = state.lastBooking;
    if (!a) return;
    const d = parseKey(a.date);
    const [hh, mm] = a.time.split(':').map(Number);
    const start = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), hh - 5, mm));
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const stamp = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const esc = (s) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
    const lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lumen Clinic//Appointment//EN', 'BEGIN:VEVENT',
      `UID:${a.ref}@lumenclinic.example`, `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
      `SUMMARY:${esc(`Lumen Clinic — ${a.doctor}`)}`,
      `DESCRIPTION:${esc(`${a.practice} · Ref ${a.ref} · Demo booking`)}`,
      'LOCATION:42-B, Block F, Gulberg II, Lahore', 'END:VEVENT', 'END:VCALENDAR'
    ];
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lumen-${a.ref}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  });

  const quickSelect = $('#quick-doctor');
  quickSelect.innerHTML = DOCTORS.map((d) => `<option value="${d.id}">${d.name} — ${PRACTICES[d.practice]}</option>`).join('');
  let quickDate = null;
  let quickSlot = null;

  const refreshQuick = () => {
    const doc = doctorById(quickSelect.value);
    quickDate = upcomingDays(doc, 2)[0];
    quickSlot = null;
    const dateEl = $('#booking-date');
    dateEl.textContent = fmtDate(quickDate);
    dateEl.setAttribute('datetime', quickDate);
    $('#quick-practice').textContent = `${PRACTICES[doc.practice]} · auto-selected`;
    const open = slotStates(doc, quickDate).filter((s) => !s.disabled).map((s) => s.time).slice(0, 4);
    const slots = $('#quick-slots');
    slots.innerHTML = open.map((t) => `<button class="slot" type="button" aria-pressed="false" data-time="${t}">${t}</button>`).join('');
    const confirm = $('#booking-confirm');
    confirm.setAttribute('aria-disabled', 'true');
    confirm.textContent = 'Select a time';
    $('#booking-note').textContent = 'No payment needed to reserve.';
    slots.querySelectorAll('.slot').forEach((btn) => btn.addEventListener('click', () => {
      quickSlot = btn.dataset.time;
      slots.querySelectorAll('.slot').forEach((s) => s.setAttribute('aria-pressed', String(s === btn)));
      confirm.setAttribute('aria-disabled', 'false');
      confirm.textContent = `Continue with ${quickSlot}`;
      $('#booking-note').textContent = `${doc.name} · ${PRACTICES[doc.practice]} on ${fmtDate(quickDate)} at ${quickSlot}.`;
    }));
    confirm.onclick = () => {
      if (!quickSlot || confirm.getAttribute('aria-disabled') === 'true') return;
      setBookingSelection({ doctorId: doc.id, date: quickDate, time: quickSlot });
      $('#book-status').textContent = `${doc.name}, ${PRACTICES[doc.practice]} on ${fmtDate(quickDate)} at ${quickSlot} — add your details to confirm.`;
      $('#book').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(() => $('#patient-name').focus({ preventScroll: true }), reduce ? 0 : 600);
    };
  };
  quickSelect.addEventListener('change', refreshQuick);
  refreshQuick();

  document.addEventListener('click', (e) => {
    const bookLink = e.target.closest('[data-book-doctor]');
    if (bookLink) {
      const id = bookLink.dataset.bookDoctor;
      const doc = doctorById(id);
      setBookingSelection({ doctorId: id });
      $('#book-status').textContent = `${doc.name} selected · ${PRACTICES[doc.practice]} auto-selected. Pick a day and time.`;
      if (bookLink.tagName !== 'A') $('#book').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(() => $('#date-chips .date-chip')?.focus({ preventScroll: true }), reduce ? 0 : 600);
      return;
    }
    const filterLink = e.target.closest('a[data-filter]');
    if (filterLink) applyFilter(filterLink.dataset.filter);
  });

  updateSummary();
  updateConfirmState();
  renderAppointments();
})();
