# 設計

- 取得元を tse-price-db の `data/history/<5桁コード>.json` に変更し、直近の終値を使う
- `jquants-client.ts` を削除し、`tse-price-db-client.ts` を追加する(関数名と戻り値の型は同じ)
- `priceSource` は `tse-price-db` とする。DBスキーマの変更はない
- 影響範囲: 株価の同期処理、銘柄詳細の表示ラベル、`.env.example`、`docs/`
