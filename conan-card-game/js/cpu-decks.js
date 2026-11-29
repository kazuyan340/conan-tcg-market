// CPU対戦で、右側(CPU)が使えるデッキ(友達用の配布版にも入る)。
// かずやんが作ったデッキと、その使い方を Claude Code に伝えて、デッキごとにここへ足していく(AIの動かし方は js/cpu-cards.js)。
// 形は、デッキ作成で保存したデッキ1つ分と同じ: { id, name, partnerCardId, caseCardId, cards: [{ id, qty }] }
// registered: 登録日(例 '2026.11.13')。デッキ選択の下に薄灰色で出る。
// aiType: このデッキのAIタイプ(control / aggro / midrange)。省略すると、対戦画面で選んだタイプ。
window.CPU_PRESET_DECKS = [
  // 公式デッキコード GGX5Leclx(パートナー: 服部平次 緑 / 事件: 外交官殺人事件 青,緑)。AIタイプ: コントロール。戦い方はこれから登録
  { id: 'cpu-GGX5Leclx', name: '緑服部平次', registered: '2026.11.30', aiType: 'hattori',   // コントロール(服部平次): マリガンは Lv2,4,5,7,8(Lv4の代わりに2枚目のLv2でもギリOK)
    partnerCardId: 2416, caseCardId: 2569,
    cards: [{ id: 53, qty: 3 },{ id: 62, qty: 2 },{ id: 713, qty: 3 },{ id: 959, qty: 2 },{ id: 1531, qty: 2 },{ id: 1534, qty: 3 },{ id: 1756, qty: 3 },{ id: 2391, qty: 3 },{ id: 2395, qty: 2 },{ id: 2418, qty: 2 },{ id: 2420, qty: 3 },{ id: 2432, qty: 2 },{ id: 2563, qty: 3 },{ id: 2891, qty: 3 },{ id: 914, qty: 2 },{ id: 1161, qty: 2 }] },
];
