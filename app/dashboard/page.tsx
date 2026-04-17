'use client'

import { useState, useEffect } from 'react'
import {
  TrendingUp,
  ShoppingCart,
  Users,
  DollarSign,
  Activity,
  Zap,
} from 'lucide-react'

const StatCard = ({
  icon: Icon,
  label,
  value,
  change,
  changeType,
}: {
  icon: React.ReactNode
  label: string
  value: string | number
  change?: string
  changeType?: 'up' | 'down'
}) => (
  <div className="bg-card border border-border rounded-lg p-5 sm:p-6">
    <div className="flex items-start justify-between mb-4">
      <div className="p-2 bg-primary/10 rounded-lg text-primary">
        {Icon}
      </div>
      {change && (
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${
            changeType === 'up'
              ? 'bg-green-500/10 text-green-600 dark:text-green-400'
              : 'bg-red-500/10 text-red-600 dark:text-red-400'
          }`}
        >
          {change}
        </span>
      )}
    </div>
    <p className="text-muted-foreground text-sm mb-1">{label}</p>
    <p className="text-2xl sm:text-3xl font-bold text-foreground">{value}</p>
  </div>
)

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Welcome back!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s happening at your restaurant today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Total Revenue"
          value="$12,450.50"
          change="+12.5%"
          changeType="up"
        />
        <StatCard
          icon={<ShoppingCart className="w-6 h-6" />}
          label="Orders Today"
          value="156"
          change="+8.2%"
          changeType="up"
        />
        <StatCard
          icon={<Users className="w-6 h-6" />}
          label="Active Customers"
          value="3,284"
          change="+4.3%"
          changeType="up"
        />
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales trend */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-foreground">Sales Trend</h2>
              <p className="text-sm text-muted-foreground">Last 7 days</p>
            </div>
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-4">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
              (day, index) => {
                const heights = [60, 75, 65, 85, 90, 95, 88]
                return (
                  <div key={day} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-16">{day}</span>
                    <div className="flex-1 bg-secondary rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-primary rounded-full h-full transition-all"
                        style={{ width: `${heights[index]}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-foreground w-12 text-right">
                      ${(1000 + index * 500).toLocaleString()}
                    </span>
                  </div>
                )
              }
            )}
          </div>
        </div>

        {/* Top items */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-foreground">Top Selling Items</h2>
              <p className="text-sm text-muted-foreground">This week</p>
            </div>
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-4">
            {[
              { name: 'Grilled Salmon', orders: 245, revenue: '$1,470' },
              { name: 'Margherita Pizza', orders: 198, revenue: '$1,188' },
              { name: 'Caesar Salad', orders: 156, revenue: '$624' },
              { name: 'Ribeye Steak', orders: 142, revenue: '$1,278' },
              { name: 'Garlic Bread', orders: 128, revenue: '$256' },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0">
                <div>
                  <p className="font-medium text-foreground text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.orders} orders</p>
                </div>
                <p className="font-bold text-primary">{item.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">Recent Orders</h2>
            <p className="text-sm text-muted-foreground">Today&apos;s activity</p>
          </div>
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold text-foreground">Order ID</th>
                <th className="text-left py-3 px-2 font-semibold text-foreground">Customer</th>
                <th className="text-left py-3 px-2 font-semibold text-foreground">Items</th>
                <th className="text-left py-3 px-2 font-semibold text-foreground">Amount</th>
                <th className="text-left py-3 px-2 font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: '#1001', customer: 'John Smith', items: 3, amount: '$45.99', status: 'Completed' },
                { id: '#1002', customer: 'Sarah Johnson', items: 2, amount: '$32.50', status: 'Completed' },
                { id: '#1003', customer: 'Mike Davis', items: 4, amount: '$78.25', status: 'In Progress' },
                { id: '#1004', customer: 'Emily Wilson', items: 2, amount: '$28.75', status: 'Completed' },
              ].map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                  <td className="py-3 px-2 font-medium text-foreground">{order.id}</td>
                  <td className="py-3 px-2 text-foreground">{order.customer}</td>
                  <td className="py-3 px-2 text-foreground">{order.items} items</td>
                  <td className="py-3 px-2 font-semibold text-primary">{order.amount}</td>
                  <td className="py-3 px-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'Completed'
                          ? 'bg-green-500/10 text-green-600 dark:text-green-400'
                          : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
