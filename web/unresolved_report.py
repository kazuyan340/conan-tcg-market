"""各価格スクレイパーが「出品はあり価格も付いているのに、DBのカード1枚に
特定できなかった商品」を data/unresolved_raw/{site}.json に書き出すための
共通ヘルパー。通常の価格取得(sync_prices)の副産物として書き出すので、
このためだけに追加でサイトへアクセスすることはない。

build_unresolved_report.py がこれら各サイトの生データをまとめて、DB照会で
候補カードの画像等を補完した上で、管理ページ(admin-unofficial-cards.html)が
読み込む web/site/data/unresolved-shop-items.json を作る。

管理ページでは、候補が複数あるカードについて商品ページの画像を見てユーザーが
「これは実はこのカード」と手動で選べる(候補ピッカー)。選択結果はブラウザの
localStorageに保存され、エクスポートしたJSONをこのリポジトリの
manual_resolutions.jsonに追記することで、各スクレイパーのresolve_candidate()
が最優先で使う「手動確定リスト」になる。キーは商品ページURL(同じ型番+レアリティ
で複数出品があっても、出品ごとに一意)。
"""
import json
from pathlib import Path

UNRESOLVED_DIR = Path(__file__).parent / "site" / "data" / "unresolved_raw"
MANUAL_RESOLUTIONS_PATH = Path(__file__).parent / "manual_resolutions.json"


def write_unresolved(site: str, entries: list[dict]) -> None:
    """entriesの各要素は {"raw_key": str, "rarity": str|None, "price": int, "hint": str,
    "product_url": str|None, ...} 。
    """
    UNRESOLVED_DIR.mkdir(parents=True, exist_ok=True)
    path = UNRESOLVED_DIR / f"{site}.json"
    path.write_text(json.dumps(entries, ensure_ascii=False, indent=1), encoding="utf-8")


def load_manual_resolutions() -> dict[str, int]:
    """商品ページURL -> cards.id の手動確定マップを読み込む。ファイルが無ければ
    空の辞書を返す(このリポジトリではオプトインの仕組みなので、無くても正常動作する)。
    """
    if not MANUAL_RESOLUTIONS_PATH.exists():
        return {}
    data = json.loads(MANUAL_RESOLUTIONS_PATH.read_text(encoding="utf-8"))
    return {entry["product_url"]: entry["card_id"] for entry in data if entry.get("product_url")}


def load_same_card_decisions() -> dict[frozenset[int], bool]:
    """候補カードの組(cards.idの集合) -> 同じカードかどうか、を読み込む。

    見る角度で絵柄が変わるカードのように、公式データでは複数件でも実物は1枚という
    ものがある。管理ページで「同じカード」「別のカード」を選んだ結果が
    manual_resolutions.jsonに type="same_card" の要素として入る。
    同じ組が複数回あれば後のものを優先する。
    """
    if not MANUAL_RESOLUTIONS_PATH.exists():
        return {}
    data = json.loads(MANUAL_RESOLUTIONS_PATH.read_text(encoding="utf-8"))
    return {
        frozenset(entry["card_ids"]): bool(entry["same"])
        for entry in data if entry.get("type") == "same_card"
    }


def expand_same_card(card_pk: int | None, candidates: list[int], decisions: dict[frozenset[int], bool]) -> list[int]:
    """出品1件の価格を付けるcards.idのリストを返す(特定できなければ空リスト)。

    「同じカード」と登録された組なら、その全件に同じ価格を付ける。
    """
    ids = {card_pk} if card_pk is not None else set(candidates)
    if ids:
        for group, same in decisions.items():
            if same and ids <= group:
                return sorted(group)
    return [card_pk] if card_pk is not None else []
