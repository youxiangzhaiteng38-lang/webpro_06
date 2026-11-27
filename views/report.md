## システム対象

- 銃の種類・分類
- ゲームジャンル
- 音楽

## ページ遷移

### 銃

```mermaid
stateDiagram-v2
[*] --> entry:ページ一覧
entry : /gun
entry --> /gun_kinds:銃の種類
entry --> /gun_add:銃追加
/gun_kinds --> /gun_ar:アサルトライフル
/gun_kinds --> /gun_mg:マシンガン
/gun_kinds --> /gun_smg:サブマシンガン
/gun_kinds --> /gun_sr:スナイパーライフル
/gun_ar --> /guns_ar:アサルトライフル一覧
/gun_mg --> /guns_mg:マシンガン一覧
/gun_smg --> /guns_smg:サブマシンガン一覧
/gun_sr --> /guns_sr:スナイパーライフル一覧
```

## スキーム


