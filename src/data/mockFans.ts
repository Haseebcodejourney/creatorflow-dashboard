import type { Fan } from '@/types'

export const fans: Fan[] = [
  { id: 'f1', name: 'Alex M.', handle: '@alexm_vip', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AlexM', platform: 'OnlyFans', tier: 'vip', totalSpent: 2840, joinedDate: '2024-08-12', lastActive: '2m ago', status: 'active' },
  { id: 'f2', name: 'Jordan K.', handle: '@jkcreates', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JordanK', platform: 'Fansly', tier: 'subscriber', totalSpent: 890, joinedDate: '2025-01-03', lastActive: '18m ago', status: 'active' },
  { id: 'f3', name: 'Sam R.', handle: '@samr99', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SamR', platform: 'OnlyFans', tier: 'subscriber', totalSpent: 420, joinedDate: '2025-03-15', lastActive: '1h ago', status: 'active' },
  { id: 'f4', name: 'Chris T.', handle: '@christ_vip', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ChrisT', platform: 'OnlyFans', tier: 'vip', totalSpent: 5120, joinedDate: '2023-11-20', lastActive: '3h ago', status: 'active' },
  { id: 'f5', name: 'Taylor W.', handle: '@taylorw', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TaylorW', platform: 'Twitter/X', tier: 'free', totalSpent: 0, joinedDate: '2025-05-01', lastActive: '5h ago', status: 'active' },
  { id: 'f6', name: 'Morgan L.', handle: '@morganl', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MorganL', platform: 'OnlyFans', tier: 'subscriber', totalSpent: 156, joinedDate: '2025-02-28', lastActive: '2d ago', status: 'at-risk' },
  { id: 'f7', name: 'Casey P.', handle: '@caseyp', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CaseyP', platform: 'Fansly', tier: 'subscriber', totalSpent: 680, joinedDate: '2024-12-05', lastActive: '4d ago', status: 'at-risk' },
  { id: 'f8', name: 'Riley S.', handle: '@rileys', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=RileyS', platform: 'OnlyFans', tier: 'vip', totalSpent: 3200, joinedDate: '2024-06-18', lastActive: '12d ago', status: 'churned' },
  { id: 'f9', name: 'Drew H.', handle: '@drewh', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DrewH', platform: 'Instagram', tier: 'free', totalSpent: 0, joinedDate: '2025-04-10', lastActive: '1d ago', status: 'active' },
  { id: 'f10', name: 'Jamie F.', handle: '@jamief', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JamieF', platform: 'OnlyFans', tier: 'subscriber', totalSpent: 1240, joinedDate: '2024-09-22', lastActive: '6h ago', status: 'active' },
]

export const fanStats = {
  total: 12480,
  vip: 842,
  newThisMonth: 386,
  atRisk: 124,
  churned: 58,
  avgLifetimeValue: 186,
}
