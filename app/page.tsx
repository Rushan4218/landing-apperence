'use client'

import { ArrowRight, BarChart3, Cog, MessageSquare, PieChart, QrCode, Settings, Users, Zap, ChevronRight, Star, Clock, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Header from '@/components/landing/header'
import HeroSection from '@/components/landing/hero-section'
import UserFlow from '@/components/landing/user-flow'
import FeaturesSection from '@/components/landing/features-section'
import DemoSection from '@/components/landing/demo-section'
import HowItWorks from '@/components/landing/how-it-works'
import BenefitsSection from '@/components/landing/benefits-section'
import PricingPreview from '@/components/landing/pricing-preview'
import TestimonialsSection from '@/components/landing/testimonials-section'
import FinalCTA from '@/components/landing/final-cta'
import Footer from '@/components/landing/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <UserFlow />
      <FeaturesSection />
      <DemoSection />
      <HowItWorks />
      <BenefitsSection />
      <PricingPreview />
      <TestimonialsSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
