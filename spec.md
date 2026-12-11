# 開発者用仕様書(仮)


## 銃

### データ構造

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
| name | 文字列 | 銃名 |
| m_number | 文字列 | 型番 |
| mfr. | 文字列 | 製造元 |
| type | 文字列 | ジャンル |
| id | 数字 | 銃id |

### ページ遷移図

```mermaid
stateDiagram-v2
[*] --> entry:ページ一覧
entry : /gun
entry --> /gun/kinds:銃の種類
entry --> /gun/delete/:削除
/gun/kinds --> /gun/ar:アサルトライフル一覧
/gun/kinds --> /gun/mg:マシンガン一覧
/gun/kinds --> /gun/smg:サブマシンガン一覧
/gun/kinds --> /gun/sr:スナイパーライフル一覧
/gun/ar --> /gun/：number:詳細表示
/gun/mg --> /gun/：number:詳細表示
/gun/smg --> /gun/：number:詳細表示
/gun/sr --> /gun/：number:詳細表示
/gun/：number --> /gun/edit/：number:編集
/gun/edit/：number --> /gun/update/：number:更新
entry --> /gun/create:新規登録
```

### 　リソースの機能の詳細

| リソース名 | メソッド | 機能 |
|:-|:-:|-:|
| /gun | get | ページの先頭．各銃種の一覧・新規登録・編集・削除のページのリンクを載せている　 |
| / |  |  |
|  |  |  |
|  |  |  |


## ゲーム


## 音楽