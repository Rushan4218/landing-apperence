'use client'

import { Search, Filter, Download } from 'lucide-react'

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground mt-1">Manage and track all your restaurant orders</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="w-full sm:w-96 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-secondary rounded-lg border border-border transition-colors">
            <Filter className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-secondary rounded-lg border border-border transition-colors">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content coming soon */}
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <h2 className="text-xl font-bold text-foreground mb-2">Orders Management</h2>
        <p className="text-muted-foreground">Coming soon - Detailed order management interface</p>
      </div>
    </div>
  )
}
