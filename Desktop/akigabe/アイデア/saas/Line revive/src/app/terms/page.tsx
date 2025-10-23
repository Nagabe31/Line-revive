export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">利用規約</h1>
          
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-6">
              最終更新日: 2024年1月1日
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第1条（適用）</h2>
              <p className="text-gray-700 mb-4">
                本利用規約（以下「本規約」）は、LINE Revive（以下「当サービス」）の利用条件を定めるものです。
                ユーザーは、本規約に同意の上、当サービスをご利用ください。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第2条（定義）</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-700 mb-2">
                    <strong>「当サービス」</strong>とは、LINE Reviveが提供する休眠顧客復活サービスを指します。
                  </p>
                </div>
                <div>
                  <p className="text-gray-700 mb-2">
                    <strong>「ユーザー」</strong>とは、当サービスを利用する個人または法人を指します。
                  </p>
                </div>
                <div>
                  <p className="text-gray-700 mb-2">
                    <strong>「休眠顧客」</strong>とは、一定期間以上アクティビティがない顧客を指します。
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第3条（サービス内容）</h2>
              <p className="text-gray-700 mb-4">
                当サービスは、以下の機能を提供します：
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>CSVファイルからの顧客データ取込</li>
                <li>休眠顧客の分析と特定</li>
                <li>同意管理システム</li>
                <li>LINE Messaging APIを利用したメッセージ送信</li>
                <li>送信履歴の管理と分析</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第4条（利用開始）</h2>
              <p className="text-gray-700 mb-4">
                ユーザーは、以下の手順で当サービスを利用開始できます：
              </p>
              <ol className="list-decimal list-inside text-gray-700 space-y-1">
                <li>LINE LIFFアプリケーションでの同意取得</li>
                <li>CSVファイルのアップロード</li>
                <li>休眠顧客の分析実行</li>
                <li>メッセージ送信の実行</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第5条（料金）</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">5.1 料金プラン</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Starterプラン: 月額4,280円（月100通まで）</li>
                    <li>Proプラン: 月額8,580円（月500通まで）</li>
                    <li>追加送信: 100通あたり550円</li>
                    <li>初期セットアップ: 5,500円</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">5.2 支払い方法</h3>
                  <p className="text-gray-700">
                    料金は、LINE Payまたは指定する決済方法により支払います。
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第6条（禁止事項）</h2>
              <p className="text-gray-700 mb-4">
                ユーザーは、以下の行為を行ってはいけません：
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>法令または公序良俗に違反する行為</li>
                <li>犯罪行為に関連する行為</li>
                <li>当サービスの内容等、当サービスに含まれる著作権、商標権ほか知的財産権を侵害する行為</li>
                <li>当サービス、ほかのユーザー、またはその他第三者のサーバーまたはネットワークの機能を破壊したり、妨害したりする行為</li>
                <li>当サービスの運営を妨害するおそれのある行為</li>
                <li>不正アクセスをし、またはこれを試みる行為</li>
                <li>他のユーザーに関する個人情報等を収集または蓄積する行為</li>
                <li>不当な目的を持って当サービスを利用する行為</li>
                <li>当サービスの他のユーザーまたはその他の第三者に不利益、損害、不快感を与える行為</li>
                <li>その他、当サービスが不適切と判断する行為</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第7条（同意管理）</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">7.1 同意の取得</h3>
                  <p className="text-gray-700">
                    当サービスは、LINE LIFFアプリケーションを通じて、ユーザーから明示的な同意を取得します。
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">7.2 配信停止</h3>
                  <p className="text-gray-700">
                    ユーザーは、いつでも配信停止を申し出ることができます。
                    配信停止の申し出があった場合は、速やかに処理します。
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第8条（免責事項）</h2>
              <p className="text-gray-700 mb-4">
                当サービスは、以下の事項について責任を負いません：
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>当サービスの利用により生じた損害</li>
                <li>ユーザー間またはユーザーと第三者間のトラブル</li>
                <li>LINE Messaging APIの制限や障害による送信の遅延または失敗</li>
                <li>ユーザーの操作ミスによるデータの損失</li>
                <li>法令の変更によるサービスの利用制限</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第9条（サービス変更・終了）</h2>
              <p className="text-gray-700 mb-4">
                当サービスは、ユーザーに事前の通知なく、サービスの内容を変更または終了することがあります。
                サービス終了の場合は、事前に通知いたします。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第10条（準拠法・裁判管轄）</h2>
              <p className="text-gray-700 mb-4">
                本規約の解釈にあたっては、日本法を準拠法とします。
                本規約に関して紛争が生じた場合には、当サービスの本店所在地を管轄する裁判所を専属的合意管轄とします。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">第11条（規約の変更）</h2>
              <p className="text-gray-700 mb-4">
                当サービスは、必要に応じて本規約を変更することがあります。
                重要な変更がある場合は、サービス内で通知いたします。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">お問い合わせ</h2>
              <p className="text-gray-700 mb-4">
                本規約に関するご質問は、以下までお問い合わせください：
              </p>
              <div className="bg-gray-100 rounded-lg p-4">
                <p className="text-gray-700">
                  <strong>LINE Revive サポート</strong><br />
                  Email: support@line-revive.com<br />
                  受付時間: 平日 9:00-18:00
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
