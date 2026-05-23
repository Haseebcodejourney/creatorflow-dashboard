import { useState } from 'react'
import {
  User,
  Link2,
  Bell,
  CreditCard,
  Shield,
  Camera,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Avatar } from '@/components/ui/avatar'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import { creator } from '@/data/mockData'
import { usePersistedState } from '@/hooks/usePersistedState'
import { STORAGE_KEYS } from '@/lib/storage'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/lib/utils'
import type { Platform } from '@/types'

interface ProfileSettings {
  name: string
  handle: string
  bio: string
}

const defaultProfile: ProfileSettings = {
  name: creator.name,
  handle: creator.handle,
  bio: 'Premium content creator. New drops every week ✨',
}

type SettingsTab = 'profile' | 'platforms' | 'notifications' | 'billing' | 'security'

const tabs: { id: SettingsTab; label: string; icon: typeof User }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'platforms', label: 'Platforms', icon: Link2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'security', label: 'Security', icon: Shield },
]

const connectedPlatforms: { platform: Platform; connected: boolean; handle: string }[] = [
  { platform: 'OnlyFans', connected: true, handle: '@lunavelvet' },
  { platform: 'Fansly', connected: true, handle: '@lunavelvet' },
  { platform: 'Twitter/X', connected: true, handle: '@lunavelvet' },
  { platform: 'Instagram', connected: false, handle: '' },
  { platform: 'TikTok', connected: false, handle: '' },
]

export function Settings() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')
  const [profile, setProfile] = usePersistedState<ProfileSettings>(
    STORAGE_KEYS.profile,
    defaultProfile
  )
  const [notifications, setNotifications] = usePersistedState(STORAGE_KEYS.notifications, {
    newSubscriber: true,
    newMessage: true,
    ppvSale: true,
    weeklyReport: true,
    complianceReminder: true,
    marketing: false,
  })
  const [platforms, setPlatforms] = usePersistedState(STORAGE_KEYS.platforms, connectedPlatforms)

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Account, connected platforms, and preferences
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <Card className="lg:w-56 shrink-0">
          <CardContent className="p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  activeTab === tab.id
                    ? 'bg-primary/15 text-foreground'
                    : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </CardContent>
        </Card>

        <div className="min-w-0 flex-1">
          {activeTab === 'profile' && (
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>Your public creator identity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar src={creator.avatar} alt={creator.name} size="lg" />
                  <Button variant="outline" size="sm" className="gap-2">
                    <Camera className="h-4 w-4" />
                    Change Photo
                  </Button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm text-muted-foreground">Display Name</label>
                    <Input
                      value={profile.name}
                      onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Handle</label>
                    <Input
                      value={profile.handle}
                      onChange={(e) => setProfile((p) => ({ ...p, handle: e.target.value }))}
                      className="mt-1.5"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm text-muted-foreground">Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                      rows={3}
                      className="mt-1.5 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <Button onClick={() => toast('Profile saved locally', 'success')}>
                  Save Profile
                </Button>
              </CardContent>
            </Card>
          )}

          {activeTab === 'platforms' && (
            <Card>
              <CardHeader>
                <CardTitle>Connected Platforms</CardTitle>
                <CardDescription>Link your creator accounts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {platforms.map((p, i) => (
                  <div
                    key={p.platform}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/15 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <PlatformIcon platform={p.platform} size="md" />
                      <div>
                        <p className="font-medium">{p.platform}</p>
                        <p className="text-xs text-muted-foreground">
                          {p.connected ? p.handle : 'Not connected'}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant={p.connected ? 'outline' : 'default'}
                      size="sm"
                      onClick={() =>
                        setPlatforms((prev) =>
                          prev.map((x, j) =>
                            j === i ? { ...x, connected: !x.connected, handle: x.connected ? '' : '@lunavelvet' } : x
                          )
                        )
                      }
                    >
                      {p.connected ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Choose what you want to be notified about</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(
                  Object.entries(notifications) as [keyof typeof notifications, boolean][]
                ).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/15 px-4 py-3"
                  >
                    <span className="text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) =>
                        setNotifications((prev) => ({ ...prev, [key]: checked }))
                      }
                    />
                  </div>
                ))}
                <Button
                  className="mt-2"
                  size="sm"
                  onClick={() => toast('Notification preferences saved', 'success')}
                >
                  Save Notifications
                </Button>
              </CardContent>
            </Card>
          )}

          {activeTab === 'billing' && (
            <Card>
              <CardHeader>
                <CardTitle>Billing</CardTitle>
                <CardDescription>CreatorFlow subscription & payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/5 p-5">
                  <p className="text-sm text-muted-foreground">Current Plan</p>
                  <p className="text-2xl font-bold gradient-text">{creator.tier}</p>
                  <p className="mt-1 text-sm text-muted-foreground">$49/month · Renews Jun 24, 2026</p>
                  <Button className="mt-4" variant="outline" size="sm">
                    Upgrade to Elite
                  </Button>
                </div>
                <div className="rounded-xl border border-border/60 bg-muted/15 p-4">
                  <p className="text-sm font-medium">Payment Method</p>
                  <p className="mt-1 text-sm text-muted-foreground">Visa ending in 4242</p>
                  <Button variant="ghost" size="sm" className="mt-2">
                    Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Password and account protection</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <Input type="email" defaultValue="luna@creatorflow.app" className="mt-1.5" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Current Password</label>
                  <Input type="password" placeholder="••••••••" className="mt-1.5" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">New Password</label>
                  <Input type="password" placeholder="••••••••" className="mt-1.5" />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/15 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium">Two-Factor Authentication</p>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <Switch checked={false} onCheckedChange={() => {}} />
                </div>
                <Button onClick={() => toast('Security settings saved', 'success')}>
                  Update Security
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
