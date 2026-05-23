import type { MessageThread, MassTemplate } from '@/types'

export const messageThreads: MessageThread[] = [
  {
    id: 't1',
    fanName: 'Alex M.',
    fanHandle: '@alexm_vip',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AlexM',
    platform: 'OnlyFans',
    lastMessage: 'Loved the latest drop! Any BTS coming?',
    timestamp: '2m ago',
    unread: 2,
    tier: 'vip',
    messages: [
      { id: 'm1', sender: 'fan', content: 'Hey Luna! Just subscribed — your content is amazing 🔥', timestamp: '10:12 AM' },
      { id: 'm2', sender: 'creator', content: 'Thank you so much! Welcome to the fam 💜', timestamp: '10:18 AM' },
      { id: 'm3', sender: 'fan', content: 'Loved the latest drop! Any BTS coming?', timestamp: '11:42 AM' },
    ],
  },
  {
    id: 't2',
    fanName: 'Jordan K.',
    fanHandle: '@jkcreates',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JordanK',
    platform: 'Fansly',
    lastMessage: 'Can you do a custom request?',
    timestamp: '18m ago',
    unread: 1,
    tier: 'subscriber',
    messages: [
      { id: 'm4', sender: 'fan', content: 'Hi! I saw your Fansly page — incredible work', timestamp: '9:30 AM' },
      { id: 'm5', sender: 'fan', content: 'Can you do a custom request?', timestamp: '11:24 AM' },
    ],
  },
  {
    id: 't3',
    fanName: 'Sam R.',
    fanHandle: '@samr99',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SamR',
    platform: 'OnlyFans',
    lastMessage: 'Thanks for the reply!',
    timestamp: '1h ago',
    unread: 0,
    tier: 'subscriber',
    messages: [
      { id: 'm6', sender: 'fan', content: 'When is the next PPV dropping?', timestamp: '8:15 AM' },
      { id: 'm7', sender: 'creator', content: 'This Friday at 8 PM! Stay tuned 😊', timestamp: '8:45 AM' },
      { id: 'm8', sender: 'fan', content: 'Thanks for the reply!', timestamp: '10:02 AM' },
    ],
  },
  {
    id: 't4',
    fanName: 'Chris T.',
    fanHandle: '@christ_vip',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ChrisT',
    platform: 'OnlyFans',
    lastMessage: 'Renewed my sub — worth every penny',
    timestamp: '3h ago',
    unread: 0,
    tier: 'vip',
    messages: [
      { id: 'm9', sender: 'fan', content: 'Renewed my sub — worth every penny', timestamp: '8:30 AM' },
    ],
  },
  {
    id: 't5',
    fanName: 'Taylor W.',
    fanHandle: '@taylorw',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TaylorW',
    platform: 'Twitter/X',
    lastMessage: 'DM me about collab?',
    timestamp: '5h ago',
    unread: 1,
    tier: 'free',
    messages: [
      { id: 'm10', sender: 'fan', content: 'DM me about collab?', timestamp: '6:45 AM' },
    ],
  },
]

export const aiReplySuggestions = [
  "Hey babe! Thanks so much for the love 💜 Something special is coming soon — stay tuned!",
  "I appreciate you! BTS content drops this week — VIPs get early access 😊",
  "Custom requests are open! Check my menu and send me the details.",
  "You're the best! Glad you're enjoying the content 🔥",
]

export const massTemplates: MassTemplate[] = [
  {
    id: 'mt1',
    title: 'New Subscriber Welcome',
    category: 'welcome',
    content: "Hey {name}! Welcome to my page 💜 I'm so glad you're here. Check out my pinned post for exclusive content!",
  },
  {
    id: 'mt2',
    title: 'PPV Drop Announcement',
    category: 'ppv',
    content: "🔥 NEW DROP ALERT — Exclusive content just landed! Unlock now before it's gone. Link in bio.",
  },
  {
    id: 'mt3',
    title: 'Weekend Promo',
    category: 'promo',
    content: "Weekend special: 20% off all PPV bundles! Valid until Sunday midnight. Don't miss out!",
  },
  {
    id: 'mt4',
    title: 'Re-engagement',
    category: 'retention',
    content: "Hey {name}, I miss you! 💜 Come back and enjoy 15% off your next month — just for you.",
  },
  {
    id: 'mt5',
    title: 'VIP Thank You',
    category: 'welcome',
    content: "Thank you for being a VIP! As a token of appreciation, here's early access to my next drop 🎁",
  },
]
