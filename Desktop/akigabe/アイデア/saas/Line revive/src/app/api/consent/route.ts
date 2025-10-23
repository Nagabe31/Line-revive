import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// 同意データのバリデーションスキーマ
const consentSchema = z.object({
  userId: z.string().min(1, 'ユーザーIDは必須です'),
  displayName: z.string().min(1, '表示名は必須です'),
  consent: z.boolean(),
})

// 開発用のインメモリストレージ（本番ではデータベースを使用）
let consentData: Record<string, {
  userId: string
  displayName: string
  consent: boolean
  timestamp: string
}> = {}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // バリデーション
    const validatedData = consentSchema.parse(body)
    
    // 同意データを保存
    consentData[validatedData.userId] = {
      userId: validatedData.userId,
      displayName: validatedData.displayName,
      consent: validatedData.consent,
      timestamp: new Date().toISOString(),
    }
    
    console.log('同意データ保存:', {
      userId: validatedData.userId,
      displayName: validatedData.displayName,
      consent: validatedData.consent,
      timestamp: new Date().toISOString()
    })
    
    return NextResponse.json({
      success: true,
      message: validatedData.consent ? '同意を受け付けました' : '配信停止を設定しました',
      data: {
        userId: validatedData.userId,
        consent: validatedData.consent
      }
    })
    
  } catch (error) {
    console.error('同意API エラー:', error)
    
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
    const userId = searchParams.get('userId')
    
    if (userId) {
      // 特定ユーザーの同意状況を取得
      const userConsent = consentData[userId]
      
      if (!userConsent) {
        return NextResponse.json(
          { 
            success: false, 
            message: '同意データが見つかりません' 
          },
          { status: 404 }
        )
      }
      
      return NextResponse.json({
        success: true,
        data: userConsent
      })
    } else {
      // すべての同意データを取得（管理者用）
      return NextResponse.json({
        success: true,
        data: Object.values(consentData)
      })
    }
    
  } catch (error) {
    console.error('同意データ取得エラー:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'サーバーエラーが発生しました' 
      },
      { status: 500 }
    )
  }
}
