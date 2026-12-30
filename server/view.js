'use strict';
/* 按座位裁剪：不该看的内容在这里就去掉，根本不会发到那台手机上 */
function viewFor(S, uid) {
  const solo = !S.mp, all = S.seats.R.concat(S.seats.B), over = S.stage === 'over', watch = solo && all.every(s => s.ai);
  let T = null, i = -1;
  if (solo) for (const t of ['R', 'B']) { const k = S.seats[t].findIndex(s => !s.ai); if (k >= 0) { T = t; i = k; } }
  else for (const t of ['R', 'B']) { const k = S.seats[t].findIndex(s => s.uid === uid); if (k >= 0) { T = t; i = k; } }
  const see = t => over || watch || T === t;
  const v = { ...S, st: '' };
  delete v.study; delete v.seen; delete v.was;
  v.words = { R: see('R') ? S.words.R : [], B: see('B') ? S.words.B : [] };
  v.log = S.log.map(x => (see(x.team) ? x : { ...x, note: '', dwhy: '' }));
  const c = S.cur;
  if (c) {
    const open = over || watch || S.step === 'reveal', enc = T === S.turn && i === (S.round - 1) % S.seats[S.turn].length;
    v.cur = { ...c, code: open || enc ? c.code : null, dec: open ? c.dec : null, int: open ? c.int : null, note: open && see(S.turn) ? c.note : '', dwhy: open && see(S.turn) ? c.dwhy : '' };
    delete v.cur.ix;
  }
  return v;
}
module.exports = { viewFor };
