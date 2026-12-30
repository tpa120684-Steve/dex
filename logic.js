// 엑셀과 같은 규칙으로 사용 여부를 계산합니다.
function compute(data, accounts, climbs) {
  const accName = {}, order = {};
  accounts.forEach((a, i) => { accName[a.id] = a.name; order[a.id] = i; });
  const list = Object.values(climbs)
    .filter(c => c.a in accName)
    .sort((x, y) => order[x.a] - order[y.a] || x.f - y.f);
  const dexUse = {}, inputUse = {};
  for (const c of list) {
    for (const name of c.m) {
      if (!name) continue;
      const where = accName[c.a] + ' ' + c.f + '층';
      (inputUse[name] = inputUse[name] || []).push(where);
      for (const d of (data.map[name] || [])) (dexUse[d] = dexUse[d] || []).push(where + (d === name ? '' : ' (전단계)'));
    }
  }
  const dex = data.dex.map(x => ({ ...x, where: dexUse[x.n] || [] }));
  const forms = data.forms.map(x => ({ ...x, where: x.g.flatMap(g => inputUse[g] || []) }));
  const du = dex.filter(x => x.where.length).length;
  const fu = forms.filter(x => x.where.length).length;
  const picks = dex.filter(x => !x.where.length && !x.v.trim()).length + forms.length - fu;
  return {
    dex, forms,
    dash: [dex.length, du, dex.length - du, forms.length, fu, forms.length - fu, picks, Math.ceil(picks / 6), Math.ceil(picks / 66)]
  };
}
if (typeof module !== 'undefined') module.exports = compute;
