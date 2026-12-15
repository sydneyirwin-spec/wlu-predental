// ===== My Hours log =====
// Entries are saved in this browser only (localStorage). Download/upload as a CSV file to back up or move devices.
(function () {
  const KEY = 'wlPredentalHours';
  const FIELDS = ['date', 'type', 'specialty', 'hours', 'place', 'supervisor', 'notes'];
  const form = document.getElementById('hoursForm');
  if (!form) return;

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = list => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ico = n => `<svg class="ico" aria-hidden="true"><use href="images/icons.svg#i-${n}"/></svg>`;
  const fmtHours = n => (Math.round(n * 100) / 100).toString();
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  let entries = load();
  let editingId = null;

  const specialtyRow = form.querySelector('.hf-specialty');
  const syncSpecialty = () => { specialtyRow.style.display = form.type.value === 'Shadowing' ? '' : 'none'; };
  form.type.addEventListener('change', syncSpecialty);
  form.date.valueAsDate = new Date();

  function renderTotals() {
    const sum = f => entries.filter(f).reduce((a, e) => a + Number(e.hours || 0), 0);
    const shadow = sum(e => e.type === 'Shadowing');
    const general = sum(e => e.type === 'Shadowing' && e.specialty === 'General dentistry');
    const specialties = new Set(entries.filter(e => e.type === 'Shadowing' && e.specialty !== 'General dentistry').map(e => e.specialty));
    const service = sum(e => e.type === 'Dental service' || e.type === 'Other service');
    const clinical = sum(e => e.type === 'Clinical');
    const pct = shadow ? Math.round(general / shadow * 100) : 0;
    document.getElementById('totals').innerHTML = `
      <div class="stat"><div class="num">${fmtHours(shadow)}</div><div class="lbl">shadowing hours</div></div>
      <div class="stat"><div class="num">${shadow ? pct + '%' : '–'}</div><div class="lbl">of shadowing in general dentistry</div></div>
      <div class="stat"><div class="num">${specialties.size}</div><div class="lbl">specialt${specialties.size === 1 ? 'y' : 'ies'} shadowed</div></div>
      <div class="stat"><div class="num">${fmtHours(service)}</div><div class="lbl">service hours</div></div>
      <div class="stat"><div class="num">${fmtHours(clinical)}</div><div class="lbl">clinical hours</div></div>`;
  }

  function renderList() {
    const list = document.getElementById('hoursList');
    if (!entries.length) {
      list.innerHTML = `<div class="hours-empty">${ico('clock-hour-4')} No hours yet. Add your first entry above.</div>`;
      return;
    }
    const sorted = [...entries].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    list.innerHTML = sorted.map(e => `
      <div class="hour-entry">
        <div class="he-main">
          <div class="he-top"><span class="he-hours">${esc(fmtHours(Number(e.hours)))} h</span>
            <span class="pill ${e.type === 'Shadowing' ? 'opt' : 'rec'}">${esc(e.type)}${e.type === 'Shadowing' ? ' · ' + esc(e.specialty) : ''}</span>
            <span class="he-date">${esc(e.date)}</span></div>
          <div class="he-place"><strong>${esc(e.place)}</strong>${e.supervisor ? ' · ' + esc(e.supervisor) : ''}</div>
          ${e.notes ? `<div class="he-notes">${esc(e.notes).replace(/\n/g, '<br>')}</div>` : ''}
        </div>
        <div class="he-actions">
          <button type="button" data-edit="${esc(e.id)}" aria-label="Edit entry">${ico('pencil')}</button>
          <button type="button" data-del="${esc(e.id)}" aria-label="Delete entry">${ico('trash')}</button>
        </div>
      </div>`).join('');
  }

  const render = () => { renderTotals(); renderList(); };

  function resetForm() {
    editingId = null;
    form.reset();
    form.date.valueAsDate = new Date();
    document.getElementById('formTitle').textContent = 'Add hours';
    document.getElementById('saveBtn').innerHTML = `${ico('plus')} Add entry`;
    document.getElementById('cancelEdit').hidden = true;
    syncSpecialty();
  }

  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const data = Object.fromEntries(FIELDS.map(f => [f, (form[f].value || '').trim()]));
    data.hours = Number(data.hours);
    if (!(data.hours > 0 && data.hours <= 24)) { alert('Hours should be between 0.25 and 24.'); return; }
    if (data.type !== 'Shadowing') data.specialty = '';
    if (editingId) entries = entries.map(e => e.id === editingId ? { ...data, id: editingId } : e);
    else entries.push({ ...data, id: newId() });
    save(entries); render(); resetForm();
  });

  document.getElementById('cancelEdit').addEventListener('click', resetForm);

  document.getElementById('hoursList').addEventListener('click', ev => {
    const btn = ev.target.closest('button'); if (!btn) return;
    if (btn.dataset.del) {
      if (!confirm('Delete this entry?')) return;
      entries = entries.filter(e => e.id !== btn.dataset.del); save(entries); render();
      if (editingId === btn.dataset.del) resetForm();
    } else if (btn.dataset.edit) {
      const e = entries.find(x => x.id === btn.dataset.edit); if (!e) return;
      editingId = e.id;
      FIELDS.forEach(f => { if (form[f]) form[f].value = e[f] ?? ''; });
      if (!e.specialty) form.specialty.selectedIndex = 0;
      syncSpecialty();
      document.getElementById('formTitle').textContent = 'Edit entry';
      document.getElementById('saveBtn').innerHTML = `${ico('check')} Save changes`;
      document.getElementById('cancelEdit').hidden = false;
      form.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // ----- CSV download / upload -----
  const HEAD = ['Date', 'Type', 'Specialty', 'Hours', 'Place', 'Supervisor', 'Notes'];
  const csvCell = v => {
    let s = String(v ?? '');
    if (/^[=+\-@]/.test(s)) s = "'" + s;           // keep spreadsheet apps from treating text as a formula
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  document.getElementById('exportBtn').addEventListener('click', () => {
    const rows = [HEAD, ...[...entries].sort((a, b) => (a.date || '').localeCompare(b.date || ''))
      .map(e => FIELDS.map(f => e[f]))];
    const blob = new Blob([rows.map(r => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `predental-hours-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  function parseCSV(text) {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.some(x => x.trim()));
  }

  document.getElementById('importFile').addEventListener('change', async ev => {
    const file = ev.target.files[0]; ev.target.value = '';
    if (!file) return;
    const rows = parseCSV(await file.text());
    if (!rows.length || rows[0][0].trim().toLowerCase() !== 'date') { alert("That file doesn't look like a log downloaded from this page."); return; }
    const imported = rows.slice(1).map(r => {
      const e = Object.fromEntries(FIELDS.map((f, i) => [f, (r[i] || '').replace(/^'(?=[=+\-@])/, '').trim()]));
      e.hours = Number(e.hours); e.id = newId(); return e;
    }).filter(e => e.date && e.hours > 0 && e.hours <= 24);
    if (!imported.length) { alert('No entries found in that file.'); return; }
    const replace = entries.length ? confirm(`Found ${imported.length} entries.\n\nOK = replace your current log\nCancel = add them to your current log`) : true;
    entries = replace ? imported : entries.concat(imported);
    save(entries); render();
  });

  syncSpecialty();
  render();
})();
