// Mockup หน้าข้อสอบ Quiz DSSI-Pre-Test: แสดงกติกา ข้อมูลให้ดาวน์โหลด คำถาม 15 ข้อ และ cheat sheet
// ข้อมูลหน้าเว็บอยู่ใน window.QUIZ (quiz-data.js) ไม่มีเฉลย
// ช่องตอบใช้ <input class="ans" data-q="Qn"> แบบเดียวกับระบบสอบ จึงย้ายไปใช้กับระบบจริงได้
(function () {
  'use strict';
  var Q = window.QUIZ;
  var STORE = 'pretest-mockup-answers';
  var INT = /^[+-]?\d+$/;
  var saved = load();

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (e) { /* file:// บางเบราว์เซอร์ไม่ให้เก็บ */ } }

  // ---------------------------------------------------------------- หัวเรื่องและแท็บ
  document.getElementById('title').textContent = Q.title;
  document.title = Q.title + ' (mockup)';
  var tabs = document.querySelectorAll('nav.tabs button');
  Array.prototype.forEach.call(tabs, function (b) {
    b.addEventListener('click', function () {
      Array.prototype.forEach.call(tabs, function (x) { x.classList.toggle('on', x === b); });
      Array.prototype.forEach.call(document.querySelectorAll('.panel'), function (p) {
        p.classList.toggle('on', p.id === 'tab-' + b.dataset.tab);
      });
      window.scrollTo(0, 0);
    });
  });
  function openTab(name) {
    Array.prototype.forEach.call(tabs, function (b) { if (b.dataset.tab === name) b.click(); });
  }

  // ---------------------------------------------------------------- กติกา
  var rules = document.getElementById('rules');
  rules.innerHTML = Q.rules.replace(/<h3>กติกา<\/h3>/, '<h2>กติกา</h2>') +
    '<p class="note">ดาวน์โหลดข้อมูลที่แท็บ <b>ข้อมูล</b> และดูคำสั่ง pandas ที่ใช้บ่อยได้ที่แท็บ <b>Cheat sheet</b></p>';

  // ---------------------------------------------------------------- ไฟล์ข้อมูล
  var files = document.getElementById('files');
  Q.files.forEach(function (f) {
    var box = el('div', { class: 'file' });
    box.appendChild(el('div', { class: 'name' }, esc(f.name)));
    box.appendChild(el('div', { class: 'sub' }, esc(f.label) + ' · ' + f.rows.toLocaleString() + ' แถว · ' +
      f.columns.length + ' คอลัมน์ · ' + f.kb + ' KB'));
    box.appendChild(el('div', { class: 'sub' }, 'คอลัมน์: ' + f.columns.map(function (c) { return '<code>' + esc(c) + '</code>'; }).join(', ')));
    var dl = el('a', { class: 'btn', href: 'data/' + f.name, download: f.name }, 'ดาวน์โหลด');
    var pv = el('button', { class: 'btn light', type: 'button' }, 'ดู 5 แถวแรก');
    box.appendChild(dl); box.appendChild(pv);
    var wrap = el('div', { class: 'preview' });
    var t = '<table><thead><tr>' + f.columns.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
    f.head.forEach(function (r) {
      t += '<tr>' + r.map(function (c) { return c === '' ? '<td class="empty"></td>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
    });
    wrap.innerHTML = t + '</tbody></table>';
    box.appendChild(wrap);
    pv.addEventListener('click', function () {
      wrap.classList.toggle('on');
      pv.textContent = wrap.classList.contains('on') ? 'ซ่อนตัวอย่าง' : 'ดู 5 แถวแรก';
    });
    files.appendChild(box);
  });

  // ---------------------------------------------------------------- คำถาม
  var qbox = document.getElementById('questions');
  var titles = { 1: 'ส่วนที่ 1: อ่านและตรวจข้อมูลทีละตาราง', 2: 'ส่วนที่ 2: เชื่อมตาราง' };
  var sec = null, cur = 0;
  Q.questions.forEach(function (q) {
    if (q.section !== cur) {
      cur = q.section;
      sec = el('section'); sec.appendChild(el('h2', {}, titles[cur])); qbox.appendChild(sec);
    }
    var item = el('div', { class: 'q' });
    item.appendChild(el('div', {}, '<span class="no">ข้อ ' + q.no + '.</span>' + q.html));
    var row = el('div', { class: 'ansrow' });
    var id = 'Q' + q.no;
    var input = el('input', { class: 'ans', type: 'text', inputmode: 'numeric', autocomplete: 'off',
      'data-q': id, 'aria-label': 'คำตอบข้อ ' + q.no, placeholder: 'จำนวนเต็ม' });
    var btn = el('button', { class: 'btn', type: 'button' }, 'ส่ง');
    var res = el('span', { class: 'res' });
    row.appendChild(input); row.appendChild(btn); row.appendChild(res);
    item.appendChild(row);
    sec.appendChild(item);

    if (saved[id] !== undefined) { input.value = saved[id]; input.classList.add('sent'); res.textContent = 'บันทึกแล้ว'; res.className = 'res ok'; }
    function submit() {
      var v = input.value.replace(/,/g, '').trim();
      if (!INT.test(v)) {
        input.classList.add('bad'); res.className = 'res no'; res.textContent = 'ตอบเป็นจำนวนเต็มเท่านั้น (ยังไม่นับเป็นการส่ง)';
        return;
      }
      saved[id] = String(parseInt(v, 10)); save();
      input.value = saved[id];
      input.classList.remove('bad'); input.classList.add('sent');
      res.className = 'res ok'; res.textContent = 'บันทึกแล้ว (mockup ไม่ตรวจถูก/ผิด)';
      progress();
    }
    btn.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    input.addEventListener('input', function () { input.classList.remove('bad', 'sent'); res.textContent = ''; });
  });

  function progress() {
    var n = Object.keys(saved).length;
    document.getElementById('progress').textContent = 'ตอบแล้ว ' + n + '/' + Q.questions.length + ' ข้อ';
  }
  progress();

  // ---------------------------------------------------------------- ส่งออก / ล้าง
  document.getElementById('export').addEventListener('click', function () {
    var lines = ['q,answer'];
    Q.questions.forEach(function (q) { lines.push(q.no + ',' + (saved['Q' + q.no] || '')); });
    var blob = new Blob(['\ufeff' + lines.join('\n') + '\n'], { type: 'text/csv;charset=utf-8' });
    var a = el('a', { href: URL.createObjectURL(blob), download: 'answers_pretest.csv' });
    document.body.appendChild(a); a.click(); a.remove();
  });
  document.getElementById('clear').addEventListener('click', function () {
    if (!confirm('ล้างคำตอบทั้งหมดที่บันทึกไว้ในเบราว์เซอร์นี้?')) return;
    saved = {}; save(); location.reload();
  });

  // ---------------------------------------------------------------- Cheat sheet
  document.getElementById('cheat-body').innerHTML = Q.cheat;
  if (location.hash) openTab(location.hash.slice(1));     // เช่น index.html#data, index.html#cheat
})();
