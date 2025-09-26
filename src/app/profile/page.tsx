import { UserProfile } from '@/components/user/user-profile'

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account settings and musical preferences
        </p>
      </div>

      <UserProfile />
    </div>
  )
}
