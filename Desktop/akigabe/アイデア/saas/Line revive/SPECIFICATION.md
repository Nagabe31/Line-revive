# LINE Revive - システム仕様書

## 📋 プロジェクト概要

### プロジェクト名
LINE Revive - 休眠顧客復活SaaS

### バージョン
v0.5.0

### 目的
LINE内完結型の休眠顧客復活サービス。同意取得から丁寧なフォローまで、すべてLINEで完結し、店舗オーナーが休眠顧客を効果的に復活させる。

## 🎯 システム要件

### 機能要件

#### 1. ユーザー管理
- **対象ユーザー**: 店舗オーナー・管理者
- **認証方式**: LINE LIFF認証
- **ユーザー情報**: LINEユーザーID、表示名、プロフィール画像

#### 2. 顧客データ管理
- **CSV取込機能**: 顧客アクティビティデータの一括取込
- **データ形式**: user_id, activity, timestamp
- **対応形式**: UTF-8, カンマ区切り, 引用符対応
- **日付形式**: ISO形式、和暦形式（令和○年○月○日）

#### 3. 休眠分析機能
- **休眠判定**: 重み付きスコアによる判定
- **業種別設定**: サロン、塾、飲食、小売、一般
- **閾値設定**: 業種に応じた休眠判定閾値
- **推奨アクション**: 送信推奨、要確認、スキップ

#### 4. 同意管理
- **同意取得**: LIFFアプリケーションでの明示的同意
- **同意状況**: 同意済み、拒否、未回答
- **配信停止**: いつでも停止可能
- **同意履歴**: 同意・拒否の履歴管理

#### 5. メッセージ送信
- **送信方式**: LINE Messaging API
- **メッセージタイプ**: テキスト、テンプレート
- **送信制限**: 日次上限、月次上限
- **送信履歴**: 送信結果の記録と管理

#### 6. 安全機能
- **送信見積り**: 事前の送信数・費用見積り
- **制限管理**: 送信上限の自動チェック
- **オプトアウト**: 全メッセージに配信停止案内
- **監査ログ**: 送信履歴の詳細記録

### 非機能要件

#### 1. パフォーマンス
- **レスポンス時間**: 3秒以内
- **同時接続数**: 100ユーザー
- **データ処理**: CSV 10,000件を30秒以内で処理

#### 2. 可用性
- **稼働率**: 99.5%以上
- **メンテナンス**: 月1回、深夜時間帯

#### 3. セキュリティ
- **通信暗号化**: SSL/TLS
- **データ保護**: 個人情報の適切な管理
- **アクセス制御**: 認証・認可の実装

#### 4. 互換性
- **ブラウザ**: Chrome, Safari, Firefox（最新版）
- **デバイス**: スマートフォン、タブレット、PC
- **LINE**: LIFF対応環境

## 🏗️ システム構成

### アーキテクチャ
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   LINE Client   │    │   LIFF App      │    │   Web Browser   │
│                 │    │                 │    │                 │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          │                      │                      │
┌─────────▼──────────────────────▼──────────────────────▼───────┐
│                    LINE Revive SaaS                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │   Frontend  │  │   Backend   │  │   Database  │          │
│  │  (Next.js)  │  │   (API)     │  │  (SQLite)   │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└─────────────────────────────────────────────────────────────┘
          │                      │                      │
          │                      │                      │
┌─────────▼───────┐    ┌─────────▼───────┐    ┌─────────▼───────┐
│ LINE Messaging  │    │   LIFF SDK      │    │   File Storage  │
│      API        │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 技術スタック

#### Frontend
- **フレームワーク**: Next.js 14
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **UIコンポーネント**: カスタムコンポーネント

#### Backend
- **ランタイム**: Node.js
- **API**: Next.js API Routes
- **認証**: LINE LIFF
- **外部API**: LINE Messaging API

#### データベース
- **開発環境**: SQLite
- **本番環境**: PostgreSQL（予定）
- **ORM**: Prisma（予定）

#### 外部サービス
- **LINE LIFF**: ユーザー認証・プロファイル取得
- **LINE Messaging API**: メッセージ送信
- **ファイルストレージ**: CSVファイル処理

## 📊 データモデル

### 1. ユーザー（Users）
```typescript
interface User {
  id: string
  lineUserId: string
  displayName: string
  pictureUrl?: string
  createdAt: string
  updatedAt: string
}
```

### 2. 同意管理（Consents）
```typescript
interface Consent {
  id: string
  userId: string
  consent: boolean
  timestamp: string
  source: 'liff' | 'manual' | 'csv'
}
```

### 3. 顧客アクティビティ（CustomerActivities）
```typescript
interface CustomerActivity {
  id: string
  userId: string
  activity: 'reply' | 'visit' | 'click' | 'receive'
  timestamp: string
  metadata?: Record<string, any>
}
```

### 4. 送信履歴（MessageHistory）
```typescript
interface MessageHistory {
  id: string
  userIds: string[]
  message: string
  messageType: 'text' | 'template'
  timestamp: string
  successCount: number
  failureCount: number
  errors: string[]
}
```

### 5. 休眠分析結果（DormantAnalysis）
```typescript
interface DormantAnalysis {
  userId: string
  score: number
  isDormant: boolean
  lastActivity?: string
  activityCount: number
  recommendation: 'send' | 'skip' | 'verify'
}
```

## 🔄 処理フロー

### 1. ユーザー登録フロー
```
1. LINE LIFFアプリ起動
2. LIFF認証
3. プロファイル情報取得
4. ユーザー情報保存
5. ダッシュボード表示
```

### 2. CSV取込フロー
```
1. CSVファイル選択
2. ファイル形式検証
3. データパース
4. アクティビティデータ保存
5. 休眠分析実行
6. 結果表示
```

### 3. 休眠分析フロー
```
1. ユーザー別アクティビティ集計
2. 重み付きスコア計算
3. 業種別閾値適用
4. 休眠判定実行
5. 推奨アクション決定
6. 結果保存・表示
```

### 4. 同意取得フロー
```
1. LIFFアプリ起動
2. 同意画面表示
3. ユーザー選択（同意/拒否）
4. 同意状況保存
5. 結果画面表示
```

### 5. メッセージ送信フロー
```
1. 送信対象選択
2. 送信見積り計算
3. メッセージ作成
4. 送信制限チェック
5. メッセージ送信実行
6. 送信結果記録
```

## 🛡️ セキュリティ仕様

### 1. 認証・認可
- **LIFF認証**: LINEユーザーIDによる認証
- **セッション管理**: JWT トークン（予定）
- **アクセス制御**: ユーザー単位のデータ分離

### 2. データ保護
- **暗号化**: 通信はSSL/TLS、保存データはAES-256（予定）
- **個人情報**: 最小化の原則、目的外利用禁止
- **データ削除**: アカウント削除時の完全削除

### 3. 入力検証
- **CSV検証**: ファイル形式、文字エンコーディング
- **API検証**: リクエストデータのバリデーション
- **XSS対策**: 入力値のサニタイズ

### 4. 監査・ログ
- **アクセスログ**: ユーザーアクションの記録
- **送信ログ**: メッセージ送信の詳細記録
- **エラーログ**: システムエラーの記録

## 📱 UI/UX仕様

### 1. レスポンシブデザイン
- **スマートフォン**: 320px〜768px
- **タブレット**: 768px〜1024px
- **PC**: 1024px以上

### 2. カラーパレット
- **プライマリ**: LINE Green (#00C300)
- **セカンダリ**: Light Green (#7ED321)
- **テキスト**: Gray 900 (#111827)
- **背景**: Gray 50 (#F9FAFB)

### 3. フォント
- **日本語**: システムフォント（Hiragino Sans, Yu Gothic）
- **英語**: Inter
- **サイズ**: 12px〜48px（レスポンシブ）

### 4. アクセシビリティ
- **WCAG 2.1 AA準拠**
- **キーボードナビゲーション対応**
- **スクリーンリーダー対応**

## 🔧 API仕様

### 1. 同意管理API

#### POST /api/consent
```typescript
// リクエスト
{
  userId: string
  displayName: string
  consent: boolean
}

// レスポンス
{
  success: boolean
  message: string
  data?: {
    userId: string
    consent: boolean
  }
}
```

#### GET /api/consent
```typescript
// クエリパラメータ
?userId=string

// レスポンス
{
  success: boolean
  data: Consent | Consent[]
}
```

### 2. メッセージ送信API

#### POST /api/message
```typescript
// リクエスト
{
  userIds: string[]
  message: string
  messageType: 'text' | 'template'
  templateData?: {
    altText: string
    template: object
  }
}

// レスポンス
{
  success: boolean
  message: string
  data: {
    id: string
    totalSent: number
    totalFailed: number
    errors: string[]
  }
}
```

#### GET /api/message
```typescript
// クエリパラメータ
?limit=number

// レスポンス
{
  success: boolean
  data: MessageHistory[]
}
```

### 3. 送信見積りAPI

#### POST /api/message/estimate
```typescript
// リクエスト
{
  userIds: string[]
}

// レスポンス
{
  success: boolean
  data: {
    requestedCount: number
    remainingQuota: number
    canSend: boolean
    estimatedCost: number
  }
}
```

## 📊 休眠スコア仕様

### 1. アクティビティ重み
```typescript
const ACTIVITY_WEIGHTS = {
  reply: 1.0,        // 返信
  visit: 0.8,        // 来店/購入
  click: 0.5,        // クリック
  receive: 0.2,      // 受信のみ
}
```

### 2. 減衰計算
```typescript
// 30日減衰
const decay = Math.exp(-daysAgo / 30)
const score = weight * decay
```

### 3. 業種別閾値
```typescript
const INDUSTRY_THRESHOLDS = {
  salon: 0.25,       // サロン（頻繁な来店）
  school: 0.35,      // 塾・学校（定期的な利用）
  restaurant: 0.3,   // 飲食（一般的）
  retail: 0.3,       // 小売（一般的）
  default: 0.3       // デフォルト
}
```

### 4. 推奨アクション
- **send**: 休眠だが過去にアクティビティあり → 送信推奨
- **verify**: 休眠でアクティビティなし → 要確認
- **skip**: アクティブ → スキップ

## 💰 料金仕様

### 1. 料金プラン
- **Starter**: 月額4,280円（月100通まで）
- **Pro**: 月額8,580円（月500通まで）
- **追加送信**: 100通あたり550円
- **初期セットアップ**: 5,500円

### 2. 送信制限
- **日次制限**: Proプランで500通/日
- **月次制限**: プランに応じた上限
- **超過時**: 自動停止、翌月予約

### 3. 課金方式
- **月額課金**: 月初に自動課金
- **従量課金**: 超過分は翌月請求
- **決済方法**: LINE Pay、クレジットカード

## 🚀 デプロイ仕様

### 1. 開発環境
- **ホスティング**: Vercel
- **データベース**: SQLite（ローカル）
- **環境変数**: .env.local

### 2. 本番環境（予定）
- **ホスティング**: AWS / Google Cloud
- **データベース**: PostgreSQL
- **CDN**: CloudFront
- **監視**: CloudWatch

### 3. CI/CD
- **GitHub Actions**: 自動テスト・デプロイ
- **ブランチ戦略**: main, develop, feature
- **デプロイ**: 自動デプロイ（mainブランチ）

## 📋 テスト仕様

### 1. 単体テスト
- **フロントエンド**: Jest + React Testing Library
- **バックエンド**: Jest + Supertest
- **カバレッジ**: 80%以上

### 2. 統合テスト
- **API**: エンドポイント間の連携テスト
- **データベース**: データの整合性テスト
- **外部API**: LINE API連携テスト

### 3. E2Eテスト
- **Playwright**: ユーザーフローの自動テスト
- **シナリオ**: 登録→CSV取込→送信→確認

## 📚 ドキュメント仕様

### 1. API仕様書
- **OpenAPI 3.0**: Swagger UI
- **エンドポイント**: 全APIの詳細仕様
- **サンプル**: リクエスト・レスポンス例

### 2. ユーザーマニュアル
- **操作手順**: ステップバイステップガイド
- **FAQ**: よくある質問と回答
- **トラブルシューティング**: 問題解決ガイド

### 3. 開発者ドキュメント
- **セットアップガイド**: 開発環境構築
- **アーキテクチャ**: システム設計詳細
- **コントリビューション**: 開発参加ガイド

## 🔄 運用仕様

### 1. 監視・アラート
- **システム監視**: CPU、メモリ、ディスク使用率
- **アプリケーション監視**: レスポンス時間、エラー率
- **ビジネス監視**: 送信数、成功率、収益

### 2. バックアップ
- **データベース**: 日次フルバックアップ
- **ファイル**: CSVファイルの保存
- **設定**: 環境設定のバックアップ

### 3. メンテナンス
- **定期メンテナンス**: 月1回、深夜時間帯
- **緊急メンテナンス**: 24時間以内の対応
- **通知**: ユーザーへの事前通知

---

**最終更新**: 2024年1月1日  
**バージョン**: v0.5.0  
**作成者**: LINE Revive開発チーム
