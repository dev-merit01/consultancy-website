import Layout from "@/components/layout/Layout";
import SEO from "@/components/common/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Code,
  LineChart,
  Cloud,
  Shield,
  Smartphone,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Tailored solutions designed to meet your unique business requirements and drive operational efficiency.",
    features: ["Web Applications", "Enterprise Software", "API Development", "System Integration"],
  },
  {
    icon: LineChart,
    title: "Business Intelligence",
    description: "Transform data into actionable insights with our advanced analytics and reporting solutions.",
    features: ["Data Analytics", "Custom Dashboards", "Predictive Models", "Real-time Reporting"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Migrate, optimize, and manage your cloud infrastructure for maximum performance and cost efficiency.",
    features: ["Cloud Migration", "Infrastructure Setup", "DevOps Services", "Cost Optimization"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect your business with comprehensive security solutions and risk management strategies.",
    features: ["Security Audits", "Threat Detection", "Compliance", "Incident Response"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Create engaging mobile experiences that connect with your customers wherever they are.",
    features: ["iOS Apps", "Android Apps", "Cross-Platform", "App Maintenance"],
  },
  {
    icon: Lightbulb,
    title: "Digital Strategy",
    description: "Navigate your digital transformation journey with expert guidance and proven methodologies.",
    features: ["Technology Roadmap", "Process Optimization", "Change Management", "Innovation Labs"],
  },
];

const process = [
  { step: "01", title: "Discovery", description: "We learn about your business, goals, and challenges." },
  { step: "02", title: "Strategy", description: "We develop a tailored plan aligned with your objectives." },
  { step: "03", title: "Execution", description: "Our team implements solutions with precision and care." },
  { step: "04", title: "Support", description: "Ongoing maintenance and optimization for continued success." },
];

const Services = () => {
  return (
    <Layout>
      <SEO
        title="Services"
        description="Explore Apex's comprehensive range of business solutions including software development, cloud services, cybersecurity, and digital strategy."
        keywords="software development, business intelligence, cloud solutions, cybersecurity, mobile development, digital strategy, consulting services"
      />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 animate-fade-up">
              Our Services
            </span>
            <h1 className="heading-1 text-primary mb-6 animate-fade-up animation-delay-100">
              Solutions That Drive <span className="gradient-text">Real Results</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-fade-up animation-delay-200">
              From strategy to implementation, we provide end-to-end services designed to transform your business.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 group card-hover"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="heading-4 text-primary mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Our Process
            </span>
            <h2 className="heading-2 text-primary mb-4">
              How We Deliver Excellence
            </h2>
            <p className="text-lg text-muted-foreground">
              A proven methodology that ensures successful outcomes for every project.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="text-center">
                  <div className="text-6xl font-bold text-accent/20 mb-4">{item.step}</div>
                  <h3 className="heading-4 text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-1/2 h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center p-12 rounded-3xl bg-primary">
            <h2 className="heading-2 text-primary-foreground mb-4">
              Custom Solutions, Competitive Pricing
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Every business is unique. Contact us for a personalized quote tailored to your needs.
            </p>
            <Link to="/contact">
              <Button variant="accent" size="xl" className="group">
                Get a Free Consultation
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
