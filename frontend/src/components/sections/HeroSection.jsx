import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { heroData } from '../../data/mock';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 bg-topo overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#007AFF] rounded-full opacity-5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#61DAFB] rounded-full opacity-5 blur-3xl" />
      </div>

      <div className="container-ts relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1D24] border border-[#2A2D35] mb-8 animate-fade-in-up">
            <span className="text-xl">🏆</span>
            <span className="text-[#A0A0A0] text-sm font-medium">{heroData.badge}</span>
            <span className="px-2 py-0.5 rounded-full bg-[#007AFF] text-white text-xs font-semibold">4.9 ★</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-2 animate-fade-in-up stagger-1">
            {heroData.title}
          </h1>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-text mb-8 animate-fade-in-up stagger-2">
            {heroData.highlight}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-[#A0A0A0] mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up stagger-3">
            {heroData.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up stagger-4">
            <Button
              size="lg"
              className="btn-primary text-lg px-8 py-6 rounded-xl glow-blue group"
              onClick={() => window.open('https://whop.com/toolsuite/buy-vip/?a=mrtrendtime', '_blank')}
            >
              Get Access Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="btn-secondary text-lg px-8 py-6 rounded-xl"
              onClick={() => {
                const el = document.querySelector('#tools');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View All Tools
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto animate-fade-in-up stagger-5">
            {heroData.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-[#6B7280]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Price highlight */}
          <div className="mt-12 animate-fade-in-up stagger-6">
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#1A1D24] border border-[#2A2D35]">
              <div className="flex items-center gap-1">
                <span className="text-3xl md:text-4xl font-bold text-white">{heroData.price}</span>
                <span className="text-[#6B7280]">{heroData.period}</span>
              </div>
              <div className="h-8 w-px bg-[#2A2D35]" />
              <div className="flex items-center gap-2 text-sm text-[#A0A0A0]">
                <Check className="w-4 h-4 text-[#007AFF]" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0B0D13] to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
