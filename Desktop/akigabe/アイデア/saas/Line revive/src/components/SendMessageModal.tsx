'use client'

import { useState, useEffect } from 'react'
import { X, AlertTriangle, CheckCircle, Users, DollarSign } from 'lucide-react'

interface SendMessageModalProps {
  isOpen: boolean
  onClose: () => void
  targetUsers: string[]
  onSend: (message: string, messageType: 'text' | 'template') => Promise<void>
}

export default function SendMessageModal({ 
  isOpen, 
  onClose, 
  targetUsers, 
  onSend 
}: SendMessageModalProps) {
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'text' | 'template'>('text')
  const [isLoading, setIsLoading] = useState(false)
  const [estimate, setEstimate] = useState<{
    requestedCount: number
    remainingQuota: number
    canSend: boolean
    estimatedCost: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  // 送信見積りを取得
  useEffect(() => {
    if (isOpen && targetUsers.length > 0) {
      fetchEstimate()
    }
  }, [isOpen, targetUsers])

  const fetchEstimate = async () => {
    try {
      const response = await fetch('/api/message/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userIds: targetUsers })
      })
      
      if (response.ok) {
        const data = await response.json()
        setEstimate(data.data)
      }
    } catch (err) {
      console.error('見積り取得エラー:', err)
    }
  }

  const handleSend = async () => {
    if (!message.trim()) {
      setError('メッセージを入力してください')
      return
    }

    if (!estimate?.canSend) {
      setError('送信制限を超えています')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      await onSend(message, messageType)
      onClose()
      setMessage('')
    } catch (err) {
      setError(err instanceof Error ? err.message : '送信に失敗しました')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* ヘッダー */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">メッセージ送信</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* コンテンツ */}
        <div className="p-6 space-y-6">
          {/* 送信対象と見積り */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium text-blue-900">送信対象</span>
              </div>
              <span className="text-blue-700 font-semibold">
                {targetUsers.length}人
              </span>
            </div>
            
            {estimate && (
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-700">残り送信枠</span>
                  <span className={`font-semibold ${
                    estimate.remainingQuota > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {estimate.remainingQuota}通
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-700">推定費用</span>
                  <span className="font-semibold text-blue-900">
                    ¥{estimate.estimatedCost}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 送信制限警告 */}
          {estimate && !estimate.canSend && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
              <div>
                <h3 className="font-medium text-red-800">送信制限に達しています</h3>
                <p className="text-red-700 text-sm">
                  本日の送信可能数を超えています。残り送信枠: {estimate.remainingQuota}通
                </p>
              </div>
            </div>
          )}

          {/* メッセージタイプ選択 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              メッセージタイプ
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="text"
                  checked={messageType === 'text'}
                  onChange={(e) => setMessageType(e.target.value as 'text')}
                  className="mr-2"
                />
                テキストメッセージ
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="template"
                  checked={messageType === 'template'}
                  onChange={(e) => setMessageType(e.target.value as 'template')}
                  className="mr-2"
                />
                テンプレートメッセージ
              </label>
            </div>
          </div>

          {/* メッセージ入力 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              メッセージ内容
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="メッセージを入力してください..."
              className="input-field h-32 resize-none"
              maxLength={5000}
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-gray-500">
                {message.length}/5000文字
              </p>
              <p className="text-xs text-gray-500">
                配信停止: いつでも「配信停止」と送信してください
              </p>
            </div>
          </div>

          {/* 安全確認 */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
              <div className="text-sm">
                <h3 className="font-medium text-green-800 mb-1">送信前の確認</h3>
                <ul className="text-green-700 space-y-1">
                  <li>• 同意済みユーザーのみに送信されます</li>
                  <li>• すべてのメッセージに配信停止の案内が含まれます</li>
                  <li>• 送信履歴は保存され、後から確認できます</li>
                  <li>• 送信制限を超えた場合は自動的に停止されます</li>
                </ul>
              </div>
            </div>
          </div>

          {/* エラー表示 */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700">{error}</p>
            </div>
          )}
        </div>

        {/* フッター */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="btn-secondary"
            disabled={isLoading}
          >
            キャンセル
          </button>
          <button
            onClick={handleSend}
            disabled={isLoading || !estimate?.canSend || !message.trim()}
            className="btn-primary flex items-center"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                送信中...
              </>
            ) : (
              <>
                <DollarSign className="h-4 w-4 mr-2" />
                送信する (¥{estimate?.estimatedCost || 0})
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
