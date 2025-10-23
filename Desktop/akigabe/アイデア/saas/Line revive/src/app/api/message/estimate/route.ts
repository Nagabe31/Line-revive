import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getSendEstimate } from '../route'

// 見積りリクエストのバリデーションスキーマ
const estimateSchema = z.object({
  userIds: z.array(z.string()).min(1, '送信対象ユーザーが指定されていません'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // バリデーション
    const validatedData = estimateSchema.parse(body)
    
    // 送信見積りを取得
    const estimate = await getSendEstimate(validatedData.userIds)
    
    return NextResponse.json({
      success: true,
      data: estimate
    })
    
  } catch (error) {
    console.error('送信見積りエラー:', error)
    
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
