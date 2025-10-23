'use client'

import { useState, useCallback } from 'react'
import { Upload, FileText, Users, BarChart3, AlertCircle, CheckCircle } from 'lucide-react'
import { parseCSVActivities, batchAnalyzeDormancy, DormantAnalysis } from '@/lib/dormant-score'

export default function DashboardPage() {
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [csvData, setCsvData] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [analysisResults, setAnalysisResults] = useState<DormantAnalysis[]>([])
  const [error, setError] = useState<string | null>(null)
  const [industry, setIndustry] = useState<'salon' | 'school' | 'restaurant' | 'retail' | 'default'>('default')

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('CSVファイルを選択してください')
      return
    }

    setCsvFile(file)
    setError(null)

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      setCsvData(content)
    }
    reader.readAsText(file, 'UTF-8')
  }, [])

  const processCSV = useCallback(async () => {
    if (!csvData) return

    setIsProcessing(true)
    setError(null)

    try {
      // CSVをパースしてアクティビティデータを取得
      const activities = parseCSVActivities(csvData)
      
      // ユーザーごとにアクティビティをグループ化
      const userActivities: Record<string, typeof activities> = {}
      for (const activity of activities) {
        if (!userActivities[activity.userId]) {
          userActivities[activity.userId] = []
        }
        userActivities[activity.userId].push(activity)
      }

      // 休眠分析を実行
      const results = batchAnalyzeDormancy(userActivities, industry)
      setAnalysisResults(results)

    } catch (err) {
      console.error('CSV処理エラー:', err)
      setError(err instanceof Error ? err.message : 'CSV処理中にエラーが発生しました')
    } finally {
      setIsProcessing(false)
    }
  }, [csvData, industry])

  const dormantUsers = analysisResults.filter(r => r.isDormant)
  const sendRecommended = dormantUsers.filter(r => r.recommendation === 'send')
  const verifyRecommended = dormantUsers.filter(r => r.recommendation === 'verify')

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ダッシュボード</h1>
          <p className="text-gray-600">CSVファイルをアップロードして休眠顧客を分析しましょう</p>
        </div>

        {/* CSVアップロードセクション */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Upload className="h-5 w-5 mr-2" />
            CSVファイルアップロード
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                業種を選択
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as any)}
                className="input-field"
              >
                <option value="default">一般</option>
                <option value="salon">サロン・美容</option>
                <option value="school">塾・学校</option>
                <option value="restaurant">飲食</option>
                <option value="retail">小売</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CSVファイル
              </label>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="input-field"
              />
              <p className="text-sm text-gray-500 mt-1">
                必要な列: user_id, activity, timestamp
              </p>
            </div>

            {csvFile && (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-green-800">{csvFile.name}</span>
                </div>
                <button
                  onClick={processCSV}
                  disabled={isProcessing}
                  className="btn-primary"
                >
                  {isProcessing ? '処理中...' : '分析開始'}
                </button>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                <div>
                  <h3 className="font-medium text-red-800">エラー</h3>
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 分析結果 */}
        {analysisResults.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-500 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">総ユーザー数</p>
                  <p className="text-2xl font-bold text-gray-900">{analysisResults.length}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-500 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">休眠ユーザー</p>
                  <p className="text-2xl font-bold text-orange-600">{dormantUsers.length}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">送信推奨</p>
                  <p className="text-2xl font-bold text-green-600">{sendRecommended.length}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-yellow-500 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">要確認</p>
                  <p className="text-2xl font-bold text-yellow-600">{verifyRecommended.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 詳細結果テーブル */}
        {analysisResults.length > 0 && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">分析結果詳細</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ユーザーID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      スコア
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      状態
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      推奨アクション
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      最終アクティビティ
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {analysisResults.map((result) => (
                    <tr key={result.userId}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {result.userId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.score.toFixed(3)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          result.isDormant 
                            ? 'bg-orange-100 text-orange-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {result.isDormant ? '休眠' : 'アクティブ'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          result.recommendation === 'send' 
                            ? 'bg-blue-100 text-blue-800'
                            : result.recommendation === 'verify'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {result.recommendation === 'send' ? '送信推奨' :
                           result.recommendation === 'verify' ? '要確認' : 'スキップ'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.lastActivity 
                          ? new Date(result.lastActivity).toLocaleDateString('ja-JP')
                          : 'なし'
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
