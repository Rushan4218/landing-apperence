import { Button } from '@/components/ui/button'
import { ArrowRight, Star } from 'lucide-react'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full border border-border">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="text-sm font-medium text-foreground">Trusted by 500+ restaurants worldwide</span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
                All-in-One Restaurant Management System
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Streamline your restaurant operations with our comprehensive POS, inventory management, table ordering, and real-time analytics. Perfect for restaurants, cafes, and multi-branch businesses.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/login">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="px-8">
                  View Demo
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-primary">500+</div>
                <p className="text-sm text-muted-foreground">Active Restaurants</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <p className="text-sm text-muted-foreground">Uptime</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">24/7</div>
                <p className="text-sm text-muted-foreground">Support</p>
              </div>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-96 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 rounded-3xl border border-border flex items-center justify-center">
              {/* Dashboard Preview Placeholder */}
              <div className="space-y-4 p-8 w-full">
                <div className="h-8 bg-primary/30 rounded-lg w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-primary/20 rounded w-full"></div>
                  <div className="h-4 bg-primary/20 rounded w-5/6"></div>
                  <div className="h-4 bg-primary/20 rounded w-4/5"></div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="h-20 bg-primary/20 rounded-lg"></div>
                  <div className="h-20 bg-primary/20 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
