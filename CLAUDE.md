# 指示書

## アーキテクチャ
- ビジネスロジックは Service に書く
- データ操作は Repository に書く
- Controller は受け取りと返却のみ行う

## テンプレート（Thymeleaf）
- CSS は外部ファイルに切り出す（テンプレートに直接書かない）
- JavaScript は外部ファイルに切り出す（テンプレートに直接書かない）
- インラインの `style` 属性・`<script>` タグはなるべく使わない

## CSS・スタイリング方針

### ビルド構成
- スタイルは SASS（SCSS）で管理し `scss/` ディレクトリに配置する
- コンパイル出力は `src/main/resources/static/css/main.css` の1ファイルに集約
- テンプレートは `main.css` のみを読み込む（複数CSS読み込み禁止）
- 開発時: `npm run dev`、本番ビルド: `npm run build`

### Bootstrap の使い方
- Bootstrap 5 を導入済み。レイアウト・汎用UIはBootstrapクラスを優先して使う
- Bootstrapクラスは必ずSCSSの `@extend` でラップして使う（テンプレートにBootstrapクラスを直書きしない）
  ```scss
  // 良い例
  .tb-btn-primary { @extend .btn; @extend .btn-primary; }

  // 悪い例（テンプレートに直書き）
  // <button class="btn btn-primary">
  ```
- 理由: クラスの変更・上書きを SCSS 一箇所に集約し、Bootstrap依存を隠蔽するため
- Bootstrapで対応できない・上書きが必要な場合は独自スタイルを追加する

### SCSS ファイルの使い分け
- `scss/_variables.scss`: カラー・サイズ等のトークン定義（Bootstrap変数上書きもここ）
- `scss/_base.scss` / `scss/_layout.scss`: 全画面共通（2画面以上で使うスタイル）
- `scss/_[画面名].scss`: 特定画面にのみ関係するスタイル
- 2画面以上で共通して使うスタイルはグローバルファイルに昇格させる
- 画面固有のスタイルをグローバルに書かない

### スコープ（スタイル干渉の防止）
- 画面別SCSSは必ずページクラス（`.page-xxx`）でラップして他画面のスタイルと干渉しないようにする
  ```scss
  // _dashboard.scss
  .page-dashboard {
    .widget { ... }
  }
  ```
- テンプレートの `<main>` に対応するページクラスを付与する
  ```html
  <main class="main page-dashboard">
  ```
- グローバルファイル（`_base.scss` / `_layout.scss`）はラップ不要

### その他
- インラインの `style` 属性は原則禁止。変数参照（`var(--xxx)`）のみ許容
- Bootstrap変数（`--bs-*` / `$bs-*`）は `_variables.scss` でプロジェクトカラーに上書きして統一する

## 全般
- アンチパターンな書き方をしない
