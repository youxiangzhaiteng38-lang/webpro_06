## システム対象

- 銃の種類・分類
- ゲーム
- 音楽

## ページ遷移

### 銃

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

### ゲーム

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

### 音楽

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


## スキーム

### 銃

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
| name | 文字列 | 銃名 |
| m_number | 文字列 | 型番 |
| mfr. | 文字列 | 製造元 |
| type | 文字列 | ジャンル |
| id | 数字 | 銃id |

### ゲーム

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
| name | 文字列 | ゲーム名 |
| maker | 文字列 | 開発元 |
| type | 文字列 | ジャンル |
| housuu(仮) | 数字 | 販売本数 |
| id | 数字 | ゲームid |


### 音楽

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
|  |  |  |
| name | 文字列 | 曲名 |
| time | 数字 | 演奏時間 |
| mfr. | 文字列 | 作曲者 |
| type | 文字列 | ジャンル |
| id | 数字 | 銃id |
