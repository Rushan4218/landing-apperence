import { Flame, Mail, Phone, MessageSquare } from 'lucide-react'

const footerLinks = {
  Product: ['Features', 'Pricing', 'Security', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Documentation', 'Guides', 'API Reference', 'Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
}

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@restroshere.com', href: 'mailto:hello@restroshere.com' },
  { icon: Phone, label: 'Phone', value: '+1 (800) 737-8760', href: 'tel:+1-800-737-8760' },
  { icon: MessageSquare, label: 'Support', value: 'support@restroshere.com', href: 'mailto:support@restroshere.com' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Section */}
        <div className="mb-12 p-6 bg-card border border-border rounded-lg">
          <h3 className="text-lg font-bold text-foreground mb-6">Get in Touch</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {contactInfo.map((contact) => {
              const Icon = contact.icon
              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="flex items-start gap-3 p-4 rounded-lg hover:bg-secondary transition-colors group"
                >
                  <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:text-primary/80 transition-colors mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{contact.label}</p>
                    <p className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {contact.value}
                    </p>
                  </div>
                </a>
              )
            })}
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 text-primary">
                <Flame className="w-8 h-8" />
              </div>
              <span className="font-semibold text-lg text-primary">RestroSphere</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Empowering restaurants to operate smarter and grow faster.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-border hover:bg-primary hover:text-primary-foreground flex items-center justify-center text-muted-foreground hover:text-primary-foreground transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-semibold">f</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-foreground mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 RestroSphere. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Status
              </a>
              <span className="text-muted-foreground">•</span>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact Us
              </a>
              <span className="text-muted-foreground">•</span>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Made with ❤️
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
