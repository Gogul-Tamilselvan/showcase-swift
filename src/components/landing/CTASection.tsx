import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="relative max-w-4xl mx-auto">
          {/* Background */}
          <div className="absolute inset-0 gradient-primary rounded-3xl opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 rounded-3xl" />
          
          {/* Content */}
          <div className="relative bg-card/80 backdrop-blur-sm rounded-3xl p-8 md:p-16 border border-border/50 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Ready to launch?</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Your Portfolio is
              <span className="text-gradient-primary"> Waiting</span>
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
