import { parseISO, differenceInDays } from 'date-fns'

// アクティビティの重みと減衰設定
const ACTIVITY_WEIGHTS = {
  reply: 1.0,        // 返信
  visit: 0.8,        // 来店/購入
  click: 0.5,        // クリック
  receive: 0.2,      // 受信のみ
} as const

const DECAY_RATE = 30 // 30日で減衰

// 休眠判定の閾値
const DORMANT_THRESHOLD = 0.3

// 業種別の閾値調整
const INDUSTRY_THRESHOLDS = {
  salon: 0.25,       // サロン（頻繁な来店）
  school: 0.35,      // 塾・学校（定期的な利用）
  restaurant: 0.3,   // 飲食（一般的）
  retail: 0.3,       // 小売（一般的）
  default: 0.3       // デフォルト
} as const

export interface ActivityRecord {
  userId: string
  activity: keyof typeof ACTIVITY_WEIGHTS
  timestamp: string
  metadata?: Record<string, any>
}

export interface DormantAnalysis {
  userId: string
  score: number
  isDormant: boolean
  lastActivity?: string
  activityCount: number
  recommendation: 'send' | 'skip' | 'verify'
}

/**
 * アクティビティスコアを計算
 */
function calculateActivityScore(activities: ActivityRecord[]): number {
  if (activities.length === 0) return 0

  const now = new Date()
  let totalScore = 0

  for (const activity of activities) {
    const daysAgo = differenceInDays(now, parseISO(activity.timestamp))
    const decay = Math.exp(-daysAgo / DECAY_RATE)
    const weight = ACTIVITY_WEIGHTS[activity.activity]
    
    totalScore += weight * decay
  }

  return totalScore
}

/**
 * 休眠判定を行う
 */
export function analyzeDormancy(
  userId: string,
  activities: ActivityRecord[],
  industry: keyof typeof INDUSTRY_THRESHOLDS = 'default'
): DormantAnalysis {
  const score = calculateActivityScore(activities)
  const threshold = INDUSTRY_THRESHOLDS[industry] || INDUSTRY_THRESHOLDS.default
  const isDormant = score < threshold

  // 最新のアクティビティを取得
  const sortedActivities = activities.sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )
  const lastActivity = sortedActivities[0]?.timestamp

  // 推奨アクションを決定
  let recommendation: 'send' | 'skip' | 'verify' = 'skip'
  
  if (isDormant && activities.length > 0) {
    // 休眠だが過去にアクティビティがある場合は送信推奨
    recommendation = 'send'
  } else if (isDormant && activities.length === 0) {
    // 休眠でアクティビティがない場合は要確認
    recommendation = 'verify'
  }

  return {
    userId,
    score,
    isDormant,
    lastActivity,
    activityCount: activities.length,
    recommendation
  }
}

/**
 * CSVからアクティビティデータをパース
 */
export function parseCSVActivities(csvData: string): ActivityRecord[] {
  const lines = csvData.split('\n')
  const headers = lines[0].split(',').map(h => h.trim())
  
  const activities: ActivityRecord[] = []
  
  // ヘッダーマッピング（柔軟な対応）
  const userIdIndex = findColumnIndex(headers, ['user_id', 'userId', 'ユーザーID', 'LINE ID'])
  const activityIndex = findColumnIndex(headers, ['activity', 'アクティビティ', 'type', '種類'])
  const timestampIndex = findColumnIndex(headers, ['timestamp', '日時', 'date', '日付', 'time'])
  
  if (userIdIndex === -1 || activityIndex === -1 || timestampIndex === -1) {
    throw new Error('必要な列が見つかりません: user_id, activity, timestamp')
  }
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue
    
    const columns = parseCSVLine(line)
    
    if (columns.length >= Math.max(userIdIndex, activityIndex, timestampIndex) + 1) {
      const userId = columns[userIdIndex]?.trim()
      const activity = columns[activityIndex]?.trim() as keyof typeof ACTIVITY_WEIGHTS
      const timestamp = columns[timestampIndex]?.trim()
      
      if (userId && activity && timestamp) {
        activities.push({
          userId,
          activity: activity in ACTIVITY_WEIGHTS ? activity : 'receive',
          timestamp: normalizeTimestamp(timestamp),
        })
      }
    }
  }
  
  return activities
}

/**
 * CSV行をパース（カンマ区切り、引用符対応）
 */
function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  
  result.push(current)
  return result
}

/**
 * 列インデックスを検索（複数の候補から）
 */
function findColumnIndex(headers: string[], candidates: string[]): number {
  for (const candidate of candidates) {
    const index = headers.findIndex(h => 
      h.toLowerCase().includes(candidate.toLowerCase()) ||
      candidate.toLowerCase().includes(h.toLowerCase())
    )
    if (index !== -1) return index
  }
  return -1
}

/**
 * タイムスタンプを正規化（和暦対応）
 */
function normalizeTimestamp(timestamp: string): string {
  // 和暦の変換
  const reiwaMatch = timestamp.match(/令和(\d+)年(\d+)月(\d+)日/)
  if (reiwaMatch) {
    const year = 2018 + parseInt(reiwaMatch[1]) // 令和1年 = 2019年
    const month = reiwaMatch[2].padStart(2, '0')
    const day = reiwaMatch[3].padStart(2, '0')
    return `${year}-${month}-${day}T00:00:00.000Z`
  }
  
  // その他の形式はそのまま返す（ISO形式を想定）
  return timestamp
}

/**
 * バッチ処理で複数ユーザーの休眠分析を実行
 */
export function batchAnalyzeDormancy(
  userActivities: Record<string, ActivityRecord[]>,
  industry: keyof typeof INDUSTRY_THRESHOLDS = 'default'
): DormantAnalysis[] {
  const results: DormantAnalysis[] = []
  
  for (const [userId, activities] of Object.entries(userActivities)) {
    results.push(analyzeDormancy(userId, activities, industry))
  }
  
  return results
}
