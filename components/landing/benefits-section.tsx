import { Clock, Zap, CheckCircle, Layers } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: 'Save Time',
    description: 'Automate repetitive tasks and streamline workflows to focus on what matters most.',
    color: 'text-primary',
  },
  {
    icon: Zap,
    title: 'Increase Efficiency',
    description: 'Optimize operations with smart suggestions and data-driven insights.',
    color: 'text-primary',
  },
  {
    icon: CheckCircle,
    title: 'Reduce Errors',
    description: 'Minimize human mistakes with automated calculations and validations.',
    color: 'text-primary',
  },
  {
    icon: Layers,
    title: 'Centralized Control',
    description: 'Manage everything from a single platform—no more scattered systems.',
    color: 'text-primary',
  },
]

export default function BenefitsSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose RestroSphere?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the benefits that hundreds of restaurants are already enjoying.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div key={index} className="group p-8 bg-background border border-border rounded-2xl hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <div className={`w-14 h-14 rounded-lg bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors`}>
                  <Icon className={`w-7 h-7 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
