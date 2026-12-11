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
entry --> /gun/:銃追加
/gun/kinds --> /gun/ar:アサルトライフル
/gun/kinds --> /gun/mg:マシンガン
/gun/kinds --> /gun/smg:サブマシンガン
/gun/kinds --> /gun/sr:スナイパーライフル
/gun/ar --> /guns/ar:アサルトライフル一覧
/gun/mg --> /guns/mg:マシンガン一覧
/gun/smg --> /guns/smg:サブマシンガン一覧
/gun/sr --> /guns/sr:スナイパーライフル一覧
```

### ゲーム

```mermaid
stateDiagram-v2
[*] --> entry:ページ一覧
entry : /game
entry --> /game/kinds:銃のジャンル
entry --> /gun/add:銃追加
/gun/kinds --> /gun/ar:アサルトライフル
/gun/kinds --> /gun/mg:マシンガン
/gun/kinds --> /gun/smg:サブマシンガン
/gun/kinds --> /gun/sr:スナイパーライフル
/gun/ar --> /guns/ar:アサルトライフル一覧
/gun/mg --> /guns/mg:マシンガン一覧
/gun/smg --> /guns/smg:サブマシンガン一覧
/gun/sr --> /guns/sr:スナイパーライフル一覧
```


## スキーム

### 銃

| 項目名 | 型 | 内容 |
|:-|:-:|-:|
|  |  |  |
| name |  | 銃名 |
| m_number |  | 型番 |
| mfr. |  | 製造元 |
