import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Scale,
  Shield,
  Users,
  FileText,
} from 'lucide-react';

export default function Footer() {
  const footerSections = [
    {
      title: 'Practice Areas',
      links: [
        { name: 'Personal Injury', href: '/personal-injury' },
        { name: 'Corporate Law', href: '/corporate-law' },
        { name: 'Family Law', href: '/family-law' },
        { name: 'Criminal Defense', href: '/criminal-defense' },
        { name: 'Real Estate Law', href: '/real-estate' },
        { name: 'Employment Law', href: '/employment-law' },
      ],
    },
    {
      title: 'About Green Path',
      links: [
        { name: 'Our Attorneys', href: '/attorneys' },
        { name: 'Case Results', href: '/case-results' },
        { name: 'Client Testimonials', href: '/testimonials' },
        { name: 'Legal News', href: '/legal-news' },
        { name: 'Community Involvement', href: '/community' },
        { name: 'Office Locations', href: '/locations' },
      ],
    },
    {
      title: 'Legal Resources',
      links: [
        { name: 'Legal FAQ', href: '/faq' },
        { name: 'Legal Forms', href: '/legal-forms' },
        { name: 'Know Your Rights', href: '/rights' },
        { name: 'Legal Guides', href: '/guides' },
        { name: 'Case Studies', href: '/case-studies' },
        { name: 'Legal Updates', href: '/updates' },
      ],
    },
    {
      title: 'Client Services',
      links: [
        { name: 'Client Portal', href: '/client-portal' },
        { name: 'Payment Options', href: '/payment' },
        { name: 'Document Upload', href: '/documents' },
        { name: 'Emergency Contact', href: '/emergency' },
        { name: 'Fee Structure', href: '/fees' },
        { name: 'Consultation Booking', href: '/book-consultation' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/greenpathegal' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/greenpathegal' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/greenpathegal' },
  ];

  return (
    <footer className="bg-card border-t border-primary/20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-primary flex items-center justify-center">
                  <Scale className="size-6 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl text-primary">Green Path Legal</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Providing exceptional legal representation with integrity and dedication. Trusted by
                thousands of clients across personal injury, corporate law, and family matters.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">contact@greenpathegal.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+1 (555) LAW-HELP</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">
                  1247 Justice Boulevard, Legal District
                </span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <FileText className="size-4 text-primary" />
                Legal Updates Newsletter
              </h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email for legal insights"
                  className="flex-1 px-3 py-2 text-sm border border-primary/30 rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Stay informed about legal changes that affect you. Attorney-client privilege
                protected.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-primary">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Contact Banner */}
      <div className="bg-primary/10 border-y border-primary/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <Shield className="size-5 text-primary" />
              <span className="text-sm font-medium">24/7 Emergency Legal Assistance Available</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Emergency Hotline: (555) 911-LAW
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/20 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 Green Path Legal. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                <Users className="size-3 text-primary" /> Serving clients with excellence since 1995
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Connect with us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-primary/20">
            <Link
              href="/attorney-advertising"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Attorney Advertising
            </Link>
            <Link
              href="/privacy-policy"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/disclaimer"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Legal Disclaimer
            </Link>
            <Link
              href="/bar-admissions"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Bar Admissions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
