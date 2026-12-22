const PIN_KEY = 'rtt_pin';
const THEME_KEY = 'rtt_theme';
const RECENT_KEY = 'rtt_recent';
let entries = [];
let editingId = null;
let sortKey = 'date';
let sortDir = 'desc';

const $ = (sel) => document.querySelector(sel);

function pinHeaders() {
  return { 'Content-Type': 'application/json', 'x-app-pin': localStorage.getItem(PIN_KEY) || '' };
}

async function api(path, options = {}) {
  const res = await fetch(path, { ...options, headers: pinHeaders() });
  if (res.status === 401) { showPinOverlay(); throw new Error('unauthorized'); }
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Unbekannter Fehler');
  return data;
}

function showPinOverlay() {
  localStorage.removeItem(PIN_KEY);
  $('#pin-overlay').classList.remove('hidden');
  $('#pin-input').value = '';
  setTimeout(() => $('#pin-input').focus(), 50);
}

async function tryPin() {
  const pin = $('#pin-input').value;
  try {
    await api('/api/pin', { method: 'POST', body: JSON.stringify({ pin }) });
  } catch {
    $('#pin-error').classList.remove('hidden');
    return;
  }
  localStorage.setItem(PIN_KEY, pin);
  $('#pin-error').classList.add('hidden');
  $('#pin-overlay').classList.add('hidden');
  await refresh();
}

function parseLapMs(text) {
  const match = text.trim().match(/^(\d+):([0-5]?\d)\.(\d{1,3})$/);
  if (!match) return null;
  return (+match[1]) * 60000 + (+match[2]) * 1000 + (+match[3].padEnd(3, '0'));
}

function formatTotalTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function trackNames() {
  return IRACING_TRACKS.flatMap(([, variants]) => variants);
}

function carNames() {
  return Object.values(IRACING_CARS).flat();
}

function recentLists() {
  let saved = { tracks: [], cars: [], drivers: [] };
  try {
    saved = JSON.parse(localStorage.getItem(RECENT_KEY)) || saved;
  } catch { }
  if (!saved.tracks.length && !saved.cars.length && !saved.drivers?.length && entries.length) {
    const byNewest = [...entries].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    saved = {
      tracks: [...new Set(byNewest.map((e) => e.track))].slice(0, 5),
      cars: [...new Set(byNewest.map((e) => e.car))].slice(0, 5),
      drivers: [...new Set(byNewest.map((e) => e.driver))].slice(0, 5),
    };
  }
  saved.drivers = saved.drivers || [];
  return saved;
}

function saveRecent(driver, track, car) {
  const saved = recentLists();
  const next = {
    tracks: [track, ...saved.tracks.filter((t) => t !== track)].slice(0, 5),
    cars: [car, ...saved.cars.filter((c) => c !== car)].slice(0, 5),
    drivers: [driver, ...saved.drivers.filter((d) => d !== driver)].slice(0, 5),
  };
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
}

function recentOptgroup(label, recent, mainPool) {
  const values = recent.filter((v) => mainPool.includes(v));
  if (!values.length) return '';
  const opts = values.map((v) => `<option>${escapeHtml(v)}</option>`).join('');
  return `<optgroup label="${escapeHtml(label)}">${opts}</optgroup>`;
}

function fillEntryTrackSelect() {
  const recent = recentLists().tracks;
  const pool = trackNames();
  const recentSet = new Set(recent.filter((v) => pool.includes(v)));
  const select = $('#entry-form').track;
  select.innerHTML = '<option value="">Bitte wählen…</option>'
    + recentOptgroup('Zuletzt benutzt', recent, pool)
    + IRACING_TRACKS.map(([venue, variants]) => {
      const remaining = variants.filter((v) => !recentSet.has(v));
      if (!remaining.length) return '';
      const opts = remaining.map((v) => `<option>${escapeHtml(v)}</option>`).join('');
      return `<optgroup label="${escapeHtml(venue)}">${opts}</optgroup>`;
    }).join('');
}

function fillEntryCarSelect() {
  const recent = recentLists().cars;
  const pool = carNames();
  const recentSet = new Set(recent.filter((v) => pool.includes(v)));
  const select = $('#entry-form').car;
  select.innerHTML = '<option value="">Bitte wählen…</option>'
    + recentOptgroup('Zuletzt benutzt', recent, pool)
    + Object.entries(IRACING_CARS).map(([group, cars]) => {
      const remaining = cars.filter((c) => !recentSet.has(c));
      if (!remaining.length) return '';
      const opts = remaining.map((c) => `<option>${escapeHtml(c)}</option>`).join('');
      return `<optgroup label="${escapeHtml(group)}">${opts}</optgroup>`;
    }).join('');
}

function fillDriverSelect() {
  const known = [...new Set(entries.map((e) => e.driver))].sort((a, b) => a.localeCompare(b, 'de'));
  const recent = recentLists().drivers.filter((d) => !known.includes(d));
  const recentSet = new Set(recent);
  const select = $('#driver-select');
  select.innerHTML = '<option value="">Bitte wählen…</option>'
    + (recent.length ? `<optgroup label="Letzte Fahrer">${recent.map((d) => `<option>${escapeHtml(d)}</option>`).join('')}</optgroup>` : '')
    + (known.length ? `<optgroup label="Alle Fahrer">${known.filter((d) => !recentSet.has(d)).map((d) => `<option>${escapeHtml(d)}</option>`).join('')}</optgroup>` : '')
    + '<option value="__new__">➕ Neuer Fahrer…</option>';
}

function fillLapWheels() {
  const form = $('#entry-form');
  form.lapMin.innerHTML = Array.from({ length: 21 }, (_, m) => `<option value="${m}">${m}</option>`).join('');
  form.lapSec.innerHTML = Array.from({ length: 60 }, (_, s) => `<option value="${s}">${String(s).padStart(2, '0')}</option>`).join('');
  form.lapMs.innerHTML = Array.from({ length: 1000 }, (_, ms) => `<option value="${ms}">${String(ms).padStart(3, '0')}</option>`).join('');
}

function setLapWheel(lapTime) {
  const parsed = parseLapMs(lapTime);
  if (parsed === null) return;
  const form = $('#entry-form');
  form.lapMin.value = Math.floor(parsed / 60000);
  form.lapSec.value = Math.floor((parsed % 60000) / 1000);
  form.lapMs.value = parsed % 1000;
}

function composedLapTime() {
  const form = $('#entry-form');
  return `${form.lapMin.value}:${String(form.lapSec.value).padStart(2, '0')}.${String(form.lapMs.value).padStart(3, '0')}`;
}

function fillSelect(select, values, allLabel) {
  const current = select.value;
  select.innerHTML = `<option value="">${allLabel}</option>` + values.map((v) => `<option>${escapeHtml(v)}</option>`).join('');
  if (values.includes(current)) select.value = current;
}

function fillFilterSelect(select, values, allLabel, recent) {
  const current = select.value;
  const recentInPool = (recent || []).filter((v) => values.includes(v));
  const recentSet = new Set(recentInPool);
  let html = `<option value="">${allLabel}</option>`;
  if (recentInPool.length) {
    html += `<optgroup label="Zuletzt benutzt">` + recentInPool.map((v) => `<option>${escapeHtml(v)}</option>`).join('') + `</optgroup>`;
  }
  html += values.filter((v) => !recentSet.has(v)).map((v) => `<option>${escapeHtml(v)}</option>`).join('');
  select.innerHTML = html;
  if ([...select.options].some((o) => o.value === current)) select.value = current;
}

function filteredEntries() {
  const driver = $('#filter-driver').value;
  const track = $('#filter-track').value;
  const car = $('#filter-car').value;
  const search = $('#filter-search').value.trim().toLowerCase();
  return entries.filter((e) => {
    if (driver && e.driver !== driver) return false;
    if (track && e.track !== track) return false;
    if (car && e.car !== car) return false;
    if (search) {
      const haystack = `${e.driver} ${e.track} ${e.car} ${e.note}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
}

function sortedEntries(list) {
  const dir = sortDir === 'asc' ? 1 : -1;
  return [...list].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
    return String(av).localeCompare(String(bv), 'de', { numeric: true }) * dir;
  });
}

function renderStats() {
  const list = filteredEntries();
  const total = list.length;
  const best = total ? list.reduce((min, e) => (e.lap_ms < min.lap_ms ? e : min)) : null;
  const totalTime = list.reduce((sum, e) => sum + e.lap_ms, 0);
  const driverCount = new Set(list.map((e) => e.driver)).size;
  $('#stats').innerHTML = `
    <div class="stat"><div class="stat-value">${total}</div><div class="stat-label">Runden im Filter</div></div>
    <div class="stat"><div class="stat-value">${best ? best.lap_time : '–'}</div><div class="stat-label">Bestzeit (${best ? best.driver : '–'})</div></div>
    <div class="stat"><div class="stat-value">${formatTotalTime(totalTime)}</div><div class="stat-label">Gesamte Fahrzeit</div></div>
    <div class="stat"><div class="stat-value">${driverCount}</div><div class="stat-label">Fahrer aktiv</div></div>`;
}

function renderMeta() {
  const drivers = [...new Set(entries.map((e) => e.driver))].sort((a, b) => a.localeCompare(b, 'de'));
  const tracks = [...new Set([...trackNames(), ...entries.map((e) => e.track)])].sort((a, b) => a.localeCompare(b, 'de'));
  const cars = [...new Set([...carNames(), ...entries.map((e) => e.car)])].sort((a, b) => a.localeCompare(b, 'de'));
  const recent = recentLists();
  fillSelect($('#filter-driver'), drivers, 'Alle Fahrer');
  fillFilterSelect($('#filter-track'), tracks, 'Alle Strecken', recent.tracks);
  fillFilterSelect($('#filter-car'), cars, 'Alle Autos', recent.cars);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderTable() {
  const list = sortedEntries(filteredEntries());
  const bestPerTrack = {};
  for (const e of list) {
    if (!(e.track in bestPerTrack) || e.lap_ms < bestPerTrack[e.track]) bestPerTrack[e.track] = e.lap_ms;
  }

  document.querySelectorAll('#dashboard th[data-key]').forEach((th) => {
    th.classList.toggle('sorted-asc', th.dataset.key === sortKey && sortDir === 'asc');
    th.classList.toggle('sorted-desc', th.dataset.key === sortKey && sortDir === 'desc');
  });

  $('#table-body').innerHTML = list.map((e) => {
    const isBest = bestPerTrack[e.track] === e.lap_ms;
    const bestCount = list.filter((x) => x.track === e.track && x.lap_ms === e.lap_ms).length;
    const badge = isBest && bestCount === 1 ? '<span class="best-badge">🏆 Bestzeit</span>' : '';
    const invalidBadge = typeof e.note === 'string' && e.note.includes('(invalide)') ? '<span class="invalid-badge">⚠️ invalide</span>' : '';
    const pitBadge = typeof e.note === 'string' && e.note.includes('(Pit In)') ? '<span class="pit-badge">🅿️ Pit In</span>'
      : typeof e.note === 'string' && e.note.includes('(Pit Out)') ? '<span class="pit-badge">🅿️ Pit Out</span>' : '';
    return `
      <tr data-id="${e.id}" class="${isBest ? 'best-lap' : ''}">
        <td>${escapeHtml(e.driver)}</td>
        <td>${escapeHtml(e.track)}</td>
        <td>${escapeHtml(e.car)}</td>
        <td class="lap-cell">${escapeHtml(e.lap_time)}${badge}</td>
        <td>${escapeHtml(e.date)}</td>
        <td class="note-cell">${escapeHtml(e.note)}${invalidBadge}${pitBadge}</td>
        <td class="row-actions">
          <button class="btn btn-ghost btn-small" data-action="edit">✏️</button>
          <button class="btn btn-danger btn-small" data-action="delete">🗑️</button>
        </td>
      </tr>`;
  }).join('');

  $('#empty-state').classList.toggle('hidden', list.length > 0);
}

function render() {
  renderStats();
  renderTable();
}

async function refresh() {
  entries = await api('/api/entries');
  renderMeta();
  render();
}

function ensureOption(select, value) {
  if (!value) return;
  if (![...select.options].some((o) => o.value === value)) {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = value;
    select.appendChild(opt);
  }
}

function openForm() {
  fillDriverSelect();
  fillEntryTrackSelect();
  fillEntryCarSelect();
  $('#driver-new-field').classList.add('hidden');
  $('#form-overlay').classList.remove('hidden');
  setTimeout(() => $('#driver-select').focus(), 50);
}

function closeForm() {
  $('#form-overlay').classList.add('hidden');
  resetForm();
}

function resetForm() {
  editingId = null;
  $('#entry-form').reset();
  const form = $('#entry-form');
  form.lapMin.value = 1;
  form.lapSec.value = 0;
  form.lapMs.value = 0;
  $('#driver-new-field').classList.add('hidden');
  form.date.value = new Date().toISOString().slice(0, 10);
  $('#form-title').textContent = 'Neue Rundenzeit eintragen';
  $('#submit-btn').textContent = 'Speichern';
  $('#cancel-edit-btn').classList.add('hidden');
  $('#form-error').classList.add('hidden');
}

function startEdit(id) {
  const entry = entries.find((e) => e.id === id);
  if (!entry) return;
  editingId = id;
  openForm();
  const form = $('#entry-form');
  ensureOption(form.driverSelect, entry.driver);
  ensureOption(form.track, entry.track);
  ensureOption(form.car, entry.car);
  form.driverSelect.value = entry.driver;
  form.track.value = entry.track;
  form.car.value = entry.car;
  setLapWheel(entry.lap_time);
  form.date.value = entry.date;
  form.note.value = entry.note;
  $('#driver-new-field').classList.add('hidden');
  $('#form-title').textContent = 'Eintrag bearbeiten';
  $('#submit-btn').textContent = 'Änderungen speichern';
  $('#cancel-edit-btn').classList.remove('hidden');
}

async function submitForm(event) {
  event.preventDefault();
  const form = $('#entry-form');
  let driver;
  if (form.driverSelect.value === '__new__') {
    driver = form.driverNew.value.trim();
    if (!driver) {
      $('#form-error').textContent = 'Bitte einen Namen für den neuen Fahrer eingeben.';
      $('#form-error').classList.remove('hidden');
      return;
    }
  } else {
    driver = form.driverSelect.value;
  }
  const payload = {
    driver,
    track: form.track.value,
    car: form.car.value,
    lapTime: composedLapTime(),
    date: form.date.value,
    note: form.note.value,
  };
  if (!driver || !payload.track || !payload.car) {
    $('#form-error').textContent = 'Bitte Fahrer, Strecke und Auto auswählen.';
    $('#form-error').classList.remove('hidden');
    return;
  }
  try {
    if (editingId) {
      await api(`/api/entries/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await api('/api/entries', { method: 'POST', body: JSON.stringify(payload) });
    }
    saveRecent(payload.driver, payload.track, payload.car);
    closeForm();
    await refresh();
  } catch (err) {
    if (err.message === 'unauthorized') return;
    $('#form-error').textContent = err.message;
    $('#form-error').classList.remove('hidden');
  }
}

async function deleteEntry(id) {
  const entry = entries.find((e) => e.id === id);
  if (!confirm(`Eintrag löschen?\n${entry.driver} – ${entry.track} – ${entry.lap_time}`)) return;
  try {
    await api(`/api/entries/${id}`, { method: 'DELETE' });
    if (editingId === id) resetForm();
    await refresh();
  } catch (err) {
    if (err.message !== 'unauthorized') alert(err.message);
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#theme-btn').textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
}

async function loadCurrentDriver() {
  const data = await api('/api/current-driver');
  const select = $('#current-driver-select');
  const known = [...new Set(entries.map((e) => e.driver))].sort((a, b) => a.localeCompare(b, 'de'));
  const options = known.filter((d) => d !== data.driver);
  select.innerHTML = (data.driver ? `<option>${escapeHtml(data.driver)}</option>` : '<option value="">– bitte wählen –</option>')
    + options.map((d) => `<option>${escapeHtml(d)}</option>`).join('')
    + '<option value="__new__">➕ Anderer Fahrer…</option>';
}

async function setCurrentDriver(driver) {
  await api('/api/current-driver', { method: 'POST', body: JSON.stringify({ driver }) });
  await loadCurrentDriver();
}

async function runSync() {
  const status = $('#sync-status');
  status.textContent = 'Sync läuft…';
  try {
    const result = await api('/api/sync-g61', { method: 'POST' });
    status.textContent = `Zuletzt: ${new Date(result.lastSync).toLocaleString('de-DE')} · ${result.imported} neue Zeiten aus ${result.considered} Runden`;
    await refresh();
  } catch (err) {
    if (err.message === 'unauthorized') return;
    status.textContent = `Fehler: ${err.message}`;
  }
}

$('#pin-submit').addEventListener('click', tryPin);
$('#pin-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') tryPin(); });
$('#lock-btn').addEventListener('click', showPinOverlay);
$('#theme-btn').addEventListener('click', toggleTheme);
$('#open-form-btn').addEventListener('click', openForm);
$('#close-form-btn').addEventListener('click', closeForm);
$('#cancel-edit-btn').addEventListener('click', closeForm);
$('#form-overlay').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeForm(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#form-overlay').classList.contains('hidden')) closeForm();
});
$('#entry-form').addEventListener('submit', submitForm);
$('#filter-driver').addEventListener('change', render);
$('#filter-track').addEventListener('change', render);
$('#filter-car').addEventListener('change', render);
$('#filter-search').addEventListener('input', render);

document.querySelectorAll('#dashboard th[data-key]').forEach((th) => {
  th.addEventListener('click', () => {
    const key = th.dataset.key;
    if (sortKey === key) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = key;
      sortDir = key === 'date' ? 'desc' : 'asc';
    }
    render();
  });
});

$('#table-body').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = Number(btn.closest('tr').dataset.id);
  if (btn.dataset.action === 'edit') startEdit(id);
  if (btn.dataset.action === 'delete') deleteEntry(id);
});

$('#driver-select').addEventListener('change', () => {
  const isNew = $('#driver-select').value === '__new__';
  $('#driver-new-field').classList.toggle('hidden', !isNew);
  if (isNew) setTimeout(() => $('#driver-new').focus(), 50);
});

$('#current-driver-select').addEventListener('change', async () => {
  const select = $('#current-driver-select');
  if (select.value === '__new__') {
    const name = prompt('Name des Fahrers:');
    if (!name || !name.trim()) { await loadCurrentDriver(); return; }
    await setCurrentDriver(name.trim());
    return;
  }
  if (select.value) await setCurrentDriver(select.value);
});

$('#sync-btn').addEventListener('click', runSync);

(async function init() {
  initTheme();
  fillLapWheels();
  $('#entry-form').lapMin.value = 1;
  $('#entry-form').lapSec.value = 0;
  $('#entry-form').lapMs.value = 0;
  $('#entry-form').date.value = new Date().toISOString().slice(0, 10);
  if (!localStorage.getItem(PIN_KEY)) { showPinOverlay(); return; }
  try {
    await refresh();
    await loadCurrentDriver();
    const syncInfo = await api('/api/sync-g61');
    if (!syncInfo.configured) {
      $('#sync-btn').disabled = true;
      $('#sync-btn').title = 'Erst GARAGE61_TOKEN in der docker-compose.yml setzen';
      $('#sync-status').textContent = 'Sync inaktiv (kein Token konfiguriert)';
    } else if (syncInfo.lastSync) {
      $('#sync-status').textContent = `Letzter Sync: ${new Date(syncInfo.lastSync).toLocaleString('de-DE')}`;
    }
  } catch {
    showPinOverlay();
  }
})();
