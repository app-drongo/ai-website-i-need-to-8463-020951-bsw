import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Scale,
  Users,
  Award,
  Shield,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Gavel,
  BookOpen,
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Scale,
      title: 'Justice Focused',
      description:
        "We're committed to ensuring every client receives fair representation and the justice they deserve, regardless of their background.",
    },
    {
      icon: BookOpen,
      title: 'Legal Excellence',
      description:
        'We stay current with evolving laws and precedents, bringing decades of combined legal expertise to every case.',
    },
    {
      icon: Shield,
      title: 'Client Protection',
      description:
        "Your rights and interests are our top priority. We build every strategy with our clients' protection and success at the center.",
    },
    {
      icon: Gavel,
      title: 'Proven Results',
      description:
        "From complex litigation to simple consultations, we're helping clients nationwide achieve favorable legal outcomes.",
    },
  ];

  const stats = [
    { value: '2008', label: 'Established', icon: Award },
    { value: '2,500+', label: 'Cases Won', icon: Users },
    { value: '98%', label: 'Success Rate', icon: TrendingUp },
    { value: '15+', label: 'Practice Areas', icon: Scale },
  ];

  const team = [
    {
      name: 'Margaret Thompson',
      role: 'Senior Partner',
      image: 'MT',
      bio: 'Former District Attorney. 25+ years in criminal defense and civil litigation.',
    },
    {
      name: 'Robert Martinez',
      role: 'Managing Partner',
      image: 'RM',
      bio: 'Corporate law specialist. Expert in business formation and contract disputes.',
    },
    {
      name: 'Jennifer Walsh',
      role: 'Family Law Attorney',
      image: 'JW',
      bio: 'Compassionate advocate specializing in divorce, custody, and adoption cases.',
    },
    {
      name: 'Thomas Chen',
      role: 'Personal Injury Attorney',
      image: 'TC',
      bio: 'Trial lawyer with record-breaking settlements in personal injury cases.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Green Path Legal
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Dedicated to Your
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Legal Success
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a trusted team of attorneys, paralegals, and legal professionals committed to
            providing exceptional legal representation and personalized service to every client.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Foundation</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2008 by a group of experienced attorneys, Green Path Legal was
                established to address a critical need: accessible, high-quality legal
                representation for individuals and businesses.
              </p>
              <p>
                After witnessing too many clients struggle with complex legal systems and impersonal
                law firms, we knew there had to be a better approach. So we created it.
              </p>
              <p>
                Today, we're proud to have successfully represented over 2,500 clients across
                multiple practice areas, helping them navigate their legal challenges with
                confidence and achieve favorable outcomes.
              </p>
            </div>
            <Button className="group">
              Schedule Free Consultation
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Every client deserves dedicated representation and a clear path to justice."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      - Margaret Thompson, Senior Partner
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Core Values</h3>
            <p className="text-muted-foreground">
              The principles that guide our legal practice and every client relationship we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Legal Team</h3>
            <p className="text-muted-foreground">
              Experienced attorneys and legal professionals working together to achieve the best
              outcomes for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              View All Attorneys
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Green Path Legal transformed a complex business dispute into a clear victory. Their
                expertise and dedication saved our company and exceeded all expectations."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  DR
                </div>
                <div className="text-left">
                  <div className="font-semibold">David Richardson</div>
                  <div className="text-sm text-muted-foreground">CEO, Richardson Manufacturing</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
