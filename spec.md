# 開発者用仕様書(仮)


## 銃

### データ構造

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
| name | 文字列 | 銃名 |
| m_number | 文字列 | 型番 |
| mfr. | 文字列 | 製造元 |
| type | 文字列 | 銃種 |
| id | 数字 | 銃id |

### ページ遷移図

```mermaid
stateDiagram-v2
[*] --> entry:ページ一覧
entry : /gun
entry --> /gun/：number:銃の種類
entry --> /gun/delete/:削除
/gun/：number --> /gun/edit/：number:編集
/gun/edit/：number --> /gun/update/：number:更新
entry --> /gun/create:新規登録
```

### 　リソースの機能の詳細

| リソース名 | メソッド | 機能 | 操作後の表示・遷移 |
|:--|:--:|:--|:--|
| `/gun` | GET | 登録されている銃の一覧を表示する。各銃の詳細、新規登録、削除のページへのリンクを表示する。 | 各リンク先へ遷移する。 |
| `/gun/:number` | GET | 指定されたIDの銃について、銃名、型番、製造元、銃種、IDを表示する。編集ページへのリンクを表示する。 | 編集リンクから編集ページへ遷移する。 |
| `/gun/create` | GET | 銃名、型番、製造元、銃種を入力する新規登録フォームを表示する。 | 登録ボタンで同じURLにPOSTする。 |
| `/gun/create` | POST | フォームの入力値を受け取り、新しい銃データを変数内に追加する。IDには既存データと重複しない値を割り当てる。 | 成功後、登録した銃の詳細ページへ遷移する。 |
| `/gun/edit/:number` | GET | 指定された銃の現在の値を入力済みにした編集フォームを表示する。 | 更新ボタンで `/gun/update/:number` にPOSTする。 |
| `/gun/update/:number` | POST | 指定された銃のデータをフォームの入力値で更新する。IDは変更しない。 | 成功後、更新した銃の詳細ページへ遷移する。 |
| `/gun/delete/` | GET | 削除対象の銃を選択するページを表示する。 | 対象を選び、削除ボタンで `/gun/delete/:number` にPOSTする。 |
| `/gun/delete/:number` | POST | 指定された銃のデータを変数内から削除する。 | 成功後、一覧ページ `/gun` を表示する。 |

## ゲーム

### データ構造

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
| name | 文字列 | ゲーム名 |
| maker | 文字列 | 開発元 |
| type | 文字列 | ジャンル |
| housuu(仮) | 数字 | 販売本数 |
| id | 数字 | ゲームid |


### ページ遷移図

```mermaid
stateDiagram-v2
[*] --> entry:一覧
entry : /game
entry --> /game/：number:詳細表示
entry --> /game/create:新規登録
entry --> /game/delete/:削除
/game/：number --> /game/edit/：number:編集
/game/edit/：number --> /game/update/：number:更新

```

### 　リソースの機能の詳細

## 音楽

### データ構造

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
| name | 文字列 | 曲名 |
| time | 数字 | 演奏時間 |
| composer | 文字列 | 作曲者 |
| type | 文字列 | ジャンル |
| id | 数字 | 曲id |

### ページ遷移図

```mermaid
stateDiagram-v2
[*] --> entry:一覧
entry : /music
entry --> /music/：number:詳細表示
entry --> /music/create:新規登録
entry --> /music/delete/:削除
/music/：number --> /music/edit/：number:編集
/music/edit/：number --> /music/update/：number:更新
```


### 　リソースの機能の詳細
