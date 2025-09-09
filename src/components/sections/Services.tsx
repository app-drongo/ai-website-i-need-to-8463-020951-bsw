import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Scale,
  FileText,
  Users,
  Shield,
  Briefcase,
  Home,
  Car,
  Building,
} from 'lucide-react';

export default function ServicesListDescriptions() {
  const services = [
    {
      id: 'personal-injury',
      title: 'Personal Injury Law',
      description: 'Maximum compensation for accident victims and their families',
      longDescription:
        'Our personal injury attorneys fight tirelessly to secure the compensation you deserve after accidents, medical malpractice, or workplace injuries. We handle all aspects of your case while you focus on recovery.',
      icon: Shield,
      benefits: [
        'No fees unless we win your case',
        '24/7 case support and updates',
        'Medical expert witness network',
        'Average settlement 3x higher than self-representation',
      ],
      pricing: 'Contingency fee basis',
      timeline: '6-18 months typical resolution',
      featured: true,
      badge: 'Most Successful',
    },
    {
      id: 'family-law',
      title: 'Family Law & Divorce',
      description: "Compassionate guidance through life's most difficult transitions",
      longDescription:
        'Navigate divorce, child custody, and family disputes with experienced legal counsel. We protect your interests while prioritizing the well-being of your children and family relationships.',
      icon: Users,
      benefits: [
        'Child custody and support advocacy',
        'Asset division and protection',
        'Mediation and collaborative divorce',
        'Domestic violence protection orders',
      ],
      pricing: 'Flat fee packages available',
      timeline: '3-12 months depending on complexity',
    },
    {
      id: 'criminal-defense',
      title: 'Criminal Defense',
      description: 'Aggressive defense protecting your rights and freedom',
      longDescription:
        'Facing criminal charges requires immediate, experienced legal representation. Our criminal defense team has successfully defended thousands of cases, from misdemeanors to serious felonies.',
      icon: Scale,
      benefits: [
        '24/7 emergency arrest response',
        'Former prosecutor on our team',
        'Plea negotiation expertise',
        'Trial-tested defense strategies',
      ],
      pricing: 'Free initial consultation',
      timeline: 'Immediate response available',
    },
    {
      id: 'real-estate-law',
      title: 'Real Estate Law',
      description: 'Complete legal support for property transactions and disputes',
      longDescription:
        'Whether buying, selling, or facing property disputes, our real estate attorneys ensure your transactions are legally sound and your investments are protected.',
      icon: Home,
      benefits: [
        'Purchase and sale agreements',
        'Title examination and insurance',
        'Landlord-tenant dispute resolution',
        'Commercial real estate transactions',
      ],
      pricing: 'Competitive flat rates',
      timeline: '2-6 weeks per transaction',
      badge: 'Trusted',
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Legal Practice Areas
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Experienced Legal Representation
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              When You Need It Most
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Green Path Legal provides comprehensive legal services with a proven track record of
            success across multiple practice areas
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div key={service.id}>
                <div
                  className={`
                  group relative overflow-hidden rounded-2xl
                  ${
                    service.featured
                      ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8'
                      : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}
                >
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div
                        className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${
                          service.featured
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-primary/10 text-primary'
                        }
                      `}
                      >
                        <Icon className="size-7" />
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">{service.title}</h3>
                        {service.badge && (
                          <Badge variant={service.featured ? 'default' : 'secondary'}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">{service.description}</p>

                      {service.longDescription && (
                        <p className="text-muted-foreground">{service.longDescription}</p>
                      )}

                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Fee Structure:</span>
                            <span className="text-sm font-semibold">{service.pricing}</span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">{service.timeline}</span>
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button
                          variant={service.featured ? 'default' : 'outline'}
                          className="group/btn"
                        >
                          Free Consultation
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separator between items */}
                {index < services.length - 1 && <Separator className="my-8" />}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Need Legal Advice Outside These Areas?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Green Path Legal has a network of trusted attorneys across all practice areas. We'll
            connect you with the right legal expert for your specific situation.
          </p>
          <Button size="lg">
            Schedule Your Free Consultation
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
