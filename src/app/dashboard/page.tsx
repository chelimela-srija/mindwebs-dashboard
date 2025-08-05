'use client'

import { Card, CardContent } from '@/components/ui/card'

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Welcome to the Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">👤 Profile</h2>
            <p className="text-sm text-muted-foreground">Check your settings.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">📁 Projects</h2>
            <p className="text-sm text-muted-foreground">View all your work.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">⚙️ Settings</h2>
            <p className="text-sm text-muted-foreground">Manage preferences.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
