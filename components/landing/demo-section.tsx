import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart3, ShoppingCart, TrendingUp } from 'lucide-react'

export default function DemoSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Our Dashboard
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get a glimpse of our intuitive and powerful management interface.
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-background border border-border rounded-2xl overflow-hidden">
          <Tabs defaultValue="sales" className="w-full">
            <TabsList className="w-full rounded-none border-b bg-secondary/50 justify-start gap-0 h-auto p-0">
              <TabsTrigger
                value="sales"
                className="rounded-none border-r border-border py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-b-primary data-[state=active]:bg-background"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Sales Dashboard
              </TabsTrigger>
              <TabsTrigger
                value="orders"
                className="rounded-none border-r border-border py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-b-primary data-[state=active]:bg-background"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Orders
              </TabsTrigger>
              <TabsTrigger
                value="inventory"
                className="rounded-none py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-b-primary data-[state=active]:bg-background"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Inventory
              </TabsTrigger>
            </TabsList>

            {/* Content */}
            <div className="p-8">
              <TabsContent value="sales" className="m-0">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Total Revenue', value: '$45,230', change: '+12.5%' },
                      { label: 'Orders', value: '1,234', change: '+8.2%' },
                      { label: 'Avg Order Value', value: '$36.50', change: '+3.1%' },
                      { label: 'Customers', value: '892', change: '+15.3%' },
                    ].map((stat, i) => (
                      <div key={i} className="p-4 bg-secondary/50 rounded-lg border border-border">
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-xs text-primary mt-1">{stat.change} this month</p>
                      </div>
                    ))}
                  </div>
                  <div className="h-64 bg-primary/5 rounded-lg border border-border flex items-center justify-center">
                    <p className="text-muted-foreground">Sales Chart Visualization</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="orders" className="m-0">
                <div className="space-y-4">
                  {[
                    { id: 'ORD-2024-001', customer: 'John Doe', items: '3', status: 'Completed', amount: '$45.00' },
                    { id: 'ORD-2024-002', customer: 'Jane Smith', items: '5', status: 'In Progress', amount: '$78.50' },
                    { id: 'ORD-2024-003', customer: 'Mike Johnson', items: '2', status: 'Pending', amount: '$32.00' },
                  ].map((order, i) => (
                    <div key={i} className="p-4 bg-secondary/50 rounded-lg border border-border flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.customer} • {order.items} items</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{order.amount}</p>
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">{order.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="inventory" className="m-0">
                <div className="space-y-4">
                  {[
                    { item: 'Flour (Wheat)', stock: '245 kg', status: 'In Stock', threshold: '100 kg' },
                    { item: 'Cooking Oil', stock: '45 L', status: 'Low Stock', threshold: '50 L' },
                    { item: 'Tomatoes (Fresh)', stock: '120 kg', status: 'In Stock', threshold: '100 kg' },
                    { item: 'Chicken Breast', stock: '12 kg', status: 'Critical', threshold: '20 kg' },
                  ].map((item, i) => (
                    <div key={i} className="p-4 bg-secondary/50 rounded-lg border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-foreground">{item.item}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.status === 'In Stock' ? 'bg-green-100 text-green-700' :
                          item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Stock: {item.stock}</span>
                        <span>Threshold: {item.threshold}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
