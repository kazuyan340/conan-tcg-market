const cid = id => CARD_DATA.find(c => c.id === id).card_id;
const partnerOf = col => CARD_DATA.find(c => c.card_type === 'パートナー' && c.color === col && /^P/.test(String(c.card_id))).card_id;
async function mull(handIds) {
  setup({ active: 'self', partner: partnerOf('青'), case: '1254', oppPartner: partnerOf('緑'), oppCase: '1261', self: { field: [], hand: ['0100'], evidence: [false, false, false] }, opp: { file: 5, hand: handIds.map(cid), field: [], evidence: [false, false] } });
  window.cpuPlayer.startOnline({ id: 'm', name: 'm', aiType: 'hattori', cards: [] }, null);
  const ret = window.cpuPlayer.mulliganReturnUids();
  return match.opponent.hand.filter(c => !ret.includes(c.uid)).map(c => CARD_BY_ID.get(c.cardId).level).sort().join(',');
}
// 2,4,5,7,8 → 全部残す
await scen('マリガン: 2,4,5,7,8は全部残す', async () => { const r = await mull([53, 1161, 1756, 713, 2418]); return { ok: r === '2,4,5,7,8', note: r }; });
// 2,2,5,7,8(Lv4なし)→ 2枚目のLv2をギリ残す
await scen('マリガン: Lv4が無ければ2枚目のLv2も残す', async () => { const r = await mull([53, 1534, 1756, 713, 2418]); return { ok: r === '2,2,5,7,8', note: r }; });
// 2,2,4,5,7 → Lv4が有るので余りのLv2は返す
await scen('マリガン: Lv4が有れば余ったLv2は返す', async () => { const r = await mull([53, 1534, 1161, 1756, 713]); return { ok: r === '2,4,5,7', note: r }; });
