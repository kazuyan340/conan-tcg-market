const partnerOf = col => CARD_DATA.find(c => c.card_type === 'パートナー' && c.color === col && /^P/.test(String(c.card_id))).card_id;
await scen('白紙: CPUが空のデッキ設定でも1ターン動いて終わる(エラーなし)', async () => {
  setup({ active: 'opponent', partner: partnerOf('青'), case: '1254', oppPartner: partnerOf('白'), oppCase: '1261', self: { field: [], hand: ['0100'], evidence: [false, false, false] }, opp: { file: 5, hand: ['0100', '0092'], field: [], evidence: [false, false] } });
  window.cpuPlayer.startOnline({ id: 'smoke', name: 'smoke', cards: [] }, 'control');
  const t0 = Date.now();
  while (Date.now() - t0 < 40000 && match.turn.activeSide === 'opponent') await sleep(700);
  return { ok: match.turn.activeSide !== 'opponent', note: 'turn=' + match.turn.turnNumber + ' events=' + match.events.filter(e => e.side === 'opponent').map(e => e.type).join(',') };
});
