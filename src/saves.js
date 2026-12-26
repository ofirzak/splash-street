// Saved games, one for each child who plays. They are kept in this browser straight away and, when the game runs as a Claude artifact,
// also in the viewer's own private storage there, so a game started on the computer can go on on the tablet.
const KEY = 'splash-street-1', MAX = 12, SETTLE = 60000;
export const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const store = (o) => { try { localStorage.setItem(KEY, JSON.stringify({ ...read(), ...o })); } catch { /* storage may be off */ } };
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export class Saves {
  // each game: { id, name, at (when it was saved), set (level, topics, hero…), save (what the game needs to go on), up (has reached the account) }
  constructor(changed) {
    this.changed = changed; this.cloud = null; this.busy = new Map(); const old = read(); this.all = Array.isArray(old.games) ? old.games : [];
    if (old.save) { this.all.push({ id: id(), name: '', at: Date.now(), set: {}, save: old.save }); store({ save: null }); this.keep(); } // from before games had names
    this.sort();
  }
  sort() { this.all.sort((a, b) => b.at - a.at); }
  keep() { this.sort(); store({ games: this.all }); }
  get(id) { return this.all.find(g => g.id === id); }
  get names() { return [...new Set(this.all.map(g => g.name).filter(Boolean))]; }
  fresh(name) { return { id: id(), name, at: 0, set: {}, save: null }; }
  put(game) { game.at = Date.now(); if (!this.get(game.id)) this.all.push(game); this.keep(); for (const g of this.all.slice(MAX)) this.remove(g.id); this.push(game.id); }
  remove(id) { this.all = this.all.filter(g => g.id !== id); this.keep(); this.push(id); }
  // One write at a time for each game: a newer state waits for the running write, and only the last one is sent.
  async push(id) {
    if (!this.cloud) return; if (this.busy.has(id)) { this.busy.set(id, true); return; } this.busy.set(id, false);
    try { do { this.busy.set(id, false); const g = this.get(id), ref = this.cloud.doc(id); if (g) { const { up, ...body } = g; await ref.set(JSON.parse(JSON.stringify(body))); g.up = true; this.keep(); } else await ref.delete(); } while (this.busy.get(id)); }
    catch (e) { console.info('Saved in this browser only for now:', e?.code || e); } finally { this.busy.delete(id); }
  }
  async connect() {
    try {
      const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]), me = await user?.id(); if (!db || !me) return;
      const col = db.collection(`data/users/${me}/lists/saves`); this.cloud = col;
      col.onSnapshot(s => { if (!s.metadata.fromCache && !s.metadata.hasPendingWrites) this.merge(s.docs.map(d => ({ ...d.data(), id: d.id }))); }, () => { this.cloud = null; });
    } catch (e) { console.info('Saving in this browser only:', e?.code || e); }
  }
  merge(there) { // the newer copy of each game wins; a game that had reached the account and is gone from it was deleted on another device
    let news = false; const seen = new Set();
    for (const c of there) { if (!c.save || !(c.at > 0)) continue; seen.add(c.id); if (this.busy.has(c.id)) continue; const g = this.get(c.id); if (!g) { this.all.push({ ...structuredClone(c), up: true }); news = true; } else if (c.at > g.at) { Object.assign(g, structuredClone(c), { up: true }); news = true; } else if (g.at > c.at) this.push(c.id); else g.up = true; }
    for (const g of [...this.all]) if (!seen.has(g.id) && !this.busy.has(g.id)) { if (!g.up) this.push(g.id); else if (Date.now() - g.at > SETTLE) { this.all = this.all.filter(x => x !== g); news = true; } }
    this.keep(); if (news) this.changed();
  }
}
