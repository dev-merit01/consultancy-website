import { useState } from "react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/common/SEO";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Switch } from "@/components/ui/switch";

const tiers = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started",
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
    features: [
      { name: "Up to 5 team members", included: true },
      { name: "Basic analytics dashboard", included: true },
      { name: "Email support", included: true },
      { name: "1 project", included: true },
      { name: "Community access", included: true },
      { name: "API access", included: false },
      { name: "Custom integrations", included: false },
      { name: "Priority support", included: false },
      { name: "Dedicated account manager", included: false },
      { name: "Custom branding", included: false },
    ],
    cta: "Get Started Free",
    ctaLink: "/get-started",
  },
  {
    name: "Pro",
    description: "For growing businesses ready to scale",
    monthlyPrice: 79,
    yearlyPrice: 790,
    popular: true,
    features: [
      { name: "Up to 25 team members", included: true },
      { name: "Advanced analytics & reporting", included: true },
      { name: "Priority email & chat support", included: true },
      { name: "10 projects", included: true },
      { name: "Community access", included: true },
      { name: "API access", included: true },
      { name: "Custom integrations", included: true },
      { name: "Priority support", included: true },
      { name: "Dedicated account manager", included: false },
      { name: "Custom branding", included: false },
    ],
    cta: "Start Free Trial",
    ctaLink: "/get-started",
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom needs",
    monthlyPrice: 299,
    yearlyPrice: 2990,
    popular: false,
    features: [
      { name: "Unlimited team members", included: true },
      { name: "Enterprise analytics & BI", included: true },
      { name: "24/7 phone & chat support", included: true },
      { name: "Unlimited projects", included: true },
      { name: "Community access", included: true },
      { name: "API access", included: true },
      { name: "Custom integrations", included: true },
      { name: "Priority support", included: true },
      { name: "Dedicated account manager", included: true },
      { name: "Custom branding", included: true },
    ],
    cta: "Contact Sales",
    ctaLink: "/contact",
  },
];

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <Layout>
      <SEO
        title="Pricing"
        description="Choose the perfect plan for your business. Flexible pricing options from free starter to enterprise solutions."
        keywords="pricing, plans, subscription, enterprise, business solutions"
      />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container-custom text-center">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Pricing
          </span>
          <h1 className="heading-1 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Choose the plan that fits your needs. All plans include a 14-day free trial with no credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm font-medium ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-primary"
            />
            <span className={`text-sm font-medium ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Yearly
            </span>
            {isYearly && (
              <span className="ml-2 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                Save 17%
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24 -mt-8">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.map((tier, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  tier.popular
                    ? 'bg-primary text-primary-foreground shadow-2xl shadow-primary/25 scale-105 z-10'
                    : 'bg-background border border-border shadow-lg'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full">
                    Most Popular
                  </span>
                )}

                <div className="text-center mb-8">
                  <h3 className={`text-xl font-bold mb-2 ${tier.popular ? 'text-primary-foreground' : 'text-foreground'}`}>
                    {tier.name}
                  </h3>
                  <p className={`text-sm mb-6 ${tier.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {tier.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className={`text-5xl font-bold ${tier.popular ? 'text-primary-foreground' : 'text-foreground'}`}>
                      ${isYearly ? tier.yearlyPrice : tier.monthlyPrice}
                    </span>
                    <span className={tier.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}>
                      /{isYearly ? 'year' : 'month'}
                    </span>
                  </div>
                  {isYearly && tier.monthlyPrice > 0 && (
                    <p className={`text-sm mt-2 ${tier.popular ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      ${Math.round(tier.yearlyPrice / 12)}/month billed annually
                    </p>
                  )}
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className={`w-5 h-5 flex-shrink-0 ${tier.popular ? 'text-primary-foreground' : 'text-primary'}`} />
                      ) : (
                        <X className={`w-5 h-5 flex-shrink-0 ${tier.popular ? 'text-primary-foreground/40' : 'text-muted-foreground/40'}`} />
                      )}
                      <span className={`text-sm ${
                        feature.included 
                          ? tier.popular ? 'text-primary-foreground' : 'text-foreground'
                          : tier.popular ? 'text-primary-foreground/40' : 'text-muted-foreground/40'
                      }`}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`w-full ${
                    tier.popular
                      ? 'bg-background text-primary hover:bg-background/90'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                  size="lg"
                >
                  <Link to={tier.ctaLink}>{tier.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom text-center">
          <h2 className="heading-3 mb-4">Have Questions?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Check out our FAQ section for answers to common questions, or reach out to our team directly.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/#faq">View FAQ</Link>
            </Button>
            <Button asChild size="lg">
              <Link to="/contact">Contact Sales</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
