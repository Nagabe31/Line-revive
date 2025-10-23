'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface LIFFProfile {
  userId: string
  displayName: string
  pictureUrl?: string
}

export default function ConsentPage() {
  const [liffProfile, setLiffProfile] = useState<LIFFProfile | null>(null)
  const [isLiffReady, setIsLiffReady] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [consentStatus, setConsentStatus] = useState<'pending' | 'accepted' | 'declined'>('pending')

  useEffect(() => {
    // LIFF SDKの読み込み
    const loadLIFF = () => {
      return new Promise((resolve, reject) => {
        if (typeof window !== 'undefined' && (window as any).liff) {
          resolve((window as any).liff)
          return
        }
        
        const script = document.createElement('script')
        script.src = 'https://static.line-scdn.net/liff/edge/2/sdk.js'
        script.onload = () => resolve((window as any).liff)
        script.onerror = () => reject(new Error('LIFF SDK読み込みエラー'))
        document.head.appendChild(script)
      })
    }

    // LIFFの初期化
    const initLIFF = async () => {
      try {
        const liff = await loadLIFF()
        if (!liff) {
          setError('LIFF SDKが読み込まれていません')
          setIsLoading(false)
          return
        }

        await liff.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID })
        setIsLiffReady(true)

        if (liff.isLoggedIn()) {
          const profile = await liff.getProfile()
          setLiffProfile({
            userId: profile.userId,
            displayName: profile.displayName,
            pictureUrl: profile.pictureUrl
          })
        } else {
          // ログインしていない場合はログインを促す
          liff.login()
        }
      } catch (err) {
        console.error('LIFF初期化エラー:', err)
        setError('LIFFの初期化に失敗しました')
      } finally {
        setIsLoading(false)
      }
    }

    initLIFF()
  }, [])

  const handleConsentAccept = async () => {
    if (!liffProfile) return
    
    try {
      // 同意を受け付けるAPIを呼び出し
      const response = await fetch('/api/consent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: liffProfile.userId,
          displayName: liffProfile.displayName,
          consent: true
        })
      })

      if (response.ok) {
        setConsentStatus('accepted')
      } else {
        setError('同意の保存に失敗しました')
      }
    } catch (err) {
      console.error('同意保存エラー:', err)
      setError('同意の保存中にエラーが発生しました')
    }
  }

  const handleConsentDecline = async () => {
    if (!liffProfile) return
    
    try {
      // 同意を拒否するAPIを呼び出し
      const response = await fetch('/api/consent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: liffProfile.userId,
          displayName: liffProfile.displayName,
          consent: false
        })
      })

      if (response.ok) {
        setConsentStatus('declined')
      } else {
        setError('設定の保存に失敗しました')
      }
    } catch (err) {
      console.error('設定保存エラー:', err)
      setError('設定の保存中にエラーが発生しました')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-line-green mx-auto mb-4"></div>
          <p className="text-gray-600">読み込み中...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="card max-w-md mx-auto text-center">
          <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">エラーが発生しました</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="btn-primary"
          >
            再読み込み
          </button>
        </div>
      </div>
    )
  }

  if (!isLiffReady || !liffProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="card max-w-md mx-auto text-center">
          <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">LINEにログインしてください</h2>
          <p className="text-gray-600 mb-4">
            LINEにログインしてから、このページにアクセスしてください。
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        {consentStatus === 'pending' && (
          <div className="card">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-line-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👋</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                こんにちは、{liffProfile.displayName}さん
              </h1>
              <p className="text-gray-600">
                今後もお店からのお知らせを受け取りますか？
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">📱 お知らせについて</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• 月2回程度の頻度でお送りします</li>
                <li>• お店の新情報やお得な情報をお届けします</li>
                <li>• いつでも配信停止できます</li>
                <li>• 個人情報は適切に管理されます</li>
              </ul>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleConsentAccept}
                className="w-full bg-line-green hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                はい、受け取ります
              </button>
              
              <button
                onClick={handleConsentDecline}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                <XCircle className="h-5 w-5 mr-2" />
                いいえ、停止します
              </button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                この設定は後から変更できます
              </p>
            </div>
          </div>
        )}

        {consentStatus === 'accepted' && (
          <div className="card text-center">
            <CheckCircle className="h-16 w-16 text-line-green mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">設定完了</h2>
            <p className="text-gray-600 mb-4">
              お知らせの受け取り設定が完了しました。<br />
              今後もお店からのお得な情報をお届けします。
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-800">
                💡 配信停止をご希望の場合は、いつでもメッセージにてお知らせください。
              </p>
            </div>
          </div>
        )}

        {consentStatus === 'declined' && (
          <div className="card text-center">
            <XCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">設定完了</h2>
            <p className="text-gray-600 mb-4">
              お知らせの受け取りを停止しました。<br />
              今後はお店からのお知らせをお送りしません。
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600">
                💡 再度受け取りをご希望の場合は、お店にお声かけください。
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
