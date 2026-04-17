import { BarChart3, ShoppingCart, QrCode, PieChart, Layers, Users, Clock, TrendingUp, Zap } from 'lucide-react'

const features = [
  {
    icon: ShoppingCart,
    title: 'POS Billing',
    description: 'Fast, reliable point-of-sale system with multiple payment options and quick checkout.',
  },
  {
    icon: Layers,
    title: 'Inventory Management',
    description: 'Track stock levels in real-time, manage suppliers, and minimize waste automatically.',
  },
  {
    icon: QrCode,
    title: 'Table & QR Ordering',
    description: 'Enable customers to order directly from their tables with scannable QR menus.',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    description: 'Comprehensive dashboards showing sales trends, peak hours, and customer insights.',
  },
  {
    icon: Layers,
    title: 'Multi-branch Dashboard',
    description: 'Monitor all your locations simultaneously with unified reporting and controls.',
  },
  {
    icon: Users,
    title: 'Staff Management',
    description: 'Schedule staff, track attendance, manage roles, and monitor performance metrics.',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Modern Restaurants
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to run your restaurant efficiently and grow your business.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative p-6 rounded-xl border border-border bg-background hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
