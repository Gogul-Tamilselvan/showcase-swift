import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="relative max-w-4xl mx-auto">
          {/* Glow Background */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 via-primary/20 to-primary/10 rounded-3xl blur-3xl opacity-50" />
          
          {/* Content */}
          <div className="relative bg-card rounded-3xl p-8 md:p-16 border border-border text-center">
            <span className="inline-block px-4 py-1.5 bg-secondary border border-border rounded-full text-xs font-medium uppercase tracking-wider text-muted-foreground mb-6">
              Ready to launch?
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              Your Portfolio is{" "}
              <span className="text-gradient-gold">Waiting</span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              Join thousands of creators who have already launched their portfolios. 
              Start building yours today — it's free!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard">
                <Button variant="hero" size="xl">
                  Create Your Portfolio
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
            
            <p className="text-sm text-muted-foreground mt-6">
              No credit card required • Set up in under 5 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
