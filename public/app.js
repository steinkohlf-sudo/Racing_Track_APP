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
  let saved = { tracks: [], cars: [] };
  try {
    saved = JSON.parse(localStorage.getItem(RECENT_KEY)) || saved;
  } catch { }
  if (!saved.tracks.length && !saved.cars.length && entries.length) {
    const byNewest = [...entries].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    saved = {
      tracks: [...new Set(byNewest.map((e) => e.track))].slice(0, 5),
      cars: [...new Set(byNewest.map((e) => e.car))].slice(0, 5),
    };
  }
  return saved;
}

function saveRecent(track, car) {
  const saved = recentLists();
  const next = {
    tracks: [track, ...saved.tracks.filter((t) => t !== track)].slice(0, 5),
    cars: [car, ...saved.cars.filter((c) => c !== car)].slice(0, 5),
  };
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
}

function recentOptgroup(recent, mainPool) {
  const values = recent.filter((v) => mainPool.includes(v));
  if (!values.length) return '';
  const opts = values.map((v) => `<option>${escapeHtml(v)}</option>`).join('');
  return `<optgroup label="Zuletzt benutzt">${opts}</optgroup>`;
}

function fillEntryTrackSelect() {
  const recent = recentLists().tracks;
  const pool = trackNames();
  const recentSet = new Set(recent.filter((v) => pool.includes(v)));
  const select = $('#entry-form').track;
  select.innerHTML = '<option value="">Bitte wählen…</option>'
    + recentOptgroup(recent, pool)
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
    + recentOptgroup(recent, pool)
    + Object.entries(IRACING_CARS).map(([group, cars]) => {
      const remaining = cars.filter((c) => !recentSet.has(c));
      if (!remaining.length) return '';
      const opts = remaining.map((c) => `<option>${escapeHtml(c)}</option>`).join('');
      return `<optgroup label="${escapeHtml(group)}">${opts}</optgroup>`;
    }).join('');
}

function fillSelect(select, values, allLabel) {
  const current = select.value;
  select.innerHTML = `<option value="">${allLabel}</option>` + values.map((v) => `<option>${escapeHtml(v)}</option>`).join('');
  if (values.includes(current)) select.value = current;
}

function fillDatalist(id, values) {
  $(id).innerHTML = values.map((v) => `<option>${escapeHtml(v)}</option>`).join('');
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
  fillSelect($('#filter-driver'), drivers, 'Alle Fahrer');
  fillSelect($('#filter-track'), tracks, 'Alle Strecken');
  fillSelect($('#filter-car'), cars, 'Alle Autos');
  fillDatalist('#driver-list', drivers);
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
    return `
      <tr data-id="${e.id}" class="${isBest ? 'best-lap' : ''}">
        <td>${escapeHtml(e.driver)}</td>
        <td>${escapeHtml(e.track)}</td>
        <td>${escapeHtml(e.car)}</td>
        <td class="lap-cell">${escapeHtml(e.lap_time)}${badge}</td>
        <td>${escapeHtml(e.date)}</td>
        <td class="note-cell">${escapeHtml(e.note)}</td>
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
  fillEntryTrackSelect();
  fillEntryCarSelect();
  $('#form-overlay').classList.remove('hidden');
  setTimeout(() => $('#entry-form').driver.focus(), 50);
}

function closeForm() {
  $('#form-overlay').classList.add('hidden');
  resetForm();
}

function resetForm() {
  editingId = null;
  $('#entry-form').reset();
  $('#entry-form').date.value = new Date().toISOString().slice(0, 10);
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
  ensureOption(form.track, entry.track);
  ensureOption(form.car, entry.car);
  form.driver.value = entry.driver;
  form.track.value = entry.track;
  form.car.value = entry.car;
  form.lapTime.value = entry.lap_time;
  form.date.value = entry.date;
  form.note.value = entry.note;
  $('#form-title').textContent = 'Eintrag bearbeiten';
  $('#submit-btn').textContent = 'Änderungen speichern';
  $('#cancel-edit-btn').classList.remove('hidden');
}

async function submitForm(event) {
  event.preventDefault();
  const form = $('#entry-form');
  const payload = {
    driver: form.driver.value,
    track: form.track.value,
    car: form.car.value,
    lapTime: form.lapTime.value,
    date: form.date.value,
    note: form.note.value,
  };
  if (parseLapMs(payload.lapTime) === null) {
    $('#form-error').textContent = 'Rundenzeit muss im Format m:ss.mmm sein, z. B. 1:47.325';
    $('#form-error').classList.remove('hidden');
    return;
  }
  try {
    if (editingId) {
      await api(`/api/entries/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await api('/api/entries', { method: 'POST', body: JSON.stringify(payload) });
    }
    saveRecent(payload.track, payload.car);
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

(async function init() {
  initTheme();
  fillEntryTrackSelect();
  fillEntryCarSelect();
  $('#entry-form').date.value = new Date().toISOString().slice(0, 10);
  if (!localStorage.getItem(PIN_KEY)) { showPinOverlay(); return; }
  try {
    await refresh();
  } catch {
    showPinOverlay();
  }
})();
