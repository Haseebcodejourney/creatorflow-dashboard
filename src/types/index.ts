export type Platform =
  | 'OnlyFans'
  | 'Twitter/X'
  | 'Fansly'
  | 'Instagram'
  | 'TikTok'

export type PostStatus = 'scheduled' | 'draft' | 'published'

export interface ScheduledPost {
  id: string
  title: string
  date: string
  time: string
  platform: Platform
  status: PostStatus
  type?: 'ppv' | 'teaser' | 'story' | 'bundle'
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface FanMessage {
  id: string
  sender: 'fan' | 'creator'
  content: string
  timestamp: string
}

export interface MessageThread {
  id: string
  fanName: string
  fanHandle: string
  avatar: string
  platform: Platform
  lastMessage: string
  timestamp: string
  unread: number
  tier: 'vip' | 'subscriber' | 'free'
  messages: FanMessage[]
}

export interface MassTemplate {
  id: string
  title: string
  content: string
  category: 'welcome' | 'promo' | 'ppv' | 'retention'
}

export interface Fan {
  id: string
  name: string
  handle: string
  avatar: string
  platform: Platform
  tier: 'vip' | 'subscriber' | 'free'
  totalSpent: number
  joinedDate: string
  lastActive: string
  status: 'active' | 'at-risk' | 'churned'
}

export interface ComplianceItem {
  id: string
  title: string
  description: string
  category: 'legal' | 'verification' | 'platform' | 'tax'
  dueDate?: string
  completed: boolean
  priority: 'high' | 'medium' | 'low'
}

export interface CountryStat {
  country: string
  code: string
  fans: number
  revenue: number
  percentage: number
}
