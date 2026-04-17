import { Check, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '1',
    title: 'Create Account',
    description: 'Sign up in minutes with your basic restaurant information and preferences.',
  },
  {
    number: '2',
    title: 'Setup Restaurant',
    description: 'Configure your menu, tables, staff roles, and payment methods seamlessly.',
  },
  {
    number: '3',
    title: 'Start Managing',
    description: 'Begin accepting orders, managing inventory, and analyzing real-time data.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get Started in 3 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From signup to live operations, RestroSphere makes it easy to get your business running.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line for desktop */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary to-accent"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Circle */}
                <div className="flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-3xl border-4 border-background shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center py-4">
                    <ArrowRight className="w-6 h-6 text-primary rotate-90" />
                  </div>
                )}

                {/* Content */}
                <div className="text-center mt-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
