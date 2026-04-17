import { Star } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const testimonials = [
  {
    quote: "RestroSphere transformed how we manage our restaurant. We've reduced order errors by 95% and improved customer satisfaction significantly.",
    author: 'Raj Patel',
    role: 'Owner, Namaste Bistro',
    initials: 'RP',
    rating: 5,
  },
  {
    quote: "The multi-location dashboard saved us hours every week. Managing 3 restaurants is now effortless compared to before.",
    author: 'Sarah Johnson',
    role: 'Owner, Johnson&apos;s Cafe Chain',
    initials: 'SJ',
    rating: 5,
  },
  {
    quote: "The QR menu feature alone increased our online orders by 40%. Customer adoption has been incredible. Best decision we made this year.",
    author: 'Marco Romano',
    role: 'Manager, Pasta House',
    initials: 'MR',
    rating: 5,
  },
  {
    quote: "The analytics helped us optimize our menu pricing. We now know exactly which items are most profitable and adjust accordingly.",
    author: 'Aisha Khan',
    role: 'Operations Manager, Urban Eats',
    initials: 'AK',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Loved by Restaurant Owners
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers have to say about RestroFlow.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 bg-background border border-border rounded-xl hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
