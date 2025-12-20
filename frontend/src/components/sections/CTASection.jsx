import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '../ui/button';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-[#13161C] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#007AFF] rounded-full opacity-10 blur-3xl" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#61DAFB] rounded-full opacity-10 blur-3xl" />
      </div>

      <div className="container-ts relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#007AFF] mb-8 animate-pulse-glow">
            <Zap className="w-8 h-8 text-white" />
          </div>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Stop Overpaying
            <br />
            <span className="gradient-text">for Your Tools?</span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-[#A0A0A0] mb-10 max-w-2xl mx-auto">
            Join 4,000+ entrepreneurs who are saving thousands every month. Get instant access to 50+ premium tools today.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="btn-primary text-lg px-10 py-6 rounded-xl glow-blue group"
              onClick={() => navigate('/signup')}
            >
              Get Access Now — $29.95/mo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Microcopy */}
          <p className="mt-6 text-[#6B7280] text-sm">
            Setup takes 2 minutes • Cancel anytime • No credit limits
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
