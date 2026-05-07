# ディレクトリ設計（仮）

## 全体方針

monorepoで設計する。具体的な構造は以下。

```
 apps/
  frontend/
  backend/

packages/
  shared-types/
  game-core/
```

appsには実際に動くアプリを、packagesにはimportする型やゲームシステムの共通ライブラリを格納する。
