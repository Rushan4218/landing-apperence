import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Start Managing Your Restaurant Smarter Today
          </h2>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join hundreds of successful restaurant owners using RestroSphere to streamline their operations and grow their business.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/login">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base w-full"
              >
                Get Started for Free <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="px-8 h-12 text-base w-full"
              >
                Schedule a Demo
              </Button>
            </Link>
          </div>

          {/* Trust Statement */}
          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">No credit card required.</span> 14-day free trial. 24/7 support included.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
