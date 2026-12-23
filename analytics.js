// The visitor total at the foot of the page. A plain script, independent of the app bundle; it fails silently. Opened projects are counted by src/july/site/work.js.
fetch('https://mallikarjun.goatcounter.com/counter/TOTAL.json').then(r => r.ok ? r.json() : null).then(data => {
  const note = document.querySelector('#visitors'); if (!data?.count || !note) return;
  note.textContent = `Visitors ${data.count}`; note.hidden = false;
}).catch(() => {});
