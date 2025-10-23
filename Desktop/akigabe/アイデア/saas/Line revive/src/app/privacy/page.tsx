export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">プライバシーポリシー</h1>
          
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-6">
              最終更新日: 2024年1月1日
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. 基本方針</h2>
              <p className="text-gray-700 mb-4">
                LINE Revive（以下「当サービス」）は、ユーザーの個人情報を適切に保護することを重要な責務と考え、
                以下のプライバシーポリシーに従って個人情報を取り扱います。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. 収集する情報</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">2.1 ユーザー情報</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>LINEユーザーID</li>
                    <li>表示名</li>
                    <li>プロフィール画像URL（提供された場合）</li>
                    <li>同意状況</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">2.2 利用状況情報</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>メッセージ送信履歴</li>
                    <li>アクティビティログ</li>
                    <li>サービス利用状況</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. 情報の利用目的</h2>
              <p className="text-gray-700 mb-4">
                収集した情報は、以下の目的でのみ利用します：
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>休眠顧客の分析と特定</li>
                <li>適切な頻度でのメッセージ送信</li>
                <li>サービスの改善と最適化</li>
                <li>同意管理と配信停止の処理</li>
                <li>不正利用の防止</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. 情報の共有</h2>
              <p className="text-gray-700 mb-4">
                当サービスは、以下の場合を除き、ユーザーの個人情報を第三者と共有することはありません：
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>ユーザーの明示的な同意がある場合</li>
                <li>法令に基づく開示が必要な場合</li>
                <li>生命、身体または財産の保護のために必要な場合</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. データの保存期間</h2>
              <p className="text-gray-700 mb-4">
                ユーザー情報は、サービスの提供に必要な期間のみ保存されます。
                アカウント削除または配信停止の申し出があった場合は、合理的な期間内にデータを削除します。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. データの保護</h2>
              <p className="text-gray-700 mb-4">
                当サービスは、ユーザーの個人情報を適切に保護するため、以下の措置を講じています：
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>SSL/TLS暗号化による通信の保護</li>
                <li>アクセス制限と監査ログの記録</li>
                <li>定期的なセキュリティ監査</li>
                <li>従業員への教育とトレーニング</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. ユーザーの権利</h2>
              <p className="text-gray-700 mb-4">
                ユーザーは以下の権利を有します：
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>個人情報の開示請求</li>
                <li>個人情報の訂正・削除請求</li>
                <li>同意の撤回</li>
                <li>データポータビリティの行使</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. お問い合わせ</h2>
              <p className="text-gray-700 mb-4">
                プライバシーポリシーに関するご質問やご相談は、以下までお問い合わせください：
              </p>
              <div className="bg-gray-100 rounded-lg p-4">
                <p className="text-gray-700">
                  <strong>LINE Revive プライバシー担当</strong><br />
                  Email: privacy@line-revive.com<br />
                  受付時間: 平日 9:00-18:00
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. ポリシーの変更</h2>
              <p className="text-gray-700 mb-4">
                当サービスは、必要に応じて本プライバシーポリシーを変更する場合があります。
                重要な変更がある場合は、サービス内で通知いたします。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
