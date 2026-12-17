const express = require('express');
const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 8080;
const PIN = process.env.APP_PIN || 'iracing';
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
  if (req.get('x-app-pin') === PIN) return next();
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

app.listen(PORT, () => {
  console.log(`Racing Track App laeuft auf Port ${PORT}`);
});
