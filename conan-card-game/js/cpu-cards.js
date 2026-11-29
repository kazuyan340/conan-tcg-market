// CPUのカード別の動かし方。デッキに入れたカードを増やすたびに、ここへ1枚ずつ足していく。
// 書いていないカードは、js/cpu-player.js の汎用の動き(レベルの高い順に出す・「する」を選ぶ・先頭を選ぶ)になる。
//
// キーはカードID(card_id。例: '0393')。値に書ける項目(すべて省略可):
//   playScore(ctx)         手札から出す優先度(大きいほど先に出す。負なら出さない)。ctx = { card, hand, field, foeField, turn }
//   choose(ctx, items)     このカードの効果で開く選択画面での選び方。選ぶキーの配列を返す(返さなければ汎用)。
//                          ctx = { sourceCardId, hint, min, max }  items = 選べる候補 [{ key, label, cardId }]
//   noAction: true         このキャラではアクションしない(推理だけする)
//   noReason: true         このキャラでは推理しない
// 例:
//   '0393': { playScore: c => 10 },                                  // ウォッカは最優先で出す
//   '0365': { choose: (ctx, items) => items.filter(i => i.key === 'yes').map(i => i.key) },
window.CPU_CARD_RULES = {
};

// AIタイプ(対戦画面の「CPU対戦(仮)」で選ぶ)。タイプごとに、マリガンと動きの傾向を変える。
//   mulligan.levelTiers   優先度①〜⑤を、キャラのレベルで書く([[2],[4],[6],[8],[7]] なら ①Lv2 ②Lv4 ③Lv6 ④Lv8 ⑤Lv7)
//   mulligan.priorities   優先度①〜⑤を、card_id で書く(書いたら levelTiers より優先)。例: [['0085'], ['0393'], ['0365', '0473'], ['0602'], ['0823']]
//   attackUnwinnable      勝てない相手(APが上)のスリープキャラにもアクションするか(アグロは true)
//   reasonFirst           アクションより推理(証拠集め)を優先するか
// マリガンの考え方: https://note.com/kessy456/n/nc27da5360327
//   ルール1: ①があれば、手札の①〜⑤を各1枚残す
//   ルール2: ①がなく、②があり、③〜⑤が1枚以上あれば、優先度の高い2枚を残す
//   ルール3: ④以下しかなければ、全部引き直す
//   ルール4: 上記以外は、最も優先度の高い1枚を残す
window.CPU_AI_TYPES = {
  control: {   // コントロール: 先攻の理想の初手は Lv2,4,6,8,7 のキャラ1枚ずつ(1〜4ターン目に出すカードがそろう)
    label: 'コントロール',
    mulligan: { priorities: [], levelTiers: [[2], [4], [6], [8], [7]] },
    attackUnwinnable: false, reasonFirst: false,
  },
  hattori: {   // コントロール(緑服部平次デッキ用): 理想の初手は Lv2,4,5,7,8 のキャラ1枚ずつ。Lv4が無ければ2枚目のLv2でもギリOK
    label: 'コントロール(服部平次)',
    mulligan: { priorities: [], levelTiers: [[2], [4], [5], [7], [8]], fillIn: { 2: [1] } },
    attackUnwinnable: false, reasonFirst: false,
  },
  aggro: {     // アグロ: 軽いキャラを早く並べて殴る(仮の値。デッキに合わせて直す)
    label: 'アグロ',
    mulligan: { priorities: [], levelTiers: [[2], [3], [4], [5], [6]] },
    attackUnwinnable: true, reasonFirst: false,
  },
  midrange: {  // ミッドレンジ: 中くらいのキャラで場を作る(仮の値。デッキに合わせて直す)
    label: 'ミッドレンジ',
    mulligan: { priorities: [], levelTiers: [[2], [4], [5], [6], [7]] },
    attackUnwinnable: false, reasonFirst: false,
  },
};
