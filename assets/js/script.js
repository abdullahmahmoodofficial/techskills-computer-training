/*
 * TechSkills Computer Training Center — Website #20 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, courses, schedule,
 * enrollment, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: enrollments show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Course filter by category (courses page) ------------------------ */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 8 courses — monthly fee shown, certificate included.'
            : 'Showing ' + shown + ' course' + (shown === 1 ? '' : 's') +
              ' — monthly fee shown, certificate included.';
        }
      });
    });
  }

  /* --- Certificate verification checker (courses page) ----------------- */
  // Demo register: a real center would check this against its own records.
  var CERTS = {
    'TS-2026-1042': 'Ayesha Khan — Web Development (6 months), completed October 2026, Grade A.',
    'TS-2026-0871': 'Muhammad Ali — Graphic Design (4 months), completed September 2026, Grade A+.',
    'TS-2026-1204': 'Zainab Fatima — Python Programming (4 months), completed November 2026, Grade A.'
  };
  var certForm = $('certForm'), certResult = $('certResult');
  if (certForm && certResult) {
    certForm.addEventListener('submit', function (e) {
      e.preventDefault();
      certResult.textContent = '';
      var id = $('certId').value.trim().toUpperCase();
      if (!id) {
        certResult.className = 'success show';
        certResult.style.borderColor = '#d97706';
        certResult.textContent = 'Please enter a certificate ID first, e.g. TS-2026-1042.';
        return;
      }
      if (!/^TS-\d{4}-\d{4}$/.test(id)) {
        certResult.className = 'success show';
        certResult.style.borderColor = '#d97706';
        certResult.textContent = 'That ID does not look right — TechSkills certificate IDs look like TS-2026-1042. Please check the ID and try again.';
        return;
      }
      var found = CERTS[id];
      certResult.className = 'success show';
      var b = document.createElement('b');
      if (found) {
        certResult.style.borderColor = '#22a06b';
        b.textContent = '✅ Verified — ' + id + ' is a genuine TechSkills certificate. ';
        certResult.appendChild(b);
        certResult.appendChild(document.createTextNode(found));
      } else {
        certResult.style.borderColor = '#d97706';
        b.textContent = '⚠️ No record found for ' + id + '. ';
        certResult.appendChild(b);
        certResult.appendChild(document.createTextNode('If you believe this is a genuine certificate, please call the center on 0300 456 7890 and we will check it for you.'));
      }
    });
  }

  /* --- Enrollment form + live fee estimate + reference + WhatsApp ----- */
  var course = $('course'), batch = $('batch'), plan = $('plan'), startMonth = $('startMonth');
  var stuName = $('stuName'), phone = $('phone');
  var sumCourse = $('sumCourse'), sumBatch = $('sumBatch'), sumPlan = $('sumPlan');
  var sumStart = $('sumStart'), sumTotal = $('sumTotal');
  if (course && plan) {
    var lastRef = '';
    function fmtMonth(v) {
      if (!v) return 'Next batch';
      var parts = v.split('-');
      var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      return months[Number(parts[1]) - 1] + ' ' + parts[0];
    }
    function update() {
      var opt = course.options[course.selectedIndex];
      var monthly = Number(course.value);
      var months = Number(opt.getAttribute('data-months') || 1);
      var total = monthly * months;
      var isFull = plan.value === 'full';
      if (isFull) total = Math.round(total * 0.9);
      if (sumCourse) sumCourse.textContent = opt.getAttribute('data-label') + ' (' + months + ' months)';
      if (sumBatch && batch) sumBatch.textContent = batch.value;
      if (sumPlan) sumPlan.textContent = isFull ? 'Full course — 10% off' : 'Monthly — Rs. ' + monthly.toLocaleString('en-PK') + '/month';
      if (sumStart && startMonth) sumStart.textContent = fmtMonth(startMonth.value);
      if (sumTotal) sumTotal.textContent = 'Rs. ' + total.toLocaleString('en-PK') + (isFull ? ' (full course)' : ' total');
    }
    [course, batch, plan, startMonth].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    update();

    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var enrollForm = $('enrollForm');
    if (enrollForm) enrollForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!stuName.value.trim() || !phone.value.trim()) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your name and mobile number, then confirm again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'TS-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      lastRef = ref;
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Enrollment request received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + stuName.value.trim() + '! You are enrolled for '));
      box.appendChild(msgEl('b', sumCourse.textContent));
      box.appendChild(msgText(' in the '));
      box.appendChild(msgEl('b', batch.value));
      box.appendChild(msgText(' batch, starting '));
      box.appendChild(msgEl('b', sumStart.textContent));
      box.appendChild(msgText('. Payment: '));
      box.appendChild(msgEl('b', sumPlan.textContent));
      box.appendChild(msgText('. Total fee: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText('. Your enrollment reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' shortly to confirm your seat. For questions, call '));
      var callLink = msgEl('a'); callLink.href = 'tel:+923004567890';
      callLink.appendChild(msgEl('b', '0300 456 7890'));
      box.appendChild(callLink);
      box.appendChild(msgText('.'));
      if (waWrap && waLink) {
        var msg = 'Hello TechSkills! I would like to confirm my enrollment ' + ref + ': ' +
          stuName.value.trim() + ' — ' + sumCourse.textContent +
          ', ' + batch.value + ' batch, starting ' + sumStart.textContent +
          '. Payment: ' + sumPlan.textContent + '. Total fee: ' + sumTotal.textContent + '.';
        waLink.href = 'https://wa.me/923004567890?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during center hours. For admissions, call 0300 456 7890.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Center Open Now" only during the center's own ---- */
  /* opening hours (see the hours table); otherwise closed. Times are    */
  /* minutes after midnight: 9:00=540, 20:00=1200, Fri break 13:00=780   */
  /* to 15:00=900. Sunday closed.                                        */
  function centerOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return false;                                // Sunday closed
    if (dow === 5) return within(540, 780) || within(900, 1200); // Friday 9–1 and 3–8
    return within(540, 1200);                                   // Mon–Thu & Sat 9:00 AM – 8:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = centerOpenAt(new Date());
      statusTitle.textContent = open ? 'Center Open Now' : 'Center Closed — Admissions Open';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
