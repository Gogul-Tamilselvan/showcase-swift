import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started and testing the waters.",
    features: [
      { text: "1 portfolio", included: true },
      { text: "3 templates", included: true },
      { text: "Foliofy subdomain", included: true },
      { text: "Contact form", included: true },
      { text: "Foliofy branding", included: true },
      { text: "Custom domain", included: false },
      { text: "Analytics", included: false },
      { text: "Remove branding", included: false },
    ],
    cta: "Start Free",
    variant: "dark" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "Everything you need to stand out professionally.",
    features: [
      { text: "5 portfolios", included: true },
      { text: "All templates", included: true },
      { text: "Custom domain", included: true },
      { text: "Advanced contact form", included: true },
      { text: "No branding", included: true },
      { text: "Analytics dashboard", included: true },
      { text: "Priority support", included: true },
      { text: "SEO tools", included: true },
    ],
    cta: "Start Pro Trial",
    variant: "hero" as const,
    popular: true,
  },
  {
    name: "Team",
    price: "$29",
    period: "/month",
    description: "For agencies and teams managing multiple portfolios.",
    features: [
      { text: "Unlimited portfolios", included: true },
      { text: "All Pro features", included: true },
      { text: "Team collaboration", included: true },
      { text: "White-label option", included: true },
      { text: "API access", included: true },
      { text: "Dedicated support", included: true },
      { text: "Custom templates", included: true },
      { text: "Advanced analytics", included: true },
    ],
    cta: "Contact Sales",
    variant: "dark" as const,
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 relative noise-bg">
      <div className="absolute inset-0 gradient-glow opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary border border-border rounded-full text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Simple, Transparent{" "}
            <span className="text-gradient-gold">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Start free and upgrade when you need more. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "bg-card border-primary/30 shadow-glow"
                  : "bg-card/50 border-border hover:border-primary/20"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 gradient-primary text-primary-foreground text-xs font-medium rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl font-display font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    {feature.included ? (
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <X className="w-3 h-3 text-muted-foreground" />
                      </div>
                    )}
                    <span className={`text-sm ${feature.included ? "text-foreground" : "text-muted-foreground"}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link to="/dashboard">
                <Button variant={plan.variant} size="lg" className="w-full">
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <p className="text-center text-muted-foreground mt-12 text-sm">
          14-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
