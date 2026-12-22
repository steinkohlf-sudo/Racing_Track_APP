const express = require('express');
const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 8080;
const PIN = process.env.APP_PIN || 'iracing';
const GARAGE61_TOKEN = process.env.GARAGE61_TOKEN || '';
const GARAGE61_BASE = process.env.GARAGE61_BASE || 'https://garage61.net/api/v1/';
const DATA_DIR = path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, 'racing.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    driver TEXT NOT NULL,
    track TEXT NOT NULL,
    car TEXT NOT NULL,
    lap_ms INTEGER NOT NULL,
    lap_time TEXT NOT NULL,
    date TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS driver_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    driver TEXT NOT NULL,
    since TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS imported_laps (
    g61_id TEXT PRIMARY KEY,
    entry_id INTEGER
  );
  CREATE TABLE IF NOT EXISTS sync_state (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function parseLapTime(value) {
  if (typeof value !== 'string') return null;
  const match = value.trim().match(/^(\d+):([0-5]?\d)\.(\d{1,3})$/);
  if (!match) return null;
  const minutes = parseInt(match[1], 10);
  const seconds = parseInt(match[2], 10);
  const millis = parseInt(match[3].padEnd(3, '0'), 10);
  return minutes * 60000 + seconds * 1000 + millis;
}

function formatLapTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const millis = ms % 1000;
  return `${minutes}:${String(seconds).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
}

function isValidDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

function cleanText(value, max) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

function apiAuth(req, res, next) {
  if (req.path === '/pin') return next();
  if (req.get('x-app-pin') === PIN || req.query.pin === PIN) return next();
  return res.status(401).json({ error: 'PIN fehlt oder ist falsch' });
}

app.use('/api', apiAuth);

app.post('/api/pin', (req, res) => {
  if (req.body && req.body.pin === PIN) return res.json({ ok: true });
  return res.status(401).json({ ok: false, error: 'Falsche PIN' });
});

app.get('/api/entries', (req, res) => {
  const rows = db.prepare('SELECT * FROM entries ORDER BY date DESC, lap_ms ASC').all();
  res.json(rows);
});

app.post('/api/entries', (req, res) => {
  const driver = cleanText(req.body.driver, 60);
  const track = cleanText(req.body.track, 80);
  const car = cleanText(req.body.car, 80);
  const note = cleanText(req.body.note, 300);
  const lapMs = parseLapTime(req.body.lapTime || '');
  const date = req.body.date;

  if (!driver || !track || !car) {
    return res.status(400).json({ error: 'Fahrer, Strecke und Auto sind Pflichtfelder' });
  }
  if (lapMs === null) {
    return res.status(400).json({ error: 'Rundenzeit muss im Format m:ss.mmm sein, z. B. 1:47.325' });
  }
  if (!isValidDate(date)) {
    return res.status(400).json({ error: 'Datum muss im Format JJJJ-MM-TT sein' });
  }

  const result = db.prepare(
    'INSERT INTO entries (driver, track, car, lap_ms, lap_time, date, note) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(driver, track, car, lapMs, formatLapTime(lapMs), date, note);

  const row = db.prepare('SELECT * FROM entries WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(row);
});

app.put('/api/entries/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM entries WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Eintrag nicht gefunden' });

  const driver = cleanText(req.body.driver, 60);
  const track = cleanText(req.body.track, 80);
  const car = cleanText(req.body.car, 80);
  const note = cleanText(req.body.note, 300);
  const lapMs = parseLapTime(req.body.lapTime || '');
  const date = req.body.date;

  if (!driver || !track || !car) {
    return res.status(400).json({ error: 'Fahrer, Strecke und Auto sind Pflichtfelder' });
  }
  if (lapMs === null) {
    return res.status(400).json({ error: 'Rundenzeit muss im Format m:ss.mmm sein, z. B. 1:47.325' });
  }
  if (!isValidDate(date)) {
    return res.status(400).json({ error: 'Datum muss im Format JJJJ-MM-TT sein' });
  }

  db.prepare(
    'UPDATE entries SET driver = ?, track = ?, car = ?, lap_ms = ?, lap_time = ?, date = ?, note = ? WHERE id = ?'
  ).run(driver, track, car, lapMs, formatLapTime(lapMs), date, note, id);

  const row = db.prepare('SELECT * FROM entries WHERE id = ?').get(id);
  res.json(row);
});

app.delete('/api/entries/:id', (req, res) => {
  const id = Number(req.params.id);
  const result = db.prepare('DELETE FROM entries WHERE id = ?').run(id);
  if (result.changes === 0) return res.status(404).json({ error: 'Eintrag nicht gefunden' });
  res.json({ ok: true });
});

app.get('/api/meta', (req, res) => {
  const drivers = db.prepare('SELECT DISTINCT driver FROM entries ORDER BY driver COLLATE NOCASE').all().map(r => r.driver);
  const tracks = db.prepare('SELECT DISTINCT track FROM entries ORDER BY track COLLATE NOCASE').all().map(r => r.track);
  const cars = db.prepare('SELECT DISTINCT car FROM entries ORDER BY car COLLATE NOCASE').all().map(r => r.car);
  res.json({ drivers, tracks, cars });
});

function setCurrentDriver(driver) {
  const since = new Date().toISOString();
  db.prepare('INSERT INTO driver_log (driver, since) VALUES (?, ?)').run(driver, since);
  return { driver, since };
}

app.get('/api/current-driver', (req, res) => {
  if (req.query.driver !== undefined) {
    const driver = cleanText(String(req.query.driver), 60);
    if (!driver) return res.status(400).json({ error: 'Fahrername fehlt' });
    return res.json(setCurrentDriver(driver));
  }
  const log = db.prepare('SELECT driver, since FROM driver_log ORDER BY since DESC LIMIT 10').all();
  res.json({ driver: log.length ? log[0].driver : null, log });
});

app.post('/api/current-driver', (req, res) => {
  const driver = req.query.driver !== undefined ? cleanText(String(req.query.driver), 60) : cleanText(req.body.driver, 60);
  if (!driver) return res.status(400).json({ error: 'Fahrername fehlt' });
  res.json(setCurrentDriver(driver));
});

function getSyncState(key) {
  const row = db.prepare('SELECT value FROM sync_state WHERE key = ?').get(key);
  return row ? row.value : null;
}

function setSyncState(key, value) {
  db.prepare('INSERT INTO sync_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').run(key, value);
}

function driverForLap(startTime) {
  const log = db.prepare('SELECT driver, since FROM driver_log ORDER BY since ASC').all();
  let match = null;
  for (const row of log) {
    if (Date.parse(row.since) <= Date.parse(startTime)) match = row.driver;
    else break;
  }
  return match;
}

async function fetchG61Laps(afterIso) {
  const laps = [];
  let offset = 0;
  for (;;) {
    const url = `${GARAGE61_BASE}laps?group=none&lapTypes=1,3,4&limit=1000&offset=${offset}` + (afterIso ? `&after=${encodeURIComponent(afterIso)}` : '');
    const res = await fetch(url, { headers: { Authorization: `Bearer ${GARAGE61_TOKEN}` } });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Garage 61 antwortet mit HTTP ${res.status}: ${text.slice(0, 200)}`);
    }
    const data = await res.json();
    const items = data.items || [];
    laps.push(...items);
    offset += items.length;
    if (items.length === 0 || laps.length >= (data.total || 0)) break;
    if (offset > 20000) break;
  }
  return laps;
}

app.get('/api/sync-g61', (req, res) => {
  res.json({ configured: Boolean(GARAGE61_TOKEN), lastSync: getSyncState('lastSync') });
});

app.post('/api/sync-g61', async (req, res) => {
  if (!GARAGE61_TOKEN) {
    return res.status(400).json({ error: 'Kein Garage-61-Token konfiguriert. Bitte GARAGE61_TOKEN in der docker-compose.yml setzen.' });
  }
  try {
    const lastSync = getSyncState('lastSync');
    const afterIso = lastSync || new Date().toISOString();
    const laps = await fetchG61Laps(afterIso);

    let imported = 0;
    let considered = 0;
    for (const lap of laps) {
      considered += 1;
      if (!lap.id || !lap.lapTime || !lap.car || !lap.track) continue;
      if (db.prepare('SELECT 1 FROM imported_laps WHERE g61_id = ?').get(lap.id)) continue;

      const lapMs = Math.round(lap.lapTime * 1000);
      const track = lap.track.variant ? `${lap.track.name} - ${lap.track.variant}` : lap.track.name;
      const car = lap.car.name;
      const isPitLap = Boolean(lap.pitIn || lap.pitOut);
      const isTourist = /nordschleife/i.test(lap.track.name || '') && /tourist/i.test(lap.track.variant || '');
      if (isPitLap && !isTourist) continue;
      const driver = driverForLap(lap.startTime) || (lap.driver ? `${lap.driver.firstName || ''} ${lap.driver.lastName || ''}`.trim() : '') || 'Unbekannt';
      const lapDate = new Date(lap.startTime).toLocaleDateString('sv');

      const invalid = lap.clean === false;
      const pitTag = lap.pitIn ? ' (Pit In)' : lap.pitOut ? ' (Pit Out)' : '';
      const note = `Import: Garage 61${invalid ? ' (invalide)' : ''}${pitTag}`;
      const result = db.prepare(
        'INSERT INTO entries (driver, track, car, lap_ms, lap_time, date, note) VALUES (?, ?, ?, ?, ?, ?, ?)'
      ).run(driver, track, car, lapMs, formatLapTime(lapMs), lapDate, note);
      imported += 1;
      db.prepare('INSERT OR IGNORE INTO imported_laps (g61_id, entry_id) VALUES (?, ?)').run(lap.id, result.lastInsertRowid);
    }

    const nowIso = new Date().toISOString();
    setSyncState('lastSync', nowIso);
    res.json({ imported, considered, lastSync: nowIso });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Racing Track App laeuft auf Port ${PORT}`);
});
