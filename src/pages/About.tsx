import Layout from "@/components/layout/Layout";
import SEO from "@/components/common/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Eye, Heart, Award, Users, TrendingUp } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in everything we do, delivering solutions that exceed expectations.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We build trust through transparency, honesty, and ethical business practices.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in the power of teamwork and partnership to achieve remarkable results.",
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "We embrace change and continuously evolve to stay ahead of industry trends.",
  },
];

const team = [
  { name: "Alexandra Chen", role: "CEO & Founder", initial: "A" },
  { name: "Marcus Johnson", role: "CTO", initial: "M" },
  { name: "Sarah Williams", role: "COO", initial: "S" },
  { name: "David Kim", role: "Head of Design", initial: "D" },
];

const About = () => {
  return (
    <Layout>
      <SEO
        title="About Us"
        description="Learn about Apex - our mission, values, and the team behind innovative business solutions that transform industries."
        keywords="about apex, company mission, business values, leadership team, company history"
      />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 animate-fade-up">
              About Us
            </span>
            <h1 className="heading-1 text-primary mb-6 animate-fade-up animation-delay-100">
              Building the Future of <span className="gradient-text">Business Innovation</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-fade-up animation-delay-200">
              Since 2015, we've been helping businesses transform, grow, and succeed in an ever-changing digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="p-8 lg:p-12 rounded-3xl bg-primary text-primary-foreground">
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h2 className="heading-3 mb-4">Our Mission</h2>
              <p className="text-primary-foreground/80 text-lg">
                To empower businesses of all sizes with innovative technology solutions that drive growth, enhance efficiency, and create lasting value for our clients and their customers.
              </p>
            </div>
            <div className="p-8 lg:p-12 rounded-3xl bg-card border border-border">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-accent" />
              </div>
              <h2 className="heading-3 text-primary mb-4">Our Vision</h2>
              <p className="text-muted-foreground text-lg">
                To be the world's most trusted partner for business transformation, recognized for our commitment to excellence, innovation, and the success of our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="heading-2 text-primary mb-6">
                From Startup to Industry Leader
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2015 by a team of passionate entrepreneurs, Apex started with a simple mission: to make enterprise-grade technology accessible to businesses of all sizes.
                </p>
                <p>
                  What began as a small consulting firm has grown into a global technology partner, serving over 500 companies across 30 countries. Our journey has been defined by our unwavering commitment to our clients' success.
                </p>
                <p>
                  Today, we continue to push boundaries, innovate relentlessly, and help businesses navigate the complexities of digital transformation with confidence.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-2">2015</div>
                <div className="text-muted-foreground">Founded</div>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-2">500+</div>
                <div className="text-muted-foreground">Clients</div>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-2">30</div>
                <div className="text-muted-foreground">Countries</div>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-2">150+</div>
                <div className="text-muted-foreground">Team Members</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Our Values
            </span>
            <h2 className="heading-2 text-primary mb-4">
              The Principles That Guide Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Our core values shape every decision we make and every solution we deliver.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 text-center card-hover"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="heading-4 text-primary mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Our Team
            </span>
            <h2 className="heading-2 text-primary mb-4">
              Meet the Leadership
            </h2>
            <p className="text-lg text-muted-foreground">
              Industry veterans dedicated to your success.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="p-6 rounded-2xl bg-card border border-border hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent transition-colors duration-300">
                  <span className="text-3xl font-bold text-accent group-hover:text-accent-foreground transition-colors duration-300">
                    {member.initial}
                  </span>
                </div>
                <h3 className="font-semibold text-primary text-lg">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-primary-foreground mb-6">
            Want to Join Our Team?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for innovation.
          </p>
          <Link to="/contact">
            <Button variant="accent" size="xl">
              View Open Positions
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default About;
