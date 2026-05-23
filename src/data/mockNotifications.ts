export interface AppNotification {
  id: string
  title: string
  message: string
  time: string
  read: boolean
  type: 'message' | 'sale' | 'fan' | 'system'
}

export const mockNotifications: AppNotification[] = [
  {
    id: 'n1',
    title: 'New message',
    message: 'Alex M. sent you a message',
    time: '2m ago',
    read: false,
    type: 'message',
  },
  {
    id: 'n2',
    title: 'PPV sale',
    message: 'Midnight Collection Vol. 3 earned $120',
    time: '18m ago',
    read: false,
    type: 'sale',
  },
  {
    id: 'n3',
    title: 'New subscriber',
    message: 'Jordan K. subscribed on Fansly',
    time: '1h ago',
    read: false,
    type: 'fan',
  },
  {
    id: 'n4',
    title: 'Compliance reminder',
    message: '2257 record-keeping due Jun 1',
    time: '3h ago',
    read: true,
    type: 'system',
  },
  {
    id: 'n5',
    title: 'Weekly report ready',
    message: 'Your analytics summary is available',
    time: '1d ago',
    read: true,
    type: 'system',
  },
]
