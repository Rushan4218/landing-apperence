'use client'

import { Save } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Configure your RestroSphere account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings menu */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg p-4 space-y-2">
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-foreground font-medium">
              General
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
              Billing
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
              Security
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
              Notifications
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
              Integrations
            </button>
          </div>
        </div>

        {/* Settings content */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">General Settings</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Restaurant Name</label>
                  <input
                    type="text"
                    placeholder="Your restaurant name"
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@restaurant.com"
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                  <input
                    type="tel"
                    placeholder="+1 (800) 737-8760"
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
