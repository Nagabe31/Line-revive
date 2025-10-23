import { NextRequest, NextResponse } from 'next/server'
import { Client } from '@line/bot-sdk'
import { z } from 'zod'

// LINE Messaging API クライアントの初期化
const lineClient = new Client({
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN!,
  channelSecret: process.env.LINE_CHANNEL_SECRET!,
})

// 送信リクエストのバリデーションスキーマ
const sendMessageSchema = z.object({
  userIds: z.array(z.string()).min(1, '送信対象ユーザーが指定されていません'),
  message: z.string().min(1, 'メッセージが入力されていません'),
  messageType: z.enum(['text', 'template']).default('text'),
  templateData: z.object({
    altText: z.string(),
    template: z.object({
      type: z.literal('buttons'),
      text: z.string(),
      actions: z.array(z.object({
        type: z.string(),
        label: z.string(),
        uri: z.string().optional(),
        data: z.string().optional(),
      }))
    })
  }).optional(),
})

// 送信履歴の保存（開発用インメモリストレージ）
let sendHistory: Array<{
  id: string
  userIds: string[]
  message: string
  messageType: string
  timestamp: string
  successCount: number
  failureCount: number
  errors: string[]
}> = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // バリデーション
    const validatedData = sendMessageSchema.parse(body)
    
    // 送信制限チェック
    const today = new Date().toISOString().split('T')[0]
    const todaySends = sendHistory.filter(h => 
      h.timestamp.startsWith(today)
    )
    
    const totalTodaySends = todaySends.reduce((sum, h) => sum + h.successCount, 0)
    const maxDailyLimit = parseInt(process.env.MESSAGE_LIMIT_PRO || '500')
    
    if (totalTodaySends + validatedData.userIds.length > maxDailyLimit) {
      return NextResponse.json(
        { 
          success: false, 
          message: `送信制限を超えています。本日の残り送信可能数: ${maxDailyLimit - totalTodaySends}` 
        },
        { status: 429 }
      )
    }
    
    // メッセージ送信の実行
    const results = await sendMessages(validatedData)
    
    // 送信履歴を保存
    const historyId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    sendHistory.push({
      id: historyId,
      userIds: validatedData.userIds,
      message: validatedData.message,
      messageType: validatedData.messageType,
      timestamp: new Date().toISOString(),
      successCount: results.successCount,
      failureCount: results.failureCount,
      errors: results.errors
    })
    
    return NextResponse.json({
      success: true,
      message: 'メッセージ送信が完了しました',
      data: {
        id: historyId,
        totalSent: results.successCount,
        totalFailed: results.failureCount,
        errors: results.errors
      }
    })
    
  } catch (error) {
    console.error('メッセージ送信エラー:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: '入力データが不正です',
          errors: error.errors 
        },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'サーバーエラーが発生しました' 
      },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    
    // 送信履歴を取得（最新順）
    const recentHistory = sendHistory
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit)
    
    return NextResponse.json({
      success: true,
      data: recentHistory
    })
    
  } catch (error) {
    console.error('送信履歴取得エラー:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'サーバーエラーが発生しました' 
      },
      { status: 500 }
    )
  }
}

/**
 * メッセージ送信の実行
 */
async function sendMessages(data: z.infer<typeof sendMessageSchema>) {
  const results = {
    successCount: 0,
    failureCount: 0,
    errors: [] as string[]
  }
  
  for (const userId of data.userIds) {
    try {
      let messageToSend: any
      
      if (data.messageType === 'template' && data.templateData) {
        // テンプレートメッセージ
        messageToSend = {
          type: 'template',
          altText: data.templateData.altText,
          template: data.templateData.template
        }
      } else {
        // テキストメッセージ
        messageToSend = {
          type: 'text',
          text: data.message
        }
      }
      
      await lineClient.pushMessage(userId, messageToSend)
      results.successCount++
      
    } catch (error: any) {
      console.error(`ユーザー ${userId} への送信エラー:`, error)
      
      results.failureCount++
      results.errors.push(`ユーザー ${userId}: ${error.message || '送信に失敗しました'}`)
    }
  }
  
  return results
}

/**
 * 送信見積りを取得
 */
export async function getSendEstimate(userIds: string[]) {
  const today = new Date().toISOString().split('T')[0]
  const todaySends = sendHistory.filter(h => 
    h.timestamp.startsWith(today)
  )
  
  const totalTodaySends = todaySends.reduce((sum, h) => sum + h.successCount, 0)
  const maxDailyLimit = parseInt(process.env.MESSAGE_LIMIT_PRO || '500')
  const remainingQuota = Math.max(0, maxDailyLimit - totalTodaySends)
  
  return {
    requestedCount: userIds.length,
    remainingQuota,
    canSend: userIds.length <= remainingQuota,
    estimatedCost: Math.ceil(userIds.length / 100) * parseInt(process.env.MESSAGE_COST_PER_100 || '550')
  }
}
