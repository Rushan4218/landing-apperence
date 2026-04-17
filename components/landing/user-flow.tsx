import { Button } from '@/components/ui/button'
import { Building2, Users } from 'lucide-react'

export default function UserFlow() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Path
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you&apos;re managing a single location or multiple branches, we have the perfect solution for you.
          </p>
        </div>

        {/* Two Column Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Single Restaurant */}
          <div className="group relative p-8 bg-background border border-border rounded-2xl hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Single Restaurant Owner
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Perfect for independent restaurants and cafes. Manage your POS, inventory, and operations from a single, intuitive dashboard.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                Register Restaurant
              </Button>
            </div>
          </div>

          {/* Card 2: Multi-Location Owner */}
          <div className="group relative p-8 bg-background border border-border rounded-2xl hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Multi-Location Owner
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Manage multiple branches, franchises, and cloud kitchens with unified analytics and centralized control across all locations.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <Button className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
                Create Owner Account
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
