'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, Users, BarChart3, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-8 w-8 text-line-green" />
              <h1 className="text-xl font-bold text-gray-900">LINE Revive</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900">機能</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900">料金</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900">お問い合わせ</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            休眠顧客を<br />
            <span className="text-line-green">LINEで復活</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            LINE内完結型の休眠顧客復活サービス。<br />
            同意取得から丁寧なフォローまで、すべてLINEで完結します。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-3">
              無料で始める
            </button>
            <button className="btn-secondary text-lg px-8 py-3">
              デモを見る
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              なぜ選ばれるのか
            </h2>
            <p className="text-xl text-gray-600">
              LINEマーケットプレイス対応の安全設計
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <MessageCircle className="h-12 w-12 text-line-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">LINE内完結</h3>
              <p className="text-gray-600">
                LIFFで同意取得から送信まで、すべてLINE内で完結
              </p>
            </div>
            
            <div className="card text-center">
              <Users className="h-12 w-12 text-line-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">休眠判定</h3>
              <p className="text-gray-600">
                重み付きスコアで正確な休眠顧客を特定
              </p>
            </div>
            
            <div className="card text-center">
              <BarChart3 className="h-12 w-12 text-line-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">安全設計</h3>
              <p className="text-gray-600">
                頻度制御・見積り表示・オプトアウト常設
              </p>
            </div>
            
            <div className="card text-center">
              <Shield className="h-12 w-12 text-line-green mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">審査対応</h3>
              <p className="text-gray-600">
                プライバシー保護と同意管理で審査通過
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              料金プラン
            </h2>
            <p className="text-xl text-gray-600">
              シンプルで分かりやすい料金体系
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Starter</h3>
                <div className="text-4xl font-bold text-line-green mb-2">¥4,280</div>
                <p className="text-gray-600">/月</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  月100通まで送信可能
                </li>
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  CSV取込機能
                </li>
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  休眠スコア計算
                </li>
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  同意管理システム
                </li>
              </ul>
              <button className="btn-primary w-full">
                無料で始める
              </button>
            </div>
            
            <div className="card border-2 border-line-green">
              <div className="text-center mb-6">
                <div className="bg-line-green text-white px-3 py-1 rounded-full text-sm font-medium mb-2">
                  おすすめ
                </div>
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="text-4xl font-bold text-line-green mb-2">¥8,580</div>
                <p className="text-gray-600">/月</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  月500通まで送信可能
                </li>
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  すべてのStarter機能
                </li>
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  優先サポート
                </li>
                <li className="flex items-center">
                  <span className="text-line-green mr-2">✓</span>
                  カスタムテンプレート
                </li>
              </ul>
              <button className="btn-primary w-full">
                無料で始める
              </button>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600">
              追加送信: ¥550/100通 | 初期セットアップ: ¥5,500
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <MessageCircle className="h-6 w-6" />
              <span className="text-xl font-bold">LINE Revive</span>
            </div>
            <p className="text-gray-400 mb-4">
              休眠顧客をLINEで復活させる、最も安全で効果的な方法
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 LINE Revive. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
