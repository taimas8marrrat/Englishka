/* Saved voice recordings (IndexedDB). They stay on this phone and are not part of the JSON backup. */
window.Recordings = (() => {
  const open = () => new Promise((ok, no) => {
    const q = indexedDB.open('englishka-rec', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('r', { keyPath: 'id' });
    q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error);
  });
  async function run(mode, fn) {
    const db = await open();
    return new Promise((ok, no) => {
      const tx = db.transaction('r', mode), out = fn(tx.objectStore('r'));
      tx.oncomplete = () => { db.close(); ok(out && out.result); }; tx.onerror = () => { db.close(); no(tx.error); };
    });
  }
  const list = async () => (await run('readonly', s => s.getAll())).sort((a, b) => b.id - a.id);
  const remove = id => run('readwrite', s => s.delete(id));
  async function add(item) {
    await run('readwrite', s => s.put(item));
    for (const old of (await list()).slice(30)) await remove(old.id);
  }
  return { add, list, remove };
})();
