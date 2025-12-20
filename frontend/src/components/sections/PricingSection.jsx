import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { pricing } from '../../data/mock';

const PricingSection = () => {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-24 bg-[#13161C] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-[#007AFF] rounded-full opacity-5 blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container-ts relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#007AFF]/10 text-[#007AFF] text-sm font-medium mb-4">
            Simple Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            One Price. <span className="gradient-text">Everything Included.</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            No hidden fees. No credit limits. Just pure value.
          </p>
        </div>

        {/* Pricing card */}
        <div className="max-w-lg mx-auto">
          <div className="relative p-8 rounded-3xl bg-[#1A1D24] border-2 border-[#007AFF] glow-blue-sm">
            {/* Popular badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="px-4 py-1.5 rounded-full bg-[#007AFF] text-white text-sm font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Most Popular
              </div>
            </div>

            {/* Price */}
            <div className="text-center mb-8 pt-4">
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-5xl md:text-6xl font-bold text-white">{pricing.monthly.price}</span>
                <span className="text-[#6B7280] text-lg">{pricing.monthly.period}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 text-sm">
                <span>Save {pricing.savings}</span>
                <span className="text-green-400/60">{pricing.savingsPeriod}</span>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              {pricing.monthly.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#007AFF]/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#007AFF]" />
                  </div>
                  <span className="text-[#A0A0A0]">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Button
              size="lg"
              className="w-full btn-primary text-lg py-6 rounded-xl group"
              onClick={() => navigate('/signup')}
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* Guarantee */}
            <p className="text-center text-[#6B7280] text-sm mt-4">
              Cancel anytime. No questions asked.
            </p>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-2 text-[#6B7280] text-sm">
            <Check className="w-4 h-4 text-[#007AFF]" />
            <span>Instant Access</span>
          </div>
          <div className="flex items-center gap-2 text-[#6B7280] text-sm">
            <Check className="w-4 h-4 text-[#007AFF]" />
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-2 text-[#6B7280] text-sm">
            <Check className="w-4 h-4 text-[#007AFF]" />
            <span>24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
