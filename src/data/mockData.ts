import type { ChatMessage, ScheduledPost } from '@/types'

export const creator = {
  name: 'Luna Velvet',
  handle: '@lunavelvet',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LunaVelvet&backgroundColor=1a1a2e',
  tier: 'Pro Creator',
}

export const metrics = {
  totalEarnings30d: 28450,
  earningsChange: 18.4,
  fans: 12480,
  fansChange: 6.2,
  avgPpv: 24.99,
  ppvChange: 12.1,
  engagementRate: 8.7,
  engagementChange: -1.2,
}

export const earningsChartData = [
  { date: 'Apr 24', earnings: 820 },
  { date: 'Apr 27', earnings: 1240 },
  { date: 'Apr 30', earnings: 980 },
  { date: 'May 3', earnings: 1560 },
  { date: 'May 6', earnings: 1120 },
  { date: 'May 9', earnings: 1890 },
  { date: 'May 12', earnings: 2100 },
  { date: 'May 15', earnings: 1750 },
  { date: 'May 18', earnings: 2340 },
  { date: 'May 21', earnings: 1980 },
]

export const upcomingContent = [
  { id: '1', title: 'Exclusive PPV Drop', date: '2026-05-25', time: '8:00 PM', platform: 'OnlyFans' as const },
  { id: '2', title: 'Teaser Thread', date: '2026-05-26', time: '2:00 PM', platform: 'Twitter/X' as const },
  { id: '3', title: 'Behind the Scenes', date: '2026-05-27', time: '6:00 PM', platform: 'Fansly' as const },
  { id: '4', title: 'Story Promo', date: '2026-05-28', time: '12:00 PM', platform: 'Instagram' as const },
]

export const scheduledPosts: ScheduledPost[] = [
  { id: 'p1', title: 'Morning Teaser', date: '2026-05-05', time: '9:00 AM', platform: 'Twitter/X', status: 'published', type: 'teaser' },
  { id: 'p2', title: 'VIP PPV Drop', date: '2026-05-08', time: '8:00 PM', platform: 'OnlyFans', status: 'published', type: 'ppv' },
  { id: 'p3', title: 'Fansly Exclusive', date: '2026-05-12', time: '7:00 PM', platform: 'Fansly', status: 'published', type: 'bundle' },
  { id: 'p4', title: 'IG Story Series', date: '2026-05-15', time: '12:00 PM', platform: 'Instagram', status: 'published', type: 'story' },
  { id: 'p5', title: 'TikTok Preview', date: '2026-05-18', time: '3:00 PM', platform: 'TikTok', status: 'published', type: 'teaser' },
  { id: 'p6', title: 'Weekend Bundle', date: '2026-05-20', time: '6:00 PM', platform: 'OnlyFans', status: 'scheduled', type: 'bundle' },
  { id: 'p7', title: 'Thread Drop', date: '2026-05-22', time: '2:00 PM', platform: 'Twitter/X', status: 'scheduled', type: 'teaser' },
  { id: 'p8', title: 'Exclusive PPV Drop', date: '2026-05-25', time: '8:00 PM', platform: 'OnlyFans', status: 'scheduled', type: 'ppv' },
  { id: 'p9', title: 'Teaser Thread', date: '2026-05-26', time: '2:00 PM', platform: 'Twitter/X', status: 'scheduled', type: 'teaser' },
  { id: 'p10', title: 'Behind the Scenes', date: '2026-05-27', time: '6:00 PM', platform: 'Fansly', status: 'scheduled', type: 'story' },
  { id: 'p11', title: 'Story Promo', date: '2026-05-28', time: '12:00 PM', platform: 'Instagram', status: 'scheduled', type: 'story' },
  { id: 'p12', title: 'End of Month PPV', date: '2026-05-30', time: '9:00 PM', platform: 'OnlyFans', status: 'draft', type: 'ppv' },
  { id: 'p13', title: 'Collab Announcement', date: '2026-05-31', time: '5:00 PM', platform: 'TikTok', status: 'draft', type: 'teaser' },
]

export const aiChatHistory: ChatMessage[] = [
  {
    id: 'm1',
    role: 'assistant',
    content:
      "Hey Luna! I'm your CreatorFlow AI co-pilot. I can help with captions, fan replies, content strategy, and more. What would you like to work on today?",
    timestamp: '10:02 AM',
  },
  {
    id: 'm2',
    role: 'user',
    content: 'Give me 5 caption ideas for my upcoming PPV drop',
    timestamp: '10:05 AM',
  },
  {
    id: 'm3',
    role: 'assistant',
    content:
      "Here are 5 caption ideas for your PPV drop:\n\n1. \"Something exclusive just landed… are you ready? 🔥\"\n2. \"This one's not for everyone — VIP access only\"\n3. \"Midnight drop. Limited time. Don't miss it.\"\n4. \"The content you've been asking for is finally here\"\n5. \"Unlock the full experience — link in bio\"",
    timestamp: '10:05 AM',
  },
]

export const aiExtendedPrompts = [
  'Give me 10 spicy caption ideas',
  'Suggest reply to this fan',
  'Content strategy for next 7 days',
  'Write a mass DM for new subscribers',
  'Optimize my PPV pricing',
  'Best posting times for OnlyFans',
  'Write a flirty thank-you message',
  'Hashtag ideas for Instagram teaser',
]

export const topPosts = [
  {
    id: '1',
    title: 'Midnight Collection Vol. 3',
    platform: 'OnlyFans',
    earnings: 4820,
    views: 12400,
    engagement: 12.4,
    thumbnail: 'from-purple-900/80 to-pink-900/60',
  },
  {
    id: '2',
    title: 'VIP Weekend Bundle',
    platform: 'Fansly',
    earnings: 3210,
    views: 8900,
    engagement: 9.8,
    thumbnail: 'from-violet-900/80 to-fuchsia-900/60',
  },
  {
    id: '3',
    title: 'Exclusive Teaser Set',
    platform: 'OnlyFans',
    earnings: 2890,
    views: 15200,
    engagement: 11.2,
    thumbnail: 'from-indigo-900/80 to-rose-900/60',
  },
  {
    id: '4',
    title: 'Fan Appreciation PPV',
    platform: 'OnlyFans',
    earnings: 2150,
    views: 6700,
    engagement: 8.5,
    thumbnail: 'from-purple-950/80 to-pink-950/60',
  },
]

export const aiSuggestedPrompts = [
  'Give me 10 spicy caption ideas',
  'Suggest reply to this fan',
  'Content strategy for next 7 days',
  'Write a mass DM for new subscribers',
  'Optimize my PPV pricing',
]

export const navItems = [
  { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { label: 'Content Calendar', path: '/calendar', icon: 'Calendar' },
  { label: 'Create Post', path: '/create', icon: 'PlusCircle' },
  { label: 'AI Assistant', path: '/ai', icon: 'Sparkles' },
  { label: 'Messages', path: '/messages', icon: 'MessageSquare' },
  { label: 'Analytics', path: '/analytics', icon: 'BarChart3' },
  { label: 'Fans', path: '/fans', icon: 'Users' },
  { label: 'Compliance', path: '/compliance', icon: 'ShieldCheck' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
] as const
